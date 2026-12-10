import { useMemo, useState } from 'react';
import { LESSONS } from '../lib/lessons';
import type { Lesson, LessonLevel } from '../lib/lessons';
import { markLessonRead } from '../lib/db';
import { useApp } from '../state';
import { Formula, Notice, ProgressBar } from '../components/ui';

const LEVELS: (LessonLevel | 'Tous')[] = ['Tous', 'Collège', 'Lycée', 'Tous niveaux'];

export default function Cours() {
  const { progress, refreshProgress, notify, navigate } = useApp();
  const [level, setLevel] = useState<LessonLevel | 'Tous'>('Tous');
  const [openId, setOpenId] = useState<string | null>(LESSONS[0]?.id ?? null);

  const visible = useMemo(
    () => (level === 'Tous' ? LESSONS : LESSONS.filter((lesson) => lesson.level === level)),
    [level],
  );

  const current: Lesson | undefined = useMemo(
    () => LESSONS.find((lesson) => lesson.id === openId),
    [openId],
  );

  async function open(lesson: Lesson) {
    setOpenId(lesson.id);
    if (!progress.lessonsRead.includes(lesson.id)) {
      await markLessonRead(lesson.id);
      await refreshProgress();
      notify(`Leçon « ${lesson.title} » marquée comme lue.`, 'ok');
    }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-head">
          <h2>Bibliothèque de cours</h2>
          <span className="badge primary">
            {progress.lessonsRead.length}/{LESSONS.length} leçons lues
          </span>
        </div>
        <ProgressBar value={progress.lessonsRead.length} max={LESSONS.length} />
        <div className="chips" style={{ marginTop: 12 }}>
          {LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip ${level === item ? 'active' : ''}`}
              onClick={() => setLevel(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid cols-2">
        <div className="card">
          <div className="card-head">
            <h3>Leçons disponibles</h3>
            <span className="badge">{visible.length}</span>
          </div>
          <div className="lesson-list">
            {visible.map((lesson) => {
              const read = progress.lessonsRead.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  className={`lesson-item ${openId === lesson.id ? 'active' : ''}`}
                  onClick={() => void open(lesson)}
                >
                  <span className="title">{lesson.title}</span>
                  <span className="meta">
                    {lesson.level} · {lesson.duration} {read ? '· lu' : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="card">
          {current ? (
            <article className="lesson">
              <div className="card-head">
                <h2>{current.title}</h2>
                <span className="badge">{current.level}</span>
              </div>
              <p className="lead">{current.summary}</p>

              <h3 className="mini-title">Objectifs pédagogiques</h3>
              <ul>
                {current.objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ul>

              {current.sections.map((section, index) => (
                <section key={`${current.id}-${index}`} className="lesson-section">
                  <h3>{section.title}</h3>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                  {section.formula ? (
                    <p className="formula-box">
                      <Formula value={section.formula} />
                    </p>
                  ) : null}
                  {section.example ? (
                    <div className="example-box">
                      <strong>{section.example.title}</strong>
                      <ol>
                        {section.example.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                      <p>
                        Résultat : <strong>{section.example.result}</strong>
                      </p>
                    </div>
                  ) : null}
                  {section.tip ? <Notice kind="info">{section.tip}</Notice> : null}
                </section>
              ))}

              <h3 className="mini-title">À retenir</h3>
              <ul>
                {current.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="chips" style={{ marginTop: 12 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => navigate('exercices')}
                >
                  S’exercer sur ce chapitre
                </button>
                <button type="button" className="btn" onClick={() => setOpenId(null)}>
                  Fermer la leçon
                </button>
              </div>
            </article>
          ) : (
            <Notice kind="info">Sélectionnez une leçon dans la liste pour la lire.</Notice>
          )}
        </div>
      </div>
    </div>
  );
}
