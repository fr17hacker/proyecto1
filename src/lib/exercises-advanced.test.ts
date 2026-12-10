import { describe, it, expect } from 'vitest';
import { buildSession, checkAnswer, DIFFICULTY_LABELS, KIND_LABELS } from './exercises';
import type { Exercise, ExerciseKind } from './exercises';

const ADVANCED_KINDS: ExerciseKind[] = ['nomenclature', 'chaines', 'groupes', 'isomerie'];

function correctAnswer(exercise: Exercise): string {
  if (exercise.input === 'choix') {
    return exercise.choices?.[exercise.correctIndex ?? 0] ?? '';
  }
  return exercise.answer ?? '';
}

describe('exercices avancés de chimie organique', () => {
  it('propose les quatre niveaux de difficulté jusqu’à « Expert »', () => {
    expect(DIFFICULTY_LABELS[1]).toBe('Découverte');
    expect(DIFFICULTY_LABELS[4]).toBe('Expert');
    expect(KIND_LABELS.nomenclature).toBe('Nomenclature IUPAC');
    expect(KIND_LABELS.chaines).toBe('Chaînes carbonées');
    expect(KIND_LABELS.groupes).toBe('Groupes fonctionnels');
    expect(KIND_LABELS.isomerie).toBe('Isomérie');
  });

  it('génère une série complète et accepte la réponse exacte de chaque exercice', () => {
    const session = buildSession({ count: 8, difficulty: 2, kinds: ADVANCED_KINDS, seed: 42 });
    expect(session).toHaveLength(8);
    for (const exercise of session) {
      expect(ADVANCED_KINDS).toContain(exercise.kind);
      expect(exercise.difficulty).toBeGreaterThanOrEqual(1);
      expect(exercise.difficulty).toBeLessThanOrEqual(4);
      expect(exercise.explanation.length).toBeGreaterThan(0);
      const outcome = checkAnswer(exercise, correctAnswer(exercise));
      expect(outcome.correct, `${exercise.id} devrait accepter sa réponse`).toBe(true);
    }
  });

  it('refuse une réponse fausse en expliquant la méthode', () => {
    const session = buildSession({ count: 4, difficulty: 2, kinds: ['nomenclature'], seed: 7 });
    const exercise = session[0];
    const outcome = checkAnswer(exercise, 'inexistantane');
    expect(outcome.correct).toBe(false);
    expect(outcome.feedback).toContain('Réponse attendue');
    expect(outcome.feedback.length).toBeGreaterThan(40);
  });

  it('tolère les espaces et les majuscules dans un nom IUPAC', () => {
    const session = buildSession({ count: 2, difficulty: 1, kinds: ['nomenclature'], seed: 11 });
    const exercise = session[0];
    const spaced = (exercise.answer ?? '').toUpperCase().replace(/-/g, ' - ');
    expect(checkAnswer(exercise, spaced).correct).toBe(true);
  });

  it('est déterministe pour une même graine', () => {
    const first = buildSession({ count: 6, difficulty: 3, kinds: ADVANCED_KINDS, seed: 2024 });
    const second = buildSession({ count: 6, difficulty: 3, kinds: ADVANCED_KINDS, seed: 2024 });
    expect(first.map((item) => item.prompt)).toEqual(second.map((item) => item.prompt));
    expect(first.map((item) => item.answer)).toEqual(second.map((item) => item.answer));
  });

  it('atteint le niveau Expert quand la difficulté demandée est maximale', () => {
    const session = buildSession({ count: 6, difficulty: 4, kinds: ADVANCED_KINDS, seed: 5 });
    expect(session.some((item) => item.difficulty === 4)).toBe(true);
    for (const exercise of session) {
      expect(checkAnswer(exercise, correctAnswer(exercise)).correct).toBe(true);
    }
  });

  it('les exercices d’isomérie reposent sur des nombres de référence', () => {
    const session = buildSession({ count: 4, difficulty: 3, kinds: ['isomerie'], seed: 3 });
    const known = new Set(['2', '3', '5', '9', '18']);
    for (const exercise of session) {
      expect(known.has(exercise.answer ?? '')).toBe(true);
      expect(exercise.choices?.length).toBeGreaterThanOrEqual(2);
    }
  });
});
