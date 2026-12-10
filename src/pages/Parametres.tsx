import { useState } from 'react';
import { useApp } from '../state';
import { clearHistory, resetAll } from '../lib/db';
import { isOcrAvailable } from '../lib/ocr';
import { Notice } from '../components/ui';

export default function Parametres() {
  const { settings, updateSettings, theme, toggleTheme, online, notify, refreshProgress } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);

  async function handleClearHistory() {
    await clearHistory();
    notify('Historique effacé.', 'ok');
  }

  async function handleReset() {
    await resetAll();
    await refreshProgress();
    setConfirmReset(false);
    notify('Toutes les données locales ont été réinitialisées.', 'ok');
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-head">
          <h2>Apparence</h2>
          <span className="badge">Thème actif : {theme}</span>
        </div>
        <div className="chips">
          {(['clair', 'sombre', 'auto'] as const).map((value) => (
            <button
              key={value}
              type="button"
              className={`chip ${settings.theme === value ? 'active' : ''}`}
              onClick={() => updateSettings({ theme: value })}
            >
              {value === 'clair' ? 'Clair' : value === 'sombre' ? 'Sombre' : 'Automatique'}
            </button>
          ))}
          <button type="button" className="btn small" onClick={toggleTheme}>
            Basculer rapidement
          </button>
        </div>
        <p className="foot-note">
          Le mode automatique suit la préférence de votre appareil. Le choix est mémorisé sur cet
          appareil.
        </p>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Précision et affichage</h2>
        </div>
        <label className="field">
          <span>Chiffres significatifs affichés</span>
          <select
            className="input"
            value={settings.decimals}
            onChange={(event) => updateSettings({ decimals: Number(event.target.value) })}
          >
            {[2, 3, 4, 5, 6].map((value) => (
              <option key={value} value={value}>
                {value} chiffres
              </option>
            ))}
          </select>
        </label>
        <label className="checkbox">
          <input
            type="checkbox"
            checked={settings.animations}
            onChange={(event) => updateSettings({ animations: event.target.checked })}
          />
          <span>Activer les animations d’interface</span>
        </label>
        <label className="checkbox">
          <input
            type="checkbox"
            checked={settings.reduceMotion}
            onChange={(event) => updateSettings({ reduceMotion: event.target.checked })}
          />
          <span>Réduire les mouvements (accessibilité)</span>
        </label>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Fonctionnement hors ligne</h2>
          <span className={`badge ${online ? 'ok' : 'warn'}`}>
            {online ? 'Connecté' : 'Hors ligne'}
          </span>
        </div>
        <div className="table-wrap">
          <table className="table">
            <tbody>
              <tr>
                <th>Application et cours</th>
                <td>Disponibles hors ligne après la première visite</td>
              </tr>
              <tr>
                <th>Tableau périodique et calculs</th>
                <td>Entièrement locaux, aucune connexion requise</td>
              </tr>
              <tr>
                <th>Équilibrage et exercices</th>
                <td>Calculés dans le navigateur, aucune connexion requise</td>
              </tr>
              <tr>
                <th>Reconnaissance d’image</th>
                <td>
                  Moteur téléchargé à la demande : connexion nécessaire au premier usage, puis mis
                  en cache. Saisie manuelle toujours disponible.
                </td>
              </tr>
              <tr>
                <th>Historique et progression</th>
                <td>Stockés localement (IndexedDB), jamais envoyés à un serveur</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="foot-note">
          Disponibilité du moteur de reconnaissance : {isOcrAvailable() ? 'déjà chargé' : 'à télécharger au premier usage'}.
        </p>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Données locales</h2>
        </div>
        <div className="chips">
          <button type="button" className="btn" onClick={() => void handleClearHistory()}>
            Effacer l’historique
          </button>
          <button
            type="button"
            className="btn danger"
            onClick={() => setConfirmReset((value) => !value)}
          >
            Réinitialiser toutes les données
          </button>
        </div>
        {confirmReset ? (
          <Notice kind="warn" title="Confirmation requise :">
            cette action supprime l’historique, la progression des exercices et les leçons marquées
            comme lues. Elle est irréversible.
            <div className="chips" style={{ marginTop: 8 }}>
              <button type="button" className="btn danger" onClick={() => void handleReset()}>
                Confirmer la réinitialisation
              </button>
              <button type="button" className="btn" onClick={() => setConfirmReset(false)}>
                Annuler
              </button>
            </div>
          </Notice>
        ) : null}
      </div>

      <div className="card">
        <div className="card-head">
          <h2>À propos</h2>
          <span className="badge">Version 1.0.0</span>
        </div>
        <p>
          Chimie Interactive est une plateforme éducative gratuite, sans publicité, sans compte et
          sans fonctionnalité payante. Les calculs sont effectués par des algorithmes déterministes
          et vérifiables : aucune réponse n’est générée par une intelligence artificielle.
        </p>
        <p className="foot-note">
          Données scientifiques : masses atomiques standard (IUPAC), configurations électroniques
          des 118 éléments, nomenclatures usuelles en français. Les géométries moléculaires 3D sont
          calculées par la méthode VSEPR pour les petites molécules et signalées comme
          approximatives lorsqu’elles sont estimées.
        </p>
      </div>
    </div>
  );
}
