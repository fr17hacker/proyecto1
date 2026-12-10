import { useEffect, useState } from 'react';
import { useApp } from '../state';
import { getHistory } from '../lib/db';
import type { HistoryEntry } from '../lib/db';
import { Stat, ProgressBar, Notice, Formula } from '../components/ui';
import { Icon } from '../components/Icon';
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

const KIND_ICONS: Record<string, 'reactions' | 'equilibrage' | 'calculateur' | 'exercices' | 'cours' | 'tableau'> = {
  reaction: 'reactions',
  equilibrage: 'equilibrage',
  calcul: 'calculateur',
  exercice: 'exercices',
  cours: 'cours',
  element: 'tableau',
};

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return 'Bonne nuit';
  if (hour < 12) return 'Bonjour';
  if (hour < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

export default function Accueil() {
  const { progress, navigate, shareEquation } = useApp();
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    let active = true;
    getHistory(5)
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
      <section className="hero">
        <div>
          <span className="eyebrow">{greeting()} · Plateforme éducative gratuite</span>
          <h1>Comprendre la chimie, réaction après réaction</h1>
          <p>
            Saisissez une équation ou importez une photographie : l’application identifie les
            substances, équilibre la réaction, explique chaque étape et calcule les quantités de
            matière.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={() => navigate('reactions')}>
              <Icon name="reactions" size={18} /> Analyser une réaction
            </button>
            <button type="button" className="btn btn-soft" onClick={() => navigate('exercices')}>
              S’entraîner
            </button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit">
            <span className="nucleus" />
            <span className="atom a1">H</span>
            <span className="atom a2">O</span>
            <span className="atom a3">C</span>
            <span className="atom a4">N</span>
          </div>
        </div>
      </section>

      <section className="quick-grid" aria-label="Accès rapides">
        <button type="button" className="quick" onClick={() => navigate('reactions')}>
          <span className="quick-icon">
            <Icon name="reactions" size={18} />
          </span>
          <strong>Réactions</strong>
          <span>Équation ou photo</span>
        </button>
        <button type="button" className="quick" onClick={() => navigate('tableau')}>
          <span className="quick-icon">
            <Icon name="tableau" size={18} />
          </span>
          <strong>Tableau périodique</strong>
          <span>{ELEMENTS.length} éléments</span>
        </button>
        <button type="button" className="quick" onClick={() => navigate('calculateur')}>
          <span className="quick-icon">
            <Icon name="calculateur" size={18} />
          </span>
          <strong>Calculateur</strong>
          <span>Masses, moles, concentrations</span>
        </button>
        <button type="button" className="quick" onClick={() => navigate('cours')}>
          <span className="quick-icon">
            <Icon name="cours" size={18} />
          </span>
          <strong>Cours</strong>
          <span>{LESSONS.length} leçons</span>
        </button>
        <button type="button" className="quick" onClick={() => navigate('exercices')}>
          <span className="quick-icon">
            <Icon name="exercices" size={18} />
          </span>
          <strong>Exercices</strong>
          <span>Correction expliquée</span>
        </button>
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

      <div className="dash-split">
        <section className="card">
          <div className="card-head">
            <div className="card-title">
              <span className="card-icon">
                <Icon name="exercices" size={17} />
              </span>
              <h2>Votre progression</h2>
            </div>
            <span className="badge primary spacer">{progress.totalExercises} tentatives</span>
          </div>
          <p className="small muted" style={{ marginBottom: 10 }}>
            {progress.totalExercises === 0
              ? 'Lancez une première série d’exercices pour suivre votre progression.'
              : `${progress.correctExercises} bonnes réponses sur ${progress.totalExercises}.`}
          </p>
          <ProgressBar
            value={progress.correctExercises}
            max={Math.max(progress.totalExercises, 1)}
          />
          <div className="row" style={{ marginTop: 16 }}>
            <button type="button" className="btn btn-soft" onClick={() => navigate('exercices')}>
              Continuer les exercices
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => navigate('cours')}>
              Reprendre un cours
            </button>
          </div>
          <p className="foot-note">
            Résultats enregistrés uniquement sur cet appareil, dans le stockage local du
            navigateur.
          </p>
        </section>

        <section className="card">
          <div className="card-head">
            <div className="card-title">
              <span className="card-icon">
                <Icon name="historique" size={17} />
              </span>
              <h2>Activités récentes</h2>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-ghost spacer"
              onClick={() => navigate('historique')}
            >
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
                  <span className="kind">
                    <Icon name={KIND_ICONS[entry.kind] ?? 'reactions'} size={17} />
                  </span>
                  <div className="body">
                    <div className="title">{entry.title}</div>
                    <div className="meta">
                      {KIND_LABELS[entry.kind] ?? entry.kind} ·{' '}
                      {new Date(entry.createdAt).toLocaleString('fr-FR')}
                      {entry.detail ? ` · ${entry.detail}` : ''}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="card">
        <div className="card-head">
          <div className="card-title">
            <span className="card-icon">
              <Icon name="equilibrage" size={17} />
            </span>
            <h2>Réactions à essayer</h2>
          </div>
          <span className="badge spacer">Exemples vérifiés</span>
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
      </section>

      <Notice kind="info" title="Fonctionnement hors ligne :">
        après la première visite, l’application, les cours, le tableau périodique, les calculs et
        les exercices restent accessibles sans connexion. Seule la reconnaissance d’une
        photographie nécessite Internet pour télécharger le moteur de reconnaissance.
      </Notice>
    </div>
  );
}
