import { useEffect, useState } from 'react';
import { clearHistory, deleteHistoryEntry, getHistory } from '../lib/db';
import type { HistoryEntry } from '../lib/db';
import { useApp } from '../state';
import { Notice } from '../components/ui';

const KIND_LABELS: Record<string, string> = {
  reaction: 'Réaction',
  equilibrage: 'Équilibrage',
  calcul: 'Calcul',
  exercice: 'Exercices',
  cours: 'Cours',
  element: 'Élément',
};

const FILTERS = ['Toutes', 'reaction', 'equilibrage', 'calcul', 'exercice', 'cours', 'element'];

export default function Historique() {
  const { notify } = useApp();
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [filter, setFilter] = useState('Toutes');
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const list = await getHistory(200);
      setEntries(list);
    } catch {
      setEntries([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const visible = entries.filter((entry) => filter === 'Toutes' || entry.kind === filter);

  async function handleDelete(id: number) {
    await deleteHistoryEntry(id);
    setEntries((current) => current.filter((entry) => entry.id !== id));
    notify('Entrée supprimée.', 'ok');
  }

  async function handleClear() {
    await clearHistory();
    setEntries([]);
    notify('Historique effacé.', 'ok');
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-head">
          <h2>Historique des activités</h2>
          <div className="chips">
            <button type="button" className="btn small" onClick={() => void load()}>
              Actualiser
            </button>
            <button type="button" className="btn small danger" onClick={() => void handleClear()}>
              Tout effacer
            </button>
          </div>
        </div>
        <div className="chips">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip ${filter === item ? 'active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item === 'Toutes' ? 'Toutes' : KIND_LABELS[item] ?? item}
            </button>
          ))}
        </div>
      </div>

      {loading ? <Notice kind="info">Chargement de l’historique local…</Notice> : null}

      {!loading && visible.length === 0 ? (
        <Notice kind="info">
          Aucune activité enregistrée pour ce filtre. L’historique est conservé uniquement sur cet
          appareil, dans la base locale du navigateur.
        </Notice>
      ) : null}

      {visible.length > 0 ? (
        <div className="card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Activité</th>
                  <th>Détail</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {visible.map((entry) => (
                  <tr key={entry.id}>
                    <td>{new Date(entry.createdAt).toLocaleString('fr-FR')}</td>
                    <td>{KIND_LABELS[entry.kind] ?? entry.kind}</td>
                    <td>{entry.title}</td>
                    <td>
                      {entry.detail}
                      {entry.score !== undefined && entry.total !== undefined
                        ? ` — ${entry.score}/${entry.total}`
                        : ''}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn small danger"
                        onClick={() => {
                          if (entry.id !== undefined) void handleDelete(entry.id);
                        }}
                        aria-label={`Supprimer ${entry.title}`}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}
