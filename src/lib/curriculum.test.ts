import { describe, it, expect } from 'vitest';
import {
  ALL_LESSONS,
  LEVELS,
  getLesson,
  lessonsOfLevel,
  modulesOfLevel,
  searchLessons,
  curriculumStats,
  missingPrerequisites,
  nextLesson,
} from './curriculum';
import type { LessonStatus } from './curriculum';

describe('bibliothèque de cours', () => {
  it('couvre les 20 niveaux du programme avec un identifiant unique par leçon', () => {
    const ids = new Set(ALL_LESSONS.map((lesson) => lesson.id));
    expect(ids.size).toBe(ALL_LESSONS.length);
    expect(ALL_LESSONS.length).toBeGreaterThanOrEqual(100);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.level)).size).toBe(20);
    expect(LEVELS.length).toBe(20);
    for (const lesson of ALL_LESSONS) {
      expect(LEVELS.some((level) => level.id === lesson.level)).toBe(true);
    }
  });

  it('chaque leçon contient un vrai contenu pédagogique structuré', () => {
    for (const lesson of ALL_LESSONS) {
      expect(lesson.title.length).toBeGreaterThan(3);
      expect(lesson.summary.length).toBeGreaterThan(20);
      expect(lesson.duration).toBeGreaterThan(0);
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(3);
      expect(lesson.sections.length).toBeGreaterThanOrEqual(1);
      expect(lesson.sections.every((section) => section.body.length > 0)).toBe(true);
      expect(lesson.examples.length).toBeGreaterThanOrEqual(1);
      expect(lesson.keyPoints.length).toBeGreaterThanOrEqual(2);
      expect(lesson.quiz.length).toBeGreaterThanOrEqual(1);
      for (const question of lesson.quiz) {
        expect(question.choices.length).toBeGreaterThanOrEqual(2);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(question.choices.length);
        expect(question.explanation.length).toBeGreaterThan(0);
      }
    }
  });

  it('les prérequis référencent uniquement des leçons publiées', () => {
    for (const lesson of ALL_LESSONS) {
      for (const id of lesson.prerequisites) {
        expect(getLesson(id), `prérequis manquant ${id} dans ${lesson.id}`).toBeTruthy();
      }
    }
  });

  it('les statistiques du programme sont cohérentes', () => {
    const stats = curriculumStats();
    expect(stats.total).toBe(ALL_LESSONS.length);
    expect(stats.levels).toBe(20);
    expect(stats.modules).toBeGreaterThanOrEqual(20);
    expect(stats.minutes).toBe(ALL_LESSONS.reduce((sum, lesson) => sum + lesson.duration, 0));
  });

  it('les niveaux et modules regroupent leurs leçons', () => {
    const level10 = lessonsOfLevel(10);
    expect(level10.length).toBeGreaterThanOrEqual(5);
    expect(level10.every((lesson) => lesson.level === 10)).toBe(true);
    const modules = modulesOfLevel(11);
    expect(modules.length).toBeGreaterThanOrEqual(1);
    expect(modules.reduce((sum, item) => sum + item.lessons.length, 0)).toBe(lessonsOfLevel(11).length);
  });

  it('les chaînes ramifiées et la nomenclature IUPAC sont couvertes', () => {
    expect(searchLessons({ query: 'ramifi' }).length).toBeGreaterThanOrEqual(5);
    expect(searchLessons({ query: 'nomenclature' }).length).toBeGreaterThanOrEqual(5);
    const chaines = ALL_LESSONS.filter((lesson) => lesson.level === 10);
    expect(chaines.length).toBeGreaterThanOrEqual(5);
  });

  it('les prérequis non satisfaits sont détectés et la leçon suivante est proposée', () => {
    const lesson = ALL_LESSONS.find((item) => item.prerequisites.length > 0);
    expect(lesson).toBeTruthy();
    if (!lesson) return;
    const statuses: Record<string, LessonStatus> = {};
    expect(missingPrerequisites(lesson, statuses).length).toBe(lesson.prerequisites.length);
    const satisfied: Record<string, LessonStatus> = {};
    for (const id of lesson.prerequisites) satisfied[id] = 'terminee';
    expect(missingPrerequisites(lesson, satisfied)).toHaveLength(0);
    const next = nextLesson(lesson);
    if (next) expect(next.id).not.toBe(lesson.id);
  });
});
