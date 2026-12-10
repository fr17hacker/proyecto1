import { useEffect, useState } from 'react';
import { useApp } from '../state';
import { getHistory } from '../lib/db';
import type { HistoryEntry } from '../lib/db';
import { Stat, ProgressBar, Notice, Formula } from '../components/ui';
import { REACTION_EXAMPLES } from '../lib/reactions';
import { LESSONS } from '../lib/lessons';
import { ELEMENTS } from '../lib/elements';

const KIND_LABELS: Record<string, string> = {
  reaction: 'Réaction',
  equilibrage: 'Équilibrage',
  calcul: 'Calcul',
  exercice: 'Exercices',
  cours: 'Cours',
  element: 'Élément',
};

export default function Accueil() {
  const { progress, navigate, shareEquation } = useApp();
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    let active = true;
    getHistory(6)
      .then((entries) => {
        if (active) setHistory(entries);
      })
      .catch(() => setHistory([]));
    return () => {
      active = false;
    };
  }, []);

  const accuracy =
    progress.totalExercises > 0
      ? Math.round((progress.correctExercises / progress.totalExercises) * 100)
      : 0;

  const examples = REACTION_EXAMPLES.slice(0, 4);

  return (
    <div className="page">
      <section className="hero card">
        <div>
          <span className="eyebrow">Plateforme éducative gratuite</span>
          <h1>Comprendre la chimie, réaction après réaction</h1>
          <p>
            Saisissez une équation ou importez une photographie : l’application identifie les
            substances, équilibre la réaction, explique chaque étape et calcule les quantités de
            matière. Tout fonctionne aussi sans connexion Internet.
          </p>
          <div className="chips" style={{ marginTop: 14 }}>
            <button type="button" className="btn btn-primary" onClick={() => navigate('reactions')}>
              Analyser une réaction
            </button>
            <button type="button" className="btn" onClick={() => navigate('equilibrage')}>
              Équilibrer une équation
            </button>
            <button type="button" className="btn" onClick={() => navigate('exercices')}>
              S’entraîner
            </button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit">
            <span className="atom a1">H</span>
            <span className="atom a2">O</span>
            <span className="atom a3">C</span>
            <span className="atom a4">N</span>
          </div>
        </div>
      </section>

      <div className="grid cols-4">
        <Stat
          label="Exercices réalisés"
          value={progress.totalExercises}
          foot={`${progress.correctExercises} réussis`}
        />
        <Stat label="Taux de réussite" value={`${accuracy} %`} foot="Toutes séries confondues" />
        <Stat label="Série en cours" value={progress.streak} foot="Bonnes réponses consécutives" />
        <Stat
          label="Cours lus"
          value={`${progress.lessonsRead.length}/${LESSONS.length}`}
          foot="Bibliothèque de cours"
        />
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Progression des exercices</h2>
          <span className="badge primary">{progress.totalExercises} tentatives</span>
        </div>
        <ProgressBar value={progress.correctExercises} max={Math.max(progress.totalExercises, 1)} />
        <p className="foot-note">
          Les résultats sont enregistrés uniquement sur cet appareil, dans le stockage local du
          navigateur.
        </p>
      </div>

      <div className="grid cols-2">
        <div className="card">
          <div className="card-head">
            <h2>Accès rapide</h2>
          </div>
          <div className="quick-grid">
            <button type="button" className="quick" onClick={() => navigate('tableau')}>
              <strong>Tableau périodique</strong>
              <span>{ELEMENTS.length} éléments, familles et configurations électroniques</span>
            </button>
            <button type="button" className="quick" onClick={() => navigate('calculateur')}>
              <strong>Calculateur</strong>
              <span>Masse molaire, concentration, réactif limitant</span>
            </button>
            <button type="button" className="quick" onClick={() => navigate('visualisation')}>
              <strong>Molécules 2D / 3D</strong>
              <span>Rotation, zoom et sélection des atomes</span>
            </button>
            <button type="button" className="quick" onClick={() => navigate('cours')}>
              <strong>Cours</strong>
              <span>{LESSONS.length} leçons du collège au lycée</span>
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>Activités récentes</h2>
            <button type="button" className="btn small" onClick={() => navigate('historique')}>
              Tout voir
            </button>
          </div>
          {history.length === 0 ? (
            <p className="empty">
              Aucune activité pour le moment. Analysez une réaction ou lancez une série
              d’exercices : vos résultats apparaîtront ici.
            </p>
          ) : (
            <div className="history-list">
              {history.map((entry) => (
                <div className="history-item" key={entry.id}>
                  <span className="kind">{KIND_LABELS[entry.kind] ?? entry.kind}</span>
                  <div className="body">
                    <div className="title">{entry.title}</div>
                    <div className="meta">
                      {new Date(entry.createdAt).toLocaleString('fr-FR')} · {entry.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Réactions à essayer</h2>
          <span className="badge">Exemples vérifiés</span>
        </div>
        <div className="grid cols-2">
          {examples.map((example) => (
            <button
              type="button"
              className="quick"
              key={example.id}
              onClick={() => shareEquation(example.equation, 'reactions')}
            >
              <strong>{example.title}</strong>
              <span>
                <Formula value={example.equation} />
              </span>
            </button>
          ))}
        </div>
      </div>

      <Notice kind="info" title="Fonctionnement hors ligne :">
        après la première visite, l’application, les cours, le tableau périodique, les calculs et
        les exercices restent accessibles sans connexion. Seule la reconnaissance d’une
        photographie nécessite Internet pour télécharger le moteur de reconnaissance.
      </Notice>
    </div>
  );
}
