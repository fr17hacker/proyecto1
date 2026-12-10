import { useMemo, useState } from 'react';
import { buildSession, checkAnswer, DIFFICULTY_LABELS, KIND_LABELS } from '../lib/exercises';
import type { Difficulty, Exercise, ExerciseKind } from '../lib/exercises';
import { addHistoryEntry, recordExerciseResult } from '../lib/db';
import { useApp } from '../state';
import { Formula, Notice, ProgressBar, Stat } from '../components/ui';

const ALL_KINDS: ExerciseKind[] = [
  'qcm',
  'equilibrage',
  'element',
  'masse-molaire',
  'stoechiometrie',
  'molecule',
  'nomenclature',
  'chaines',
  'groupes',
  'isomerie',
];

interface Answered {
  raw: string;
  correct: boolean;
  feedback: string;
}

export default function Exercices() {
  const { refreshProgress, progress, notify } = useApp();
  const [count, setCount] = useState(5);
  const [difficulty, setDifficulty] = useState<Difficulty>(2);
  const [kinds, setKinds] = useState<ExerciseKind[]>(ALL_KINDS);
  const [session, setSession] = useState<Exercise[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answered>>({});
  const [draft, setDraft] = useState('');

  const exercise = session ? session[index] : null;
  const answered = exercise ? answers[exercise.id] : undefined;

  const score = useMemo(
    () => Object.values(answers).filter((item) => item.correct).length,
    [answers],
  );

  function start() {
    if (kinds.length === 0) {
      notify('Sélectionnez au moins un type d’exercice.', 'error');
      return;
    }
    const built = buildSession({ count, difficulty, kinds, seed: Date.now() });
    setSession(built);
    setIndex(0);
    setAnswers({});
    setDraft('');
  }

  function toggleKind(kind: ExerciseKind) {
    setKinds((current) =>
      current.includes(kind) ? current.filter((item) => item !== kind) : [...current, kind],
    );
  }

  async function submit() {
    if (!exercise || !draft.trim()) {
      notify('Saisissez une réponse avant de valider.', 'error');
      return;
    }
    const outcome = checkAnswer(exercise, draft);
    setAnswers((current) => ({
      ...current,
      [exercise.id]: { raw: draft, correct: outcome.correct, feedback: outcome.feedback },
    }));
    await recordExerciseResult(exercise.kind, outcome.correct, outcome.correct ? 1 : 0);
    await refreshProgress();
  }

  async function next() {
    if (!session) return;
    if (index + 1 >= session.length) {
      const total = session.length;
      await addHistoryEntry({
        kind: 'exercice',
        title: `Série de ${total} exercices`,
        detail: `Difficulté : ${DIFFICULTY_LABELS[difficulty]}`,
        createdAt: Date.now(),
        score,
        total,
      });
      notify(`Série terminée : ${score}/${total} bonnes réponses.`, 'ok');
      setIndex(0);
      setAnswers({});
      setDraft('');
      setSession(null);
      return;
    }
    setIndex((current) => current + 1);
    setDraft('');
  }

  if (!session) {
    return (
      <div className="page">
        <div className="card">
          <div className="card-head">
            <h2>Nouvelle série d’exercices</h2>
            <span className="badge">Correction calculée</span>
          </div>
          <div className="grid cols-2">
            <div>
              <label className="field">
                <span>Nombre d’exercices</span>
                <select
                  className="input"
                  value={count}
                  onChange={(event) => setCount(Number(event.target.value))}
                >
                  {[5, 10, 15, 20].map((value) => (
                    <option key={value} value={value}>
                      {value} exercices
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Niveau de difficulté</span>
                <select
                  className="input"
                  value={difficulty}
                  onChange={(event) => setDifficulty(Number(event.target.value) as Difficulty)}
                >
                  <option value={1}>Découverte</option>
                  <option value={2}>Entraînement</option>
                  <option value={3}>Maîtrise</option>
                  <option value={4}>Expert</option>
                </select>
              </label>
            </div>
            <div>
              <span className="field-label">Types d’exercices</span>
              <div className="chips">
                {ALL_KINDS.map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    className={`chip ${kinds.includes(kind) ? 'active' : ''}`}
                    onClick={() => toggleKind(kind)}
                  >
                    {KIND_LABELS[kind]}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="chips" style={{ marginTop: 14 }}>
            <button type="button" className="btn btn-primary" onClick={start}>
              Commencer la série
            </button>
          </div>
        </div>

        <div className="grid cols-4">
          <Stat label="Exercices réalisés" value={progress.totalExercises} />
          <Stat label="Réussis" value={progress.correctExercises} />
          <Stat label="Série en cours" value={progress.streak} />
          <Stat
            label="Meilleure série"
            value={progress.bestStreak}
            foot="Bonnes réponses consécutives"
          />
        </div>

        <Notice kind="info" title="Comment sont corrigés les exercices ?">
          les réponses sont comparées à un corrigé calculé par les moteurs déterministes de
          l’application (équilibrage, masses molaires, formules). Une réponse fausse affiche la
          méthode correcte détaillée.
        </Notice>
      </div>
    );
  }

  const total = session.length;
  const done = Object.keys(answers).length;

  return (
    <div className="page">
      <div className="card">
        <div className="card-head">
          <h2>
            Exercice {index + 1} sur {total}
          </h2>
          <span className="badge primary">
            {score} bonne{score > 1 ? 's' : ''} réponse{score > 1 ? 's' : ''}
          </span>
        </div>
        <ProgressBar value={done} max={total} />
        <p className="foot-note">
          {exercise?.kindLabel} · {exercise ? DIFFICULTY_LABELS[exercise.difficulty] : ''}
        </p>
      </div>

      {exercise ? (
        <div className="card">
          <h3 className="question">{exercise.prompt}</h3>
          {exercise.display ? (
            <p className="formula-box">
              <Formula value={exercise.display} />
            </p>
          ) : null}
          <p className="foot-note">{exercise.instructions}</p>

          {exercise.input === 'choix' && exercise.choices ? (
            <div className="choice-list">
              {exercise.choices.map((choice, choiceIndex) => (
                <label
                  key={`${exercise.id}-${choiceIndex}`}
                  className={`choice ${draft === choice ? 'active' : ''}`}
                >
                  <input
                    type="radio"
                    name={`choix-${exercise.id}`}
                    value={choice}
                    checked={draft === choice}
                    disabled={Boolean(answered)}
                    onChange={() => setDraft(choice)}
                  />
                  <span>{choice}</span>
                </label>
              ))}
            </div>
          ) : (
            <label className="field">
              <span>Votre réponse</span>
              <input
                className="input"
                value={draft}
                disabled={Boolean(answered)}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={
                  exercise.input === 'nombre' ? 'Valeur numérique' : 'Équation ou formule'
                }
              />
            </label>
          )}

          <div className="chips" style={{ marginTop: 12 }}>
            {!answered ? (
              <button type="button" className="btn btn-primary" onClick={() => void submit()}>
                Valider la réponse
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={() => void next()}>
                {index + 1 >= total ? 'Terminer la série' : 'Exercice suivant'}
              </button>
            )}
          </div>

          {answered ? (
            <>
              <Notice kind={answered.correct ? 'ok' : 'danger'} title={answered.correct ? 'Correct !' : 'Réponse incorrecte.'}>
                {answered.feedback}
              </Notice>
              <div className="card inner">
                <h4>Méthode et explication</h4>
                <ol className="explanation">
                  {exercise.explanation.map((line, lineIndex) => (
                    <li key={`${exercise.id}-expl-${lineIndex}`}>{line}</li>
                  ))}
                </ol>
                {exercise.answer ? (
                  <p className="foot-note">
                    Réponse attendue : <strong>{exercise.answer}</strong>
                  </p>
                ) : null}
              </div>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
