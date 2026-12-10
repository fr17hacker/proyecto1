import { describe, it, expect } from 'vitest';
import {
  emptyLearning,
  openLesson,
  recordReading,
  completeLesson,
  requestReview,
  recordQuizResult,
  resolveState,
  lessonIndicators,
  REVIEW_AFTER_DAYS,
} from './learning';

const DAY = 24 * 60 * 60 * 1000;

describe('progression pédagogique', () => {
  it('ouvrir une leçon ne la marque jamais terminée', () => {
    const state = openLesson(emptyLearning(), 'n10-chaines-ramifiees', 1000);
    const progress = state.lessons['n10-chaines-ramifiees'];
    expect(progress.state).toBe('en-cours');
    expect(progress.completedAt).toBeUndefined();
    expect(progress.reading).toBe(0);
  });

  it('la progression de lecture ne décroît jamais et conserve la position', () => {
    let state = openLesson(emptyLearning(), 'l1', 1000);
    state = recordReading(state, 'l1', 60, 420, 2000);
    state = recordReading(state, 'l1', 35, 120, 3000);
    expect(state.lessons.l1.reading).toBe(60);
    expect(state.lessons.l1.position).toBe(420);
    expect(state.lessons.l1.state).toBe('en-cours');
  });

  it('seule la validation explicite termine la leçon', () => {
    let state = recordReading(openLesson(emptyLearning(), 'l2', 1000), 'l2', 100, 900, 2000);
    expect(state.lessons.l2.state).toBe('en-cours');
    state = completeLesson(state, 'l2', 3000);
    expect(state.lessons.l2.state).toBe('terminee');
    expect(state.lessons.l2.completedAt).toBe(3000);
  });

  it('une leçon terminée depuis longtemps est présentée « à réviser »', () => {
    const state = completeLesson(emptyLearning(), 'l3', 1000);
    const later = 1000 + (REVIEW_AFTER_DAYS + 1) * DAY;
    expect(resolveState(state.lessons.l3, later)).toBe('a-reviser');
    expect(state.lessons.l3.completedAt).toBe(1000);
    expect(resolveState(state.lessons.l3, 1000 + DAY)).toBe('terminee');
  });

  it('la révision demandée repasse la leçon à réviser', () => {
    const state = requestReview(completeLesson(emptyLearning(), 'l4', 1000), 'l4', 2000);
    expect(state.lessons.l4.state).toBe('a-reviser');
  });

  it('lecture, validation et maîtrise restent trois indicateurs distincts', () => {
    let state = recordReading(openLesson(emptyLearning(), 'l5', 1000), 'l5', 80, 400, 2000);
    let indicators = lessonIndicators(state.lessons.l5, 2000);
    expect(indicators.lecture).toBe(80);
    expect(indicators.validation).toBeNull();
    expect(indicators.quizPassed).toBe(false);
    expect(indicators.maitrise).toBe(0);

    state = recordQuizResult(state, 'l5', 4, 5, 3000);
    indicators = lessonIndicators(state.lessons.l5, 3000);
    expect(indicators.lecture).toBe(80);
    expect(indicators.validation).toBe(80);
    expect(indicators.quizPassed).toBe(true);
    expect(indicators.maitrise).toBe(80);
    expect(indicators.state).toBe('en-cours');
  });

  it('le meilleur score de quiz est conservé entre les tentatives', () => {
    let state = recordQuizResult(emptyLearning(), 'l6', 2, 5, 1000);
    expect(state.lessons.l6.quiz?.passed).toBe(false);
    state = recordQuizResult(state, 'l6', 5, 5, 2000);
    expect(state.lessons.l6.quiz?.bestScore).toBe(5);
    expect(state.lessons.l6.quiz?.attempts).toBe(2);
    expect(state.lessons.l6.quiz?.passed).toBe(true);
  });
});
