import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_LESSONS,
  DOMAINS,
  LEVELS,
  STATUS_LABELS,
  curriculumStats,
  getLesson,
  levelInfo,
  modulesOfLevel,
  nextLesson as nextCurriculumLesson,
  previousLesson,
  searchLessons,
} from '../lib/curriculum';
import type { Domain, Lesson, LessonStatus } from '../lib/curriculum';
import {
  LESSON_STATE_LABELS,
  QUIZ_PASS_RATIO,
  REVIEW_AFTER_DAYS,
  completeLesson,
  emptyLearning,
  lessonIndicators,
  openLesson,
  overallStats,
  recordQuizResult,
  recordReading,
  requestReview,
  resolveState,
} from '../lib/learning';
import type { LearningState } from '../lib/learning';
import { getLearning, saveLearning } from '../lib/db';
import { Formula, Notice, ProgressBar } from '../components/ui';

/* ------------------------------------------------------------------ */
/* Formatage                                                          */
/* ------------------------------------------------------------------ */

const DATE_FMT = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' });
const TIME_FMT = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });

function formatDate(value?: number): string {
  return value ? DATE_FMT.format(new Date(value)) : '—';
}

function formatDateTime(value?: number): string {
  return value ? TIME_FMT.format(new Date(value)) : '—';
}

function stateClass(state: LessonStatus): string {
  return `state-badge state-${state}`;
}

/* ------------------------------------------------------------------ */
/* État d'apprentissage (chargement + sauvegarde locale)               */
/* ------------------------------------------------------------------ */

function useLearning() {
  const [state, setState] = useState<LearningState>(() => emptyLearning());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    getLearning()
      .then((value) => {
        if (!alive) return;
        setState(value);
        setReady(true);
      })
      .catch(() => {
        if (alive) setReady(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  // Sauvegarde automatique à chaque modification (IndexedDB, repli localStorage).
  useEffect(() => {
    if (!ready) return;
    void saveLearning(state);
  }, [state, ready]);

  const update = useCallback((updater: (current: LearningState) => LearningState) => {
    setState((current) => updater(current));
  }, []);

  return { state, ready, update };
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

type View = 'catalogue' | 'parcours' | 'progression';

export default function Cours() {
  const { state: learning, ready, update } = useLearning();
  const [view, setView] = useState<View>('catalogue');
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<number | 'tous'>('tous');
  const [domainFilter, setDomainFilter] = useState<Domain | 'tous'>('tous');
  const [stateFilter, setStateFilter] = useState<LessonStatus | 'toutes'>('toutes');
  const [openLevel, setOpenLevel] = useState<number | null>(null);
  const [lessonId, setLessonId] = useState<string | null>(null);

  const stats = useMemo(() => curriculumStats(), []);
  const statuses = useMemo(() => {
    const map: Record<string, LessonStatus> = {};
    for (const lesson of ALL_LESSONS) {
      map[lesson.id] = resolveState(learning.lessons[lesson.id]);
    }
    return map;
  }, [learning]);

  const global = useMemo(() => overallStats(learning, ALL_LESSONS), [learning]);

  const openLessonById = useCallback((id: string) => {
    setLessonId(id);
    setView('catalogue');
  }, []);

  const backToLibrary = useCallback(() => {
    setLessonId(null);
  }, []);

  if (lessonId) {
    const lesson = getLesson(lessonId);
    if (lesson) {
      return (
        <LessonReader
          lesson={lesson}
          learning={learning}
          ready={ready}
          update={update}
          onBack={backToLibrary}
          onOpenLesson={openLessonById}
          statuses={statuses}
        />
      );
    }
  }

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="eyebrow">Apprendre</p>
          <h1>Cours de chimie</h1>
          <p className="lead">
            {stats.total} leçons structurées, {stats.levels} niveaux, du premier contact avec la
            matière jusqu’aux parcours universitaires. Ouvrir une leçon ne la valide pas : c’est
            vous qui décidez quand elle est terminée.
          </p>
        </div>
      </header>

      <div className="course-tabs" role="tablist" aria-label="Vues des cours">
        <button
          type="button"
          role="tab"
          aria-selected={view === 'catalogue'}
          className={view === 'catalogue' ? 'course-tab active' : 'course-tab'}
          onClick={() => setView('catalogue')}
        >
          Catalogue
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === 'parcours'}
          className={view === 'parcours' ? 'course-tab active' : 'course-tab'}
          onClick={() => setView('parcours')}
        >
          Parcours
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === 'progression'}
          className={view === 'progression' ? 'course-tab active' : 'course-tab'}
          onClick={() => setView('progression')}
        >
          Ma progression
        </button>
      </div>

      <div className="grid course-stats">
        <div className="card stat">
          <span className="stat-label">Leçons terminées</span>
          <strong>
            {global.completed} / {global.total}
          </strong>
          <span className="tiny muted">
            {global.total ? Math.round((global.completed / global.total) * 100) : 0} % du programme
          </span>
        </div>
        <div className="card stat">
          <span className="stat-label">En cours</span>
          <strong>{global.inProgress}</strong>
          <span className="tiny muted">lecture commencée</span>
        </div>
        <div className="card stat">
          <span className="stat-label">À réviser</span>
          <strong>{global.toReview}</strong>
          <span className="tiny muted">terminées ou signalées</span>
        </div>
        <div className="card stat">
          <span className="stat-label">Tests réussis</span>
          <strong>{global.validated}</strong>
          <span className="tiny muted">validation ≥ {Math.round(QUIZ_PASS_RATIO * 100)} %</span>
        </div>
      </div>

      {view === 'catalogue' && (
        <Catalogue
          statuses={statuses}
          query={query}
          setQuery={setQuery}
          levelFilter={levelFilter}
          setLevelFilter={setLevelFilter}
          domainFilter={domainFilter}
          setDomainFilter={setDomainFilter}
          stateFilter={stateFilter}
          setStateFilter={setStateFilter}
          openLevel={openLevel}
          setOpenLevel={setOpenLevel}
          onOpenLesson={openLessonById}
        />
      )}

      {view === 'parcours' && (
        <Parcours
          learning={learning}
          statuses={statuses}
          onOpenLesson={openLessonById}
          onSelectLevel={(level) => {
            setOpenLevel(level);
            setView('catalogue');
            setLevelFilter(level);
          }}
        />
      )}

      {view === 'progression' && (
        <Progression learning={learning} statuses={statuses} onOpenLesson={openLessonById} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Catalogue                                                          */
/* ------------------------------------------------------------------ */

interface CatalogueProps {
  statuses: Record<string, LessonStatus>;
  query: string;
  setQuery: (value: string) => void;
  levelFilter: number | 'tous';
  setLevelFilter: (value: number | 'tous') => void;
  domainFilter: Domain | 'tous';
  setDomainFilter: (value: Domain | 'tous') => void;
  stateFilter: LessonStatus | 'toutes';
  setStateFilter: (value: LessonStatus | 'toutes') => void;
  openLevel: number | null;
  setOpenLevel: (value: number | null) => void;
  onOpenLesson: (id: string) => void;
}

function Catalogue({
  statuses,
  query,
  setQuery,
  levelFilter,
  setLevelFilter,
  domainFilter,
  setDomainFilter,
  stateFilter,
  setStateFilter,
  openLevel,
  setOpenLevel,
  onOpenLesson,
}: CatalogueProps) {
  const results = useMemo(
    () => searchLessons({ query, level: levelFilter, domain: domainFilter, status: stateFilter, statuses }),
    [query, levelFilter, domainFilter, stateFilter, statuses],
  );

  const groups = useMemo(() => {
    const map = new Map<number, Lesson[]>();
    for (const lesson of results) {
      const list = map.get(lesson.level) ?? [];
      list.push(lesson);
      map.set(lesson.level, list);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [results]);

  const filtering =
    query.trim() !== '' || levelFilter !== 'tous' || domainFilter !== 'tous' || stateFilter !== 'toutes';

  const reset = () => {
    setQuery('');
    setLevelFilter('tous');
    setDomainFilter('tous');
    setStateFilter('toutes');
  };

  return (
    <section className="card course-search">
      <div className="card-head">
        <h2 className="card-title">Rechercher une leçon</h2>
        <span className="badge">{results.length} résultat{results.length > 1 ? 's' : ''}</span>
      </div>

      <div className="course-toolbar">
        <label className="field">
          <span className="field-label">Mot-clé</span>
          <input
            className="input"
            type="search"
            value={query}
            placeholder="Ex. ramification, IUPAC, pH, mole…"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label className="field">
          <span className="field-label">Niveau</span>
          <select
            className="select"
            value={String(levelFilter)}
            onChange={(event) =>
              setLevelFilter(event.target.value === 'tous' ? 'tous' : Number(event.target.value))
            }
          >
            <option value="tous">Tous les niveaux</option>
            {LEVELS.map((level) => (
              <option key={level.id} value={level.id}>
                Niveau {level.id} — {level.title}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Domaine</span>
          <select
            className="select"
            value={domainFilter}
            onChange={(event) => setDomainFilter(event.target.value as Domain | 'tous')}
          >
            <option value="tous">Tous les domaines</option>
            {DOMAINS.map((domain) => (
              <option key={domain} value={domain}>
                {domain}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">État</span>
          <select
            className="select"
            value={stateFilter}
            onChange={(event) => setStateFilter(event.target.value as LessonStatus | 'toutes')}
          >
            <option value="toutes">Tous les états</option>
            <option value="non-commencee">Non commencée</option>
            <option value="en-cours">En cours</option>
            <option value="terminee">Terminée</option>
            <option value="a-reviser">À réviser</option>
          </select>
        </label>
      </div>

      {filtering && (
        <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
          Réinitialiser les filtres
        </button>
      )}

      {results.length === 0 && (
        <div className="empty">
          <p>Aucune leçon ne correspond à ces critères.</p>
          <button type="button" className="btn btn-soft btn-sm" onClick={reset}>
            Effacer les filtres
          </button>
        </div>
      )}

      <div className="course-levels">
        {groups.map(([level, lessons]) => {
          const info = levelInfo(level);
          const expanded = filtering || openLevel === level;
          const done = lessons.filter((lesson) => statuses[lesson.id] === 'terminee').length;
          return (
            <div key={level} className="course-level">
              <button
                type="button"
                className="course-level-head"
                aria-expanded={expanded}
                onClick={() => setOpenLevel(expanded && !filtering ? null : level)}
              >
                <span className="level-chip">N{level}</span>
                <span className="grow">
                  <strong>{info.title}</strong>
                  <span className="tiny muted">{info.subtitle}</span>
                </span>
                <span className="tiny muted">
                  {done}/{lessons.length}
                </span>
                <span aria-hidden="true">{expanded ? '−' : '+'}</span>
              </button>
              {expanded && (
                <ul className="lesson-list">
                  {lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        className="lesson-item lesson-button"
                        onClick={() => onOpenLesson(lesson.id)}
                      >
                        <span className="grow">
                          <strong>{lesson.title}</strong>
                          <span className="tiny muted">
                            {lesson.module} · {lesson.chapter} · {lesson.duration} min
                          </span>
                        </span>
                        <span className={stateClass(statuses[lesson.id] ?? 'non-commencee')}>
                          {LESSON_STATE_LABELS[statuses[lesson.id] ?? 'non-commencee']}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Parcours                                                           */
/* ------------------------------------------------------------------ */

function Parcours({
  learning,
  statuses,
  onOpenLesson,
  onSelectLevel,
}: {
  learning: LearningState;
  statuses: Record<string, LessonStatus>;
  onOpenLesson: (id: string) => void;
  onSelectLevel: (level: number) => void;
}) {
  const next = useMemo(() => {
    const candidate = ALL_LESSONS.find((lesson) => statuses[lesson.id] !== 'terminee');
    return candidate;
  }, [statuses]);

  return (
    <section className="card">
      <div className="card-head">
        <h2 className="card-title">Parcours conseillé</h2>
        <span className="badge">20 niveaux</span>
      </div>
      <p className="small muted">
        Les prérequis sont pédagogiques : une leçon reste toujours accessible, mais l’ordre conseillé
        évite les blocages. Le mode libre reste disponible dans le catalogue.
      </p>

      {next && (
        <div className="resume-note">
          <div className="grow">
            <span className="tiny muted">Prochaine étape</span>
            <strong>{next.title}</strong>
            <span className="tiny muted">
              Niveau {next.level} · {next.module}
            </span>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenLesson(next.id)}>
            {statuses[next.id] === 'en-cours' ? 'Reprendre' : 'Commencer'}
          </button>
        </div>
      )}

      <div className="level-grid">
        {LEVELS.map((level) => {
          const lessons = ALL_LESSONS.filter((lesson) => lesson.level === level.id);
          if (lessons.length === 0) {
            return (
              <div key={level.id} className="level-card empty-level">
                <span className="level-chip">N{level.id}</span>
                <div className="grow">
                  <strong>{level.title}</strong>
                  <span className="tiny muted">Contenu en préparation</span>
                </div>
              </div>
            );
          }
          const done = lessons.filter((lesson) => statuses[lesson.id] === 'terminee').length;
          const started = lessons.filter((lesson) => statuses[lesson.id] === 'en-cours').length;
          return (
            <div key={level.id} className="level-card">
              <div className="row">
                <span className="level-chip">N{level.id}</span>
                <div className="grow">
                  <strong>{level.title}</strong>
                  <span className="tiny muted">
                    {level.subtitle} · {level.domain}
                  </span>
                </div>
              </div>
              <ProgressBar value={done} max={lessons.length} />
              <div className="row tiny muted">
                <span>
                  {done}/{lessons.length} terminées
                </span>
                {started > 0 && <span>· {started} en cours</span>}
              </div>
              <button type="button" className="btn btn-soft btn-sm" onClick={() => onSelectLevel(level.id)}>
                Voir les leçons
              </button>
            </div>
          );
        })}
      </div>
      <p className="tiny muted">
        Les leçons terminées depuis plus de {REVIEW_AFTER_DAYS} jours sont signalées « à réviser ».
        {learning.updatedAt ? ` Dernière activité enregistrée : ${formatDateTime(learning.updatedAt)}.` : ''}
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Progression                                                        */
/* ------------------------------------------------------------------ */

function Progression({
  learning,
  statuses,
  onOpenLesson,
}: {
  learning: LearningState;
  statuses: Record<string, LessonStatus>;
  onOpenLesson: (id: string) => void;
}) {
  const global = useMemo(() => overallStats(learning, ALL_LESSONS), [learning]);
  const rows = useMemo(() => {
    return ALL_LESSONS.map((lesson) => {
      const progress = learning.lessons[lesson.id];
      return { lesson, progress, indicators: lessonIndicators(progress) };
    })
      .filter((row) => row.progress)
      .sort((a, b) => (b.progress?.lastSeenAt ?? 0) - (a.progress?.lastSeenAt ?? 0));
  }, [learning]);

  const byDomain = useMemo(() => {
    const map = new Map<Domain, { total: number; done: number }>();
    for (const lesson of ALL_LESSONS) {
      const entry = map.get(lesson.domain) ?? { total: 0, done: 0 };
      entry.total += 1;
      if (statuses[lesson.id] === 'terminee') entry.done += 1;
      map.set(lesson.domain, entry);
    }
    return [...map.entries()];
  }, [statuses]);

  const enCours = rows.filter((row) => row.indicators.state === 'en-cours');
  const aReviser = rows.filter((row) => row.indicators.state === 'a-reviser');

  return (
    <section className="card">
      <div className="card-head">
        <h2 className="card-title">Ma progression</h2>
        <span className="badge">100 % local</span>
      </div>

      <div className="indicator-grid">
        <div className="indicator">
          <span className="tiny muted">Lecture moyenne</span>
          <strong>{global.readingPercent} %</strong>
        </div>
        <div className="indicator">
          <span className="tiny muted">Leçons terminées</span>
          <strong>
            {global.completed}/{global.total}
          </strong>
        </div>
        <div className="indicator">
          <span className="tiny muted">Tests réussis</span>
          <strong>{global.validated}</strong>
        </div>
        <div className="indicator">
          <span className="tiny muted">À réviser</span>
          <strong>{global.toReview}</strong>
        </div>
      </div>

      <h3 className="mini-title">Progression par domaine</h3>
      <div className="stack">
        {byDomain.map(([domain, entry]) => (
          <div key={domain}>
            <div className="row tiny">
              <span className="grow">{domain}</span>
              <span className="muted">
                {entry.done}/{entry.total}
              </span>
            </div>
            <ProgressBar value={entry.done} max={entry.total} />
          </div>
        ))}
      </div>

      <h3 className="mini-title">Leçons en cours</h3>
      {enCours.length === 0 ? (
        <p className="small muted">Aucune leçon en cours. Choisissez une leçon dans le parcours.</p>
      ) : (
        <ul className="lesson-list">
          {enCours.slice(0, 8).map((row) => (
            <li key={row.lesson.id}>
              <button type="button" className="lesson-item lesson-button" onClick={() => onOpenLesson(row.lesson.id)}>
                <span className="grow">
                  <strong>{row.lesson.title}</strong>
                  <span className="tiny muted">
                    Lecture {row.indicators.lecture} % · dernière consultation{' '}
                    {formatDateTime(row.progress?.lastSeenAt)}
                  </span>
                </span>
                <span className="state-badge state-en-cours">Reprendre</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <h3 className="mini-title">À réviser</h3>
      {aReviser.length === 0 ? (
        <p className="small muted">Aucune leçon à réviser pour le moment.</p>
      ) : (
        <ul className="lesson-list">
          {aReviser.slice(0, 8).map((row) => (
            <li key={row.lesson.id}>
              <button type="button" className="lesson-item lesson-button" onClick={() => onOpenLesson(row.lesson.id)}>
                <span className="grow">
                  <strong>{row.lesson.title}</strong>
                  <span className="tiny muted">
                    Terminée le {formatDate(row.progress?.completedAt)}
                    {row.progress?.reviewRequestedAt ? ' · révision demandée' : ''}
                  </span>
                </span>
                <span className="state-badge state-a-reviser">Réviser</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <h3 className="mini-title">Historique des leçons étudiées</h3>
      {rows.length === 0 ? (
        <p className="small muted">L’historique se remplit dès la première leçon ouverte.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Leçon</th>
                <th>Lecture</th>
                <th>Test</th>
                <th>Dernière consultation</th>
                <th>Validée le</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 20).map((row) => (
                <tr key={row.lesson.id}>
                  <td>
                    <button type="button" className="link-button" onClick={() => onOpenLesson(row.lesson.id)}>
                      {row.lesson.title}
                    </button>
                  </td>
                  <td>{row.indicators.lecture} %</td>
                  <td>
                    {row.indicators.validation === null ? '—' : `${row.indicators.validation} %`}
                  </td>
                  <td className="tiny">{formatDateTime(row.progress?.lastSeenAt)}</td>
                  <td className="tiny">{formatDate(row.progress?.completedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Lecteur de leçon                                                   */
/* ------------------------------------------------------------------ */

interface ReaderProps {
  lesson: Lesson;
  learning: LearningState;
  ready: boolean;
  update: (updater: (current: LearningState) => LearningState) => void;
  onBack: () => void;
  onOpenLesson: (id: string) => void;
  statuses: Record<string, LessonStatus>;
}

function LessonReader({ lesson, learning, ready, update, onBack, onOpenLesson, statuses }: ReaderProps) {
  const progress = learning.lessons[lesson.id];
  const indicators = lessonIndicators(progress);
  const [reading, setReading] = useState(progress?.reading ?? 0);
  const [position, setPosition] = useState(progress?.position ?? 0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResume, setShowResume] = useState((progress?.reading ?? 0) > 0 && (progress?.reading ?? 0) < 95);
  const articleRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const openedRef = useRef<string | null>(null);

  // Ouverture : la leçon passe « en cours » sans jamais être validée automatiquement.
  useEffect(() => {
    if (!ready || openedRef.current === lesson.id) return;
    openedRef.current = lesson.id;
    update((current) => openLesson(current, lesson.id));
  }, [ready, lesson.id, update]);

  // Mesure de la progression de lecture (défilement réel du document).
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const article = articleRef.current;
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const viewport = window.innerHeight || 800;
      const total = Math.max(1, rect.height);
      const seen = Math.max(0, Math.min(total, viewport - rect.top));
      const percent = Math.max(0, Math.min(100, Math.round((seen / total) * 100)));
      setReading((previous) => (percent > previous ? percent : previous));
      let currentPosition = 0;
      sectionRefs.current.forEach((node, index) => {
        if (node && node.getBoundingClientRect().top < viewport * 0.6) currentPosition = index;
      });
      setPosition((previous) => (currentPosition > previous ? currentPosition : previous));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    document.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
    const timer = window.setTimeout(measure, 60);
    return () => {
      document.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [lesson.id]);

  // Enregistrement différé de la lecture (jamais de validation implicite).
  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => {
      update((current) => {
        const existing = current.lessons[lesson.id];
        if (existing && existing.reading >= reading && existing.position >= position) return current;
        return recordReading(current, lesson.id, reading, position);
      });
    }, 700);
    return () => window.clearTimeout(timer);
  }, [ready, lesson.id, reading, position, update]);

  const total = lesson.quiz.length;
  const passed = indicators.quizPassed;

  const submitQuiz = () => {
    const correct = lesson.quiz.reduce(
      (sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0),
      0,
    );
    setScore(correct);
    setSubmitted(true);
    update((current) => recordQuizResult(current, lesson.id, correct, total));
  };

  const markComplete = () => {
    update((current) => completeLesson(current, lesson.id));
  };

  const askReview = () => {
    update((current) => requestReview(current, lesson.id));
  };

  const next = nextCurriculumLesson(lesson);
  const previous = previousLesson(lesson);
  const missing = lesson.prerequisites
    .map((id) => getLesson(id))
    .filter((item): item is Lesson => Boolean(item))
    .filter((item) => statuses[item.id] !== 'terminee');

  const resume = () => {
    const node = sectionRefs.current[position];
    node?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setShowResume(false);
  };

  return (
    <div className="page lesson-reader">
      <div className="row lesson-reader-bar">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}>
          ← Bibliothèque
        </button>
        <span className={stateClass(indicators.state)}>{LESSON_STATE_LABELS[indicators.state]}</span>
      </div>

      <header className="lesson-header">
        <p className="eyebrow">
          Niveau {lesson.level} · {levelInfo(lesson.level).title} · {lesson.domain}
        </p>
        <h1>{lesson.title}</h1>
        <p className="lead">{lesson.summary}</p>
        <div className="chips">
          <span className="chip">{lesson.module}</span>
          <span className="chip">{lesson.chapter}</span>
          <span className="chip">{lesson.duration} min</span>
          <span className="chip">{lesson.quiz.length} question{lesson.quiz.length > 1 ? 's' : ''}</span>
        </div>
      </header>

      <div className="indicator-grid">
        <div className="indicator">
          <span className="tiny muted">Progression de lecture</span>
          <strong>{Math.max(indicators.lecture, reading)} %</strong>
          <ProgressBar value={Math.max(indicators.lecture, reading)} max={100} />
        </div>
        <div className="indicator">
          <span className="tiny muted">Validation du test</span>
          <strong>{indicators.validation === null ? '—' : `${indicators.validation} %`}</strong>
          <span className="tiny muted">{passed ? 'test réussi' : 'test non réussi'}</span>
        </div>
        <div className="indicator">
          <span className="tiny muted">Maîtrise</span>
          <strong>{indicators.maitrise} %</strong>
          <span className="tiny muted">lecture + validation</span>
        </div>
        <div className="indicator">
          <span className="tiny muted">Dernière consultation</span>
          <strong className="small">{formatDateTime(progress?.lastSeenAt)}</strong>
          <span className="tiny muted">validée le {formatDate(progress?.completedAt)}</span>
        </div>
      </div>

      {showResume && (
        <div className="notice info">
          <span className="grow">
            Vous aviez déjà consulté cette leçon. Reprenez à la section {position + 1}.
          </span>
          <button type="button" className="btn btn-soft btn-sm" onClick={resume}>
            Reprendre la lecture
          </button>
        </div>
      )}

      {missing.length > 0 && (
        <Notice kind="info" title="Prérequis conseillés">
          <p className="small">
            Pour suivre confortablement cette leçon, il est conseillé d’avoir terminé :{' '}
            {missing.map((item) => item.title).join(', ')}. Vous pouvez continuer en mode libre.
          </p>
        </Notice>
      )}

      <div className="lesson-layout">
        <article className="lesson" ref={articleRef}>
          <section className="lesson-section">
            <h2>Objectifs pédagogiques</h2>
            <ul className="objectives">
              {lesson.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
          </section>

          <section className="lesson-section">
            <h2>Introduction</h2>
            {lesson.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </section>

          {lesson.sections.map((section, index) => (
            <div
              key={section.title}
              className="lesson-section"
              ref={(node) => {
                sectionRefs.current[index] = node;
              }}
            >
              <h2>
                {index + 1}. {section.title}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
              {section.formula && (
                <div className="formula-box">
                  <Formula value={section.formula} />
                </div>
              )}
              {section.variables && section.variables.length > 0 && (
                <ul className="variables">
                  {section.variables.map((variable) => (
                    <li key={variable}>{variable}</li>
                  ))}
                </ul>
              )}
              {section.tip && <p className="lesson-tip">⚠ {section.tip}</p>}
            </div>
          ))}

          {lesson.definitions && lesson.definitions.length > 0 && (
            <section className="lesson-section">
              <h2>Définitions</h2>
              <dl className="definitions">
                {lesson.definitions.map((definition) => (
                  <div key={definition.term}>
                    <dt>{definition.term}</dt>
                    <dd>{definition.text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {lesson.examples.length > 0 && (
            <section className="lesson-section">
              <h2>Exemples résolus</h2>
              {lesson.examples.map((example) => (
                <div key={example.title} className="lesson-example">
                  <h3>{example.title}</h3>
                  <p className="small">{example.statement}</p>
                  <ol className="step-list">
                    {example.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <p className="result-banner">{example.result}</p>
                </div>
              ))}
            </section>
          )}

          {lesson.exercises && lesson.exercises.length > 0 && (
            <section className="lesson-section">
              <h2>Exercices pratiques</h2>
              {lesson.exercises.map((exercise, index) => (
                <div key={exercise.prompt} className="lesson-exercise">
                  <p>
                    <strong>{index + 1}.</strong> {exercise.prompt}
                  </p>
                  <details>
                    <summary>Voir la réponse et la méthode</summary>
                    <p className="small">
                      <strong>Réponse :</strong> {exercise.answer}
                    </p>
                    <p className="small">
                      <strong>Méthode :</strong> {exercise.method}
                    </p>
                  </details>
                </div>
              ))}
            </section>
          )}

          <section className="lesson-section">
            <h2>Points essentiels</h2>
            <ul className="objectives">
              {lesson.keyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          <section className="lesson-section quiz">
            <h2>Évaluation de compréhension</h2>
            <p className="small muted">
              {total} question{total > 1 ? 's' : ''} · réussite à partir de{' '}
              {Math.round(QUIZ_PASS_RATIO * 100)} % · le test mesure la validation, pas la lecture.
            </p>
            {lesson.quiz.map((question, index) => {
              const selected = answers[index];
              return (
                <div key={question.prompt} className="quiz-question">
                  <p>
                    <strong>{index + 1}.</strong> {question.prompt}
                  </p>
                  <div className="quiz-choices">
                    {question.choices.map((choice, choiceIndex) => {
                      const isSelected = selected === choiceIndex;
                      const isCorrect = question.answer === choiceIndex;
                      const tone = submitted
                        ? isCorrect
                          ? 'correct'
                          : isSelected
                            ? 'wrong'
                            : ''
                        : isSelected
                          ? 'selected'
                          : '';
                      return (
                        <label key={choice} className={`quiz-choice ${tone}`.trim()}>
                          <input
                            type="radio"
                            name={`quiz-${lesson.id}-${index}`}
                            checked={isSelected}
                            disabled={submitted}
                            onChange={() =>
                              setAnswers((current) => ({ ...current, [index]: choiceIndex }))
                            }
                          />
                          <span>{choice}</span>
                        </label>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p className={selected === question.answer ? 'feedback ok' : 'feedback ko'}>
                      {selected === question.answer ? '✔ Correct. ' : '✘ Réponse incorrecte. '}
                      {question.explanation}
                    </p>
                  )}
                </div>
              );
            })}
            {!submitted ? (
              <button
                type="button"
                className="btn btn-primary"
                disabled={Object.keys(answers).length < total}
                onClick={submitQuiz}
              >
                Corriger le test
              </button>
            ) : (
              <div className="result-banner">
                Score : {score}/{total} ({Math.round((score / Math.max(1, total)) * 100)} %) —{' '}
                {score / Math.max(1, total) >= QUIZ_PASS_RATIO
                  ? 'validation réussie'
                  : 'validation non atteinte, relisez la leçon puis recommencez'}
              </div>
            )}
          </section>

          <section className="lesson-section lesson-completion">
            <h2>Fin de la leçon</h2>
            <p className="small">
              Ouvrir la leçon ne la marque pas comme terminée. Validez-la uniquement lorsque vous
              estimez l’avoir comprise.
            </p>
            <div className="chips">
              <button
                type="button"
                className="btn btn-primary"
                onClick={markComplete}
                disabled={indicators.state === 'terminee'}
              >
                {indicators.state === 'terminee' ? 'Leçon terminée' : 'Marquer cette leçon comme terminée'}
              </button>
              <button type="button" className="btn btn-soft" onClick={askReview}>
                Réviser cette leçon
              </button>
            </div>
            {next && (
              <button type="button" className="btn btn-ghost" onClick={() => onOpenLesson(next.id)}>
                Leçon suivante : {next.title} →
              </button>
            )}
            <p className="tiny muted">
              « Leçon suivante » ne valide pas la leçon en cours. Résumé des notions :{' '}
              {lesson.keyPoints.slice(0, 2).join(' · ')}…
            </p>
            {previous && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpenLesson(previous.id)}>
                ← {previous.title}
              </button>
            )}
          </section>
        </article>

        <aside className="lesson-aside">
          <div className="card">
            <h3 className="mini-title">Repères</h3>
            <dl className="kv">
              <div>
                <dt>Niveau</dt>
                <dd>
                  {lesson.level} — {levelInfo(lesson.level).title}
                </dd>
              </div>
              <div>
                <dt>Module</dt>
                <dd>{lesson.module}</dd>
              </div>
              <div>
                <dt>Chapitre</dt>
                <dd>{lesson.chapter}</dd>
              </div>
              <div>
                <dt>Durée estimée</dt>
                <dd>{lesson.duration} min</dd>
              </div>
              <div>
                <dt>État</dt>
                <dd>{STATUS_LABELS[indicators.state]}</dd>
              </div>
            </dl>
          </div>
          <div className="card">
            <h3 className="mini-title">Dans ce niveau</h3>
            <ul className="lesson-list compact">
              {modulesOfLevel(lesson.level)
                .flatMap((group) => group.lessons)
                .map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={item.id === lesson.id ? 'lesson-link current' : 'lesson-link'}
                      onClick={() => onOpenLesson(item.id)}
                    >
                      <span className="grow">{item.title}</span>
                      <span className={`dot dot-${statuses[item.id] ?? 'non-commencee'}`} aria-hidden="true" />
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
