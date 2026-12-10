/**
 * Suivi de l'apprentissage — logique pure, indépendante de l'interface et du stockage.
 *
 * Principe pédagogique : ouvrir une leçon ne signifie PAS l'avoir terminée. Trois indicateurs
 * sont volontairement distincts et ne sont jamais fusionnés :
 *
 *  - lecture      : pourcentage de défilement de la leçon (mesure de consultation) ;
 *  - validation   : résultat du test de compréhension (mesure de réussite ponctuelle) ;
 *  - maîtrise     : lecture complète + validation réussie (mesure d'acquisition durable).
 *
 * Les états possibles d'une leçon sont : non commencée, en cours, terminée, à réviser.
 */

export type LessonState = 'non-commencee' | 'en-cours' | 'terminee' | 'a-reviser';

export const LESSON_STATE_LABELS: Record<LessonState, string> = {
  'non-commencee': 'Non commencée',
  'en-cours': 'En cours',
  terminee: 'Terminée',
  'a-reviser': 'À réviser',
};

export interface QuizRecord {
  attempts: number;
  bestScore: number;
  total: number;
  lastAt: number;
  passed: boolean;
}

export interface LessonProgress {
  lessonId: string;
  state: LessonState;
  /** Pourcentage de lecture enregistré (0 à 100). */
  reading: number;
  /** Index de la dernière section consultée (reprise de lecture). */
  position: number;
  openedAt?: number;
  lastSeenAt?: number;
  completedAt?: number;
  reviewRequestedAt?: number;
  quiz?: QuizRecord;
}

export interface LearningState {
  version: 1;
  lessons: Record<string, LessonProgress>;
  updatedAt: number;
}

/** Part de bonnes réponses exigée pour considérer le test de compréhension comme réussi. */
export const QUIZ_PASS_RATIO = 0.8;

/** Délai au-delà duquel une leçon terminée est signalée « à réviser ». */
export const REVIEW_AFTER_DAYS = 14;

const DAY_MS = 24 * 60 * 60 * 1000;

export function emptyLearning(now = Date.now()): LearningState {
  return { version: 1, lessons: {}, updatedAt: now };
}

export function getLessonProgress(
  state: LearningState | undefined,
  lessonId: string,
): LessonProgress | undefined {
  return state?.lessons?.[lessonId];
}

/**
 * État affiché : une leçon terminée depuis longtemps est présentée « à réviser »,
 * sans perdre l'information de validation déjà enregistrée.
 */
export function resolveState(progress: LessonProgress | undefined, now = Date.now()): LessonState {
  if (!progress) return 'non-commencee';
  if (progress.state === 'terminee') {
    const since = progress.completedAt ?? progress.lastSeenAt ?? 0;
    if (since > 0 && now - since > REVIEW_AFTER_DAYS * DAY_MS) return 'a-reviser';
    return 'terminee';
  }
  return progress.state;
}

function withLesson(
  state: LearningState,
  lessonId: string,
  patch: Partial<LessonProgress>,
  now: number,
): LearningState {
  const previous: LessonProgress =
    state.lessons[lessonId] ?? {
      lessonId,
      state: 'non-commencee',
      reading: 0,
      position: 0,
    };
  return {
    ...state,
    version: 1,
    updatedAt: now,
    lessons: {
      ...state.lessons,
      [lessonId]: { ...previous, ...patch, lessonId },
    },
  };
}

/** Ouverture d'une leçon : passe à « en cours » sans jamais la marquer terminée. */
export function openLesson(state: LearningState, lessonId: string, now = Date.now()): LearningState {
  const previous = state.lessons[lessonId];
  const state_: LessonState = previous?.state === 'terminee' ? 'terminee' : 'en-cours';
  return withLesson(
    state,
    lessonId,
    {
      state: state_,
      openedAt: previous?.openedAt ?? now,
      lastSeenAt: now,
    },
    now,
  );
}

/** Enregistre l'avancement de lecture (ne décroît jamais, ne valide rien). */
export function recordReading(
  state: LearningState,
  lessonId: string,
  reading: number,
  position: number,
  now = Date.now(),
): LearningState {
  const previous = state.lessons[lessonId];
  const value = Math.max(0, Math.min(100, Math.round(reading)));
  const merged = Math.max(previous?.reading ?? 0, value);
  const pos = Math.max(previous?.position ?? 0, Math.max(0, Math.floor(position)));
  const nextState: LessonState =
    previous?.state === 'terminee' || previous?.state === 'a-reviser'
      ? previous.state
      : merged > 0 || pos > 0
        ? 'en-cours'
        : (previous?.state ?? 'non-commencee');
  return withLesson(
    state,
    lessonId,
    { reading: merged, position: pos, state: nextState, lastSeenAt: now },
    now,
  );
}

/** Validation explicite par l'élève : seule action qui rend une leçon « terminée ». */
export function completeLesson(state: LearningState, lessonId: string, now = Date.now()): LearningState {
  return withLesson(
    state,
    lessonId,
    {
      state: 'terminee',
      reading: 100,
      completedAt: now,
      lastSeenAt: now,
      reviewRequestedAt: undefined,
    },
    now,
  );
}

/** Révision : la leçon repasse « à réviser » en conservant l'historique. */
export function requestReview(state: LearningState, lessonId: string, now = Date.now()): LearningState {
  return withLesson(
    state,
    lessonId,
    { state: 'a-reviser', reviewRequestedAt: now, lastSeenAt: now },
    now,
  );
}

/** Résultat du test de compréhension — distinct de la progression de lecture. */
export function recordQuizResult(
  state: LearningState,
  lessonId: string,
  score: number,
  total: number,
  now = Date.now(),
): LearningState {
  const previous = state.lessons[lessonId]?.quiz;
  const safeTotal = Math.max(1, total);
  const passed = score / safeTotal >= QUIZ_PASS_RATIO;
  const quiz: QuizRecord = {
    attempts: (previous?.attempts ?? 0) + 1,
    bestScore: Math.max(previous?.bestScore ?? 0, score),
    total: safeTotal,
    lastAt: now,
    passed: (previous?.passed ?? false) || passed,
  };
  return withLesson(state, lessonId, { quiz, lastSeenAt: now }, now);
}

export interface LessonIndicators {
  state: LessonState;
  lecture: number;
  validation: number | null;
  maitrise: number;
  quizPassed: boolean;
}

/** Les trois indicateurs, calculés séparément puis combinés pour la maîtrise. */
export function lessonIndicators(
  progress: LessonProgress | undefined,
  now = Date.now(),
): LessonIndicators {
  const lecture = progress?.reading ?? 0;
  const quiz = progress?.quiz;
  const validation = quiz ? Math.round((quiz.bestScore / Math.max(1, quiz.total)) * 100) : null;
  const quizPassed = Boolean(quiz?.passed);
  const maitrise = Math.round(lecture * (quizPassed ? 1 : validation === null ? 0 : 0.5));
  return {
    state: resolveState(progress, now),
    lecture,
    validation,
    maitrise: Math.min(100, maitrise),
    quizPassed,
  };
}

export interface CurriculumLessonRef {
  id: string;
  level: number;
  prerequisites: string[];
}

export interface OverallStats {
  total: number;
  completed: number;
  inProgress: number;
  notStarted: number;
  toReview: number;
  validated: number;
  readingPercent: number;
}

export function overallStats(
  state: LearningState,
  lessons: CurriculumLessonRef[],
  now = Date.now(),
): OverallStats {
  let completed = 0;
  let inProgress = 0;
  let notStarted = 0;
  let toReview = 0;
  let validated = 0;
  let readingSum = 0;
  for (const lesson of lessons) {
    const progress = state.lessons[lesson.id];
    const display = resolveState(progress, now);
    if (display === 'terminee') completed += 1;
    else if (display === 'en-cours') inProgress += 1;
    else if (display === 'a-reviser') toReview += 1;
    else notStarted += 1;
    if (progress?.quiz?.passed) validated += 1;
    readingSum += progress?.reading ?? 0;
  }
  return {
    total: lessons.length,
    completed,
    inProgress,
    notStarted,
    toReview,
    validated,
    readingPercent: lessons.length === 0 ? 0 : Math.round(readingSum / lessons.length),
  };
}

export interface LevelStats extends OverallStats {
  level: number;
}

export function levelStats(
  state: LearningState,
  lessons: CurriculumLessonRef[],
  now = Date.now(),
): LevelStats[] {
  const levels = [...new Set(lessons.map((lesson) => lesson.level))].sort((a, b) => a - b);
  return levels.map((level) => ({
    level,
    ...overallStats(
      state,
      lessons.filter((lesson) => lesson.level === level),
      now,
    ),
  }));
}

/** Prérequis non encore terminés. */
export function missingPrerequisites(
  state: LearningState,
  lesson: CurriculumLessonRef,
  now = Date.now(),
): string[] {
  return lesson.prerequisites.filter((id) => {
    const display = resolveState(state.lessons[id], now);
    return display !== 'terminee';
  });
}

/** Prochaine leçon conseillée : première non terminée dont les prérequis sont satisfaits. */
export function nextLesson(
  state: LearningState,
  lessons: CurriculumLessonRef[],
  now = Date.now(),
): CurriculumLessonRef | undefined {
  return (
    lessons.find((lesson) => resolveState(state.lessons[lesson.id], now) !== 'terminee') ??
    lessons[0]
  );
}
