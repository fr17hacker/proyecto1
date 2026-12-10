/**
 * Stockage local de l'application.
 *
 * - IndexedDB pour l'historique et la progression (volume illimité en pratique, requêtes indexées).
 * - Repli automatique sur localStorage si IndexedDB est indisponible (navigation privée ancienne,
 *   navigateurs restreints), afin que l'application reste utilisable.
 *
 * Aucune donnée n'est envoyée sur un serveur : tout reste sur l'appareil de l'élève.
 */

import { emptyLearning } from './learning';
import type { LearningState } from './learning';

export type HistoryKind = 'reaction' | 'equilibrage' | 'calcul' | 'exercice' | 'cours' | 'element';

export interface HistoryEntry {
  id?: number;
  kind: HistoryKind;
  title: string;
  detail: string;
  createdAt: number;
  score?: number;
  total?: number;
}

export interface ExerciseStat {
  attempts: number;
  correct: number;
  lastPlayed: number;
  bestScore?: number;
}

export interface Progress {
  totalExercises: number;
  correctExercises: number;
  streak: number;
  bestStreak: number;
  lastActivity?: number;
  byType: Record<string, ExerciseStat>;
  lessonsRead: string[];
}

const DB_NAME = 'chimie-interactive';
const DB_VERSION = 1;
const STORE_HISTORY = 'historique';
const STORE_PROGRESS = 'progression';
const LS_HISTORY = 'chimie-interactive:historique';
const LS_PROGRESS = 'chimie-interactive:progression';

let dbPromise: Promise<IDBDatabase | null> | null = null;

function openDatabase(): Promise<IDBDatabase | null> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_HISTORY)) {
          const store = db.createObjectStore(STORE_HISTORY, { keyPath: 'id', autoIncrement: true });
          store.createIndex('createdAt', 'createdAt');
          store.createIndex('kind', 'kind');
        }
        if (!db.objectStoreNames.contains(STORE_PROGRESS)) {
          db.createObjectStore(STORE_PROGRESS, { keyPath: 'key' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* quota dépassé : on ignore silencieusement, l'application reste utilisable */
  }
}

export const EMPTY_PROGRESS: Progress = {
  totalExercises: 0,
  correctExercises: 0,
  streak: 0,
  bestStreak: 0,
  byType: {},
  lessonsRead: [],
};

export async function addHistoryEntry(entry: Omit<HistoryEntry, 'id'>): Promise<void> {
  const db = await openDatabase();
  if (!db) {
    const list = readLocal<HistoryEntry[]>(LS_HISTORY, []);
    list.unshift({ ...entry, id: Date.now() });
    writeLocal(LS_HISTORY, list.slice(0, 200));
    return;
  }
  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_HISTORY, 'readwrite');
    tx.objectStore(STORE_HISTORY).add(entry);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
    tx.onabort = () => resolve();
  });
}

export async function getHistory(limit = 100): Promise<HistoryEntry[]> {
  const db = await openDatabase();
  if (!db) {
    return readLocal<HistoryEntry[]>(LS_HISTORY, []).slice(0, limit);
  }
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_HISTORY, 'readonly');
    const store = tx.objectStore(STORE_HISTORY);
    const request = store.index('createdAt').openCursor(null, 'prev');
    const results: HistoryEntry[] = [];
    request.onsuccess = () => {
      const cursor = request.result;
      if (cursor && results.length < limit) {
        results.push(cursor.value as HistoryEntry);
        cursor.continue();
      } else {
        resolve(results);
      }
    };
    request.onerror = () => resolve([]);
  });
}

export async function clearHistory(): Promise<void> {
  const db = await openDatabase();
  if (!db) {
    writeLocal(LS_HISTORY, []);
    return;
  }
  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_HISTORY, 'readwrite');
    tx.objectStore(STORE_HISTORY).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function deleteHistoryEntry(id: number): Promise<void> {
  const db = await openDatabase();
  if (!db) {
    const list = readLocal<HistoryEntry[]>(LS_HISTORY, []).filter((e) => e.id !== id);
    writeLocal(LS_HISTORY, list);
    return;
  }
  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_HISTORY, 'readwrite');
    tx.objectStore(STORE_HISTORY).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

/** Complète les enregistrements plus anciens avec les champs ajoutés depuis. */
function normalizeProgress(stored: Progress | undefined): Progress {
  if (!stored) return { ...EMPTY_PROGRESS };
  return {
    ...EMPTY_PROGRESS,
    ...stored,
    streak: stored.streak ?? 0,
    bestStreak: Math.max(stored.bestStreak ?? 0, stored.streak ?? 0),
    byType: stored.byType ?? {},
    lessonsRead: stored.lessonsRead ?? [],
  };
}

export async function getProgress(): Promise<Progress> {
  const db = await openDatabase();
  if (!db) {
    return normalizeProgress(readLocal<Progress>(LS_PROGRESS, EMPTY_PROGRESS));
  }
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_PROGRESS, 'readonly');
    const request = tx.objectStore(STORE_PROGRESS).get('global');
    request.onsuccess = () => resolve(normalizeProgress(request.result?.value as Progress | undefined));
    request.onerror = () => resolve(EMPTY_PROGRESS);
  });
}

export async function saveProgress(progress: Progress): Promise<void> {
  const db = await openDatabase();
  if (!db) {
    writeLocal(LS_PROGRESS, progress);
    return;
  }
  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_PROGRESS, 'readwrite');
    tx.objectStore(STORE_PROGRESS).put({ key: 'global', value: progress });
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function recordExerciseResult(
  type: string,
  correct: boolean,
  score: number,
): Promise<Progress> {
  const progress = await getProgress();
  const stat = progress.byType[type] ?? { attempts: 0, correct: 0, lastPlayed: 0 };
  const streak = correct ? progress.streak + 1 : 0;
  const updated: Progress = {
    ...progress,
    totalExercises: progress.totalExercises + 1,
    correctExercises: progress.correctExercises + (correct ? 1 : 0),
    streak,
    bestStreak: Math.max(progress.bestStreak ?? 0, streak),
    lastActivity: Date.now(),
    byType: {
      ...progress.byType,
      [type]: {
        attempts: stat.attempts + 1,
        correct: stat.correct + (correct ? 1 : 0),
        lastPlayed: Date.now(),
        bestScore: Math.max(stat.bestScore ?? 0, score),
      },
    },
  };
  await saveProgress(updated);
  return updated;
}

export async function markLessonRead(lessonId: string): Promise<Progress> {
  const progress = await getProgress();
  if (progress.lessonsRead.includes(lessonId)) return progress;
  const updated: Progress = {
    ...progress,
    lessonsRead: [...progress.lessonsRead, lessonId],
    lastActivity: Date.now(),
  };
  await saveProgress(updated);
  return updated;
}

export async function resetAll(): Promise<void> {
  await clearHistory();
  await saveProgress(EMPTY_PROGRESS);
  try {
    localStorage.removeItem('chimie-interactive:parametres');
  } catch {
    /* ignore */
  }
}

/* ------------------------------------------------------------------ */
/* Suivi de l'apprentissage des leçons                                 */
/* ------------------------------------------------------------------ */

const LS_LEARNING = 'chimie-interactive:apprentissage';

/** Charge le suivi pédagogique (IndexedDB, repli localStorage). */
export async function getLearning(): Promise<LearningState> {
  const db = await openDatabase();
  if (!db) {
    return readLocal<LearningState>(LS_LEARNING, emptyLearning());
  }
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_PROGRESS, 'readonly');
    const request = tx.objectStore(STORE_PROGRESS).get('learning');
    request.onsuccess = () => {
      const value = request.result?.value as LearningState | undefined;
      resolve(value && value.version === 1 ? value : emptyLearning());
    };
    request.onerror = () => resolve(emptyLearning());
  });
}

/** Enregistre le suivi pédagogique (écriture locale uniquement). */
export async function saveLearning(state: LearningState): Promise<void> {
  const db = await openDatabase();
  if (!db) {
    writeLocal(LS_LEARNING, state);
    return;
  }
  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_PROGRESS, 'readwrite');
    tx.objectStore(STORE_PROGRESS).put({ key: 'learning', value: state });
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
    tx.onabort = () => resolve();
  });
}

/** Paramètres utilisateur (thème, précision, animations) stockés en localStorage. */
export interface Settings {
  theme: 'clair' | 'sombre' | 'auto';
  decimals: number;
  animations: boolean;
  reduceMotion: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  theme: 'auto',
  decimals: 3,
  animations: true,
  reduceMotion: false,
};

const LS_SETTINGS = 'chimie-interactive:parametres';

export function loadSettings(): Settings {
  return { ...DEFAULT_SETTINGS, ...readLocal<Partial<Settings>>(LS_SETTINGS, {}) };
}

export function saveSettings(settings: Settings): void {
  writeLocal(LS_SETTINGS, settings);
}
