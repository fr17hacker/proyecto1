/**
 * Programme pédagogique de Chimie Interactive.
 *
 * Chaque leçon est une donnée structurée : le même composant d'affichage sert à toutes les
 * leçons, et ajouter une leçon consiste uniquement à ajouter un objet dans un fichier de
 * contenu (src/content/*). Aucune page n'est codée à la main par leçon.
 *
 * Les références scientifiques utilisées pour la rédaction sont indiquées par domaine dans
 * src/content/README.md (IUPAC, NIST, PubChem, OpenStax Chemistry, ouvrages universitaires).
 */

import { LEVEL_1, LEVEL_2 } from '../content/n1-n2';
import { LEVEL_3, LEVEL_4, LEVEL_5, LEVEL_6 } from '../content/n3-n6';
import { LEVEL_7, LEVEL_8 } from '../content/n7-n8';
import { LEVEL_9, LEVEL_10, LEVEL_11, LEVEL_12, LEVEL_13 } from '../content/n9-n13';
import { LEVEL_14, LEVEL_15, LEVEL_16, LEVEL_17, LEVEL_18, LEVEL_19, LEVEL_20 } from '../content/n14-n20';

export type Domain =
  | 'Chimie générale'
  | 'Chimie organique'
  | 'Chimie physique'
  | 'Chimie inorganique'
  | 'Chimie analytique'
  | 'Chimie spécialisée';

export type LessonStatus = 'non-commencee' | 'en-cours' | 'terminee' | 'a-reviser';

export interface LessonQuizQuestion {
  prompt: string;
  choices: string[];
  /** Index de la bonne réponse dans `choices`. */
  answer: number;
  explanation: string;
}

export interface LessonSection {
  title: string;
  body: string[];
  /** Formule ou équation mise en avant. */
  formula?: string;
  /** Explication des variables de la formule, une ligne par variable. */
  variables?: string[];
  /** Encadré « attention / exception ». */
  tip?: string;
}

export interface LessonDefinition {
  term: string;
  text: string;
}

export interface LessonExample {
  title: string;
  statement: string;
  steps: string[];
  result: string;
}

export interface LessonExercise {
  prompt: string;
  answer: string;
  method: string;
}

export interface Lesson {
  /** Identifiant stable, jamais réutilisé (ex. « n10-chaines-ramifiees »). */
  id: string;
  /** Niveau du programme, de 1 (initiation) à 20 (universitaire spécialisé). */
  level: number;
  /** Domaine scientifique principal. */
  domain: Domain;
  /** Module pédagogique (regroupement de plusieurs leçons). */
  module: string;
  /** Chapitre à l'intérieur du module. */
  chapter: string;
  /** Ordre de progression dans le chapitre (1 = première leçon). */
  order: number;
  title: string;
  summary: string;
  /** Durée de lecture estimée, en minutes. */
  duration: number;
  /** Identifiants des leçons à étudier avant celle-ci. */
  prerequisites: string[];
  objectives: string[];
  intro: string;
  sections: LessonSection[];
  definitions?: LessonDefinition[];
  examples: LessonExample[];
  exercises?: LessonExercise[];
  keyPoints: string[];
  quiz: LessonQuizQuestion[];
  tags?: string[];
  status?: 'publiee' | 'brouillon';
}

export interface LevelInfo {
  id: number;
  title: string;
  subtitle: string;
  domain: Domain;
  stage: 'Collège' | 'Lycée' | 'Supérieur' | 'Université';
}

export const LEVELS: LevelInfo[] = [
  { id: 1, title: 'Initiation à la chimie', subtitle: 'Matière, mélanges, mesures et sécurité', domain: 'Chimie générale', stage: 'Collège' },
  { id: 2, title: 'Structure atomique', subtitle: 'Modèles de l’atome, configuration électronique', domain: 'Chimie générale', stage: 'Lycée' },
  { id: 3, title: 'Tableau périodique', subtitle: 'Organisation et tendances périodiques', domain: 'Chimie générale', stage: 'Lycée' },
  { id: 4, title: 'Liaisons et structures moléculaires', subtitle: 'Lewis, VSEPR, hybridation, polarité', domain: 'Chimie générale', stage: 'Lycée' },
  { id: 5, title: 'Formules et équations', subtitle: 'Lire, écrire et équilibrer une réaction', domain: 'Chimie générale', stage: 'Lycée' },
  { id: 6, title: 'Stœchiométrie et calculs', subtitle: 'Mole, masses, réactif limitant, rendement', domain: 'Chimie générale', stage: 'Lycée' },
  { id: 7, title: 'Chimie des solutions', subtitle: 'Concentrations, dilution, solubilité', domain: 'Chimie générale', stage: 'Lycée' },
  { id: 8, title: 'Acides, bases et équilibres', subtitle: 'pH, Ka, tampons, titrages, Le Chatelier', domain: 'Chimie générale', stage: 'Lycée' },
  { id: 9, title: 'Chimie organique : fondamentaux', subtitle: 'Carbone, chaînes, groupes fonctionnels', domain: 'Chimie organique', stage: 'Lycée' },
  { id: 10, title: 'Chaînes carbonées et ramifications', subtitle: 'Chaîne principale, numérotation, nomenclature', domain: 'Chimie organique', stage: 'Lycée' },
  { id: 11, title: 'Nomenclature organique IUPAC', subtitle: 'Alcanes aux polyfonctionnels', domain: 'Chimie organique', stage: 'Lycée' },
  { id: 12, title: 'Isomérie et stéréochimie', subtitle: 'Constitution, cis-trans, E/Z, R/S', domain: 'Chimie organique', stage: 'Supérieur' },
  { id: 13, title: 'Mécanismes réactionnels', subtitle: 'SN1, SN2, E1, E2, additions', domain: 'Chimie organique', stage: 'Supérieur' },
  { id: 14, title: 'Thermodynamique chimique', subtitle: 'Enthalpie, entropie, Gibbs, loi de Hess', domain: 'Chimie physique', stage: 'Supérieur' },
  { id: 15, title: 'Cinétique chimique', subtitle: 'Vitesses, ordres, Arrhenius, catalyse', domain: 'Chimie physique', stage: 'Supérieur' },
  { id: 16, title: 'Oxydoréduction et électrochimie', subtitle: 'Degrés d’oxydation, piles, Nernst, Faraday', domain: 'Chimie générale', stage: 'Supérieur' },
  { id: 17, title: 'Chimie inorganique avancée', subtitle: 'Complexes, champ cristallin, solides', domain: 'Chimie inorganique', stage: 'Université' },
  { id: 18, title: 'Chimie analytique', subtitle: 'Volumétrie, spectrophotométrie, incertitudes', domain: 'Chimie analytique', stage: 'Université' },
  { id: 19, title: 'Chimie physique et quantique', subtitle: 'Fonction d’onde, orbitales, spectroscopie', domain: 'Chimie physique', stage: 'Université' },
  { id: 20, title: 'Chimie spécialisée', subtitle: 'Biochimie, matériaux, environnement, nucléaire', domain: 'Chimie spécialisée', stage: 'Université' },
];

export const DOMAINS: Domain[] = [
  'Chimie générale',
  'Chimie organique',
  'Chimie physique',
  'Chimie inorganique',
  'Chimie analytique',
  'Chimie spécialisée',
];

const PUBLISHED: Lesson[] = [
  ...LEVEL_1,
  ...LEVEL_2,
  ...LEVEL_3,
  ...LEVEL_4,
  ...LEVEL_5,
  ...LEVEL_6,
  ...LEVEL_7,
  ...LEVEL_8,
  ...LEVEL_9,
  ...LEVEL_10,
  ...LEVEL_11,
  ...LEVEL_12,
  ...LEVEL_13,
  ...LEVEL_14,
  ...LEVEL_15,
  ...LEVEL_16,
  ...LEVEL_17,
  ...LEVEL_18,
  ...LEVEL_19,
  ...LEVEL_20,
];

/**
 * Ordre de progression officiel : niveau, puis module, puis ordre déclaré.
 * Le tri est stable pour que la leçon « suivante » soit toujours déterministe.
 */
export const ALL_LESSONS: Lesson[] = PUBLISHED.filter((lesson) => lesson.status !== 'brouillon').sort(
  (a, b) =>
    a.level - b.level ||
    a.order - b.order ||
    a.title.localeCompare(b.title, 'fr'),
);

const BY_ID = new Map(ALL_LESSONS.map((lesson) => [lesson.id, lesson]));

export function getLesson(id: string): Lesson | undefined {
  return BY_ID.get(id);
}

export function levelInfo(level: number): LevelInfo {
  return LEVELS.find((item) => item.id === level) ?? LEVELS[0];
}

export function lessonsOfLevel(level: number): Lesson[] {
  return ALL_LESSONS.filter((lesson) => lesson.level === level);
}

/** Leçons d'un module donné, tous niveaux confondus. */
export function lessonsOfModule(module: string): Lesson[] {
  return ALL_LESSONS.filter((lesson) => lesson.module === module);
}

export function modulesOfLevel(level: number): { module: string; lessons: Lesson[] }[] {
  const groups = new Map<string, Lesson[]>();
  for (const lesson of lessonsOfLevel(level)) {
    const list = groups.get(lesson.module) ?? [];
    list.push(lesson);
    groups.set(lesson.module, list);
  }
  return [...groups.entries()].map(([module, lessons]) => ({ module, lessons }));
}

export function nextLesson(lesson: Lesson): Lesson | undefined {
  const index = ALL_LESSONS.findIndex((item) => item.id === lesson.id);
  return index >= 0 ? ALL_LESSONS[index + 1] : undefined;
}

export function previousLesson(lesson: Lesson): Lesson | undefined {
  const index = ALL_LESSONS.findIndex((item) => item.id === lesson.id);
  return index > 0 ? ALL_LESSONS[index - 1] : undefined;
}

export interface LessonFilter {
  query?: string;
  level?: number | 'tous';
  domain?: Domain | 'tous';
  status?: LessonStatus | 'toutes';
  /** Statuts connus, utilisés pour le filtre par état d'apprentissage. */
  statuses?: Record<string, LessonStatus>;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/** Recherche plein texte simple (titre, résumé, module, objectifs, mots-clés). */
export function searchLessons(filter: LessonFilter = {}): Lesson[] {
  const query = normalize((filter.query ?? '').trim());
  return ALL_LESSONS.filter((lesson) => {
    if (filter.level && filter.level !== 'tous' && lesson.level !== filter.level) return false;
    if (filter.domain && filter.domain !== 'tous' && lesson.domain !== filter.domain) return false;
    if (filter.status && filter.status !== 'toutes') {
      const status = filter.statuses?.[lesson.id] ?? 'non-commencee';
      if (status !== filter.status) return false;
    }
    if (!query) return true;
    const haystack = normalize(
      [
        lesson.title,
        lesson.summary,
        lesson.module,
        lesson.chapter,
        ...lesson.objectives,
        ...(lesson.tags ?? []),
      ].join(' '),
    );
    return query.split(/\s+/).every((word) => haystack.includes(word));
  });
}

export interface CurriculumStats {
  total: number;
  levels: number;
  modules: number;
  minutes: number;
}

export function curriculumStats(): CurriculumStats {
  return {
    total: ALL_LESSONS.length,
    levels: new Set(ALL_LESSONS.map((lesson) => lesson.level)).size,
    modules: new Set(ALL_LESSONS.map((lesson) => `${lesson.level}-${lesson.module}`)).size,
    minutes: ALL_LESSONS.reduce((sum, lesson) => sum + lesson.duration, 0),
  };
}

/** Une leçon est accessible si tous ses prérequis sont terminés (mode libre non concerné). */
export function missingPrerequisites(lesson: Lesson, statuses: Record<string, LessonStatus>): Lesson[] {
  return lesson.prerequisites
    .map((id) => getLesson(id))
    .filter((item): item is Lesson => Boolean(item))
    .filter((item) => statuses[item.id] !== 'terminee');
}

export interface LevelProgressSummary {
  level: LevelInfo;
  total: number;
  terminees: number;
  enCours: number;
  aReviser: number;
  percent: number;
}

export function levelProgress(statuses: Record<string, LessonStatus>): LevelProgressSummary[] {
  return LEVELS.map((level) => {
    const lessons = lessonsOfLevel(level.id);
    const terminees = lessons.filter((lesson) => statuses[lesson.id] === 'terminee').length;
    const enCours = lessons.filter((lesson) => statuses[lesson.id] === 'en-cours').length;
    const aReviser = lessons.filter((lesson) => statuses[lesson.id] === 'a-reviser').length;
    return {
      level,
      total: lessons.length,
      terminees,
      enCours,
      aReviser,
      percent: lessons.length ? Math.round((terminees / lessons.length) * 100) : 0,
    };
  });
}

export const STATUS_LABELS: Record<LessonStatus, string> = {
  'non-commencee': 'Non commencée',
  'en-cours': 'En cours',
  terminee: 'Terminée',
  'a-reviser': 'À réviser',
};
