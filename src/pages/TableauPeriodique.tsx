import { useMemo, useState } from 'react';
import { ELEMENTS, getElement } from '../lib/elements';
import type { ChemicalElement } from '../lib/elements';
import { addHistoryEntry } from '../lib/db';
import { Notice } from '../components/ui';

const FAMILY_COLORS: Record<string, string> = {
  alcalin: '#f97316',
  'alcalino-terreux': '#f59e0b',
  transition: '#38bdf8',
  'post-transition': '#22d3ee',
  metalloide: '#a3e635',
  'non-metal': '#34d399',
  halogene: '#facc15',
  'gaz-noble': '#c084fc',
  lanthanide: '#fb7185',
  actinide: '#f472b6',
};

const STATE_LABELS: Record<string, string> = {
  solide: 'Solide',
  liquide: 'Liquide',
  gazeux: 'Gazeux',
  inconnu: 'Inconnu',
};

function blockLabel(block: string): string {
  return `Bloc ${block}`;
}

export default function TableauPeriodique() {
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState<string>('Toutes');
  const [selected, setSelected] = useState<ChemicalElement | null>(null);

  const families = useMemo(() => {
    const set = new Set(ELEMENTS.map((element) => element.familyLabel));
    return ['Toutes', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return ELEMENTS.filter((element) => {
      const matchFamily = family === 'Toutes' || element.familyLabel === family;
      const matchQuery =
        needle.length === 0 ||
        element.name.toLowerCase().includes(needle) ||
        element.symbol.toLowerCase() === needle ||
        String(element.z) === needle;
      return matchFamily && matchQuery;
    });
  }, [query, family]);

  const highlighted = useMemo(() => new Set(filtered.map((element) => element.z)), [filtered]);

  async function openElement(element: ChemicalElement) {
    setSelected(element);
    await addHistoryEntry({
      kind: 'element',
      title: `${element.name} (${element.symbol})`,
      detail: `Z = ${element.z} · ${element.familyLabel}`,
      createdAt: Date.now(),
    });
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-head">
          <h2>Tableau périodique</h2>
          <span className="badge">{ELEMENTS.length} éléments</span>
        </div>
        <div className="grid cols-2">
          <label className="field">
            <span>Recherche par nom, symbole ou numéro atomique</span>
            <input
              className="input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ex. : fer, Fe, 26"
            />
          </label>
          <label className="field">
            <span>Filtrer par famille</span>
            <select className="input" value={family} onChange={(event) => setFamily(event.target.value)}>
              {families.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="foot-note">
          Cliquez sur un élément pour afficher sa fiche détaillée. Les éléments hors filtre restent
          visibles mais atténués afin de conserver la lecture du tableau.
        </p>
      </div>

      <div className="card periodic-wrap">
        <div className="periodic">
          {ELEMENTS.map((element) => {
            const dim = !highlighted.has(element.z);
            return (
              <button
                type="button"
                key={element.symbol}
                className={`element-cell ${dim ? 'dim' : ''} ${selected?.symbol === element.symbol ? 'selected' : ''}`}
                style={{
                  gridRow: element.gridRow,
                  gridColumn: element.gridColumn,
                  background: `${FAMILY_COLORS[element.family] ?? '#64748b'}22`,
                  borderColor: FAMILY_COLORS[element.family] ?? '#64748b',
                }}
                onClick={() => void openElement(element)}
                title={`${element.name} — ${element.familyLabel}`}
              >
                <span className="z">{element.z}</span>
                <span className="sym">{element.symbol}</span>
                <span className="nm">{element.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Légende des familles</h2>
        </div>
        <div className="chips">
          {Array.from(new Set(ELEMENTS.map((element) => element.family))).map((key) => {
            const sample = ELEMENTS.find((element) => element.family === key);
            return (
              <span className="legend" key={key}>
                <i style={{ background: FAMILY_COLORS[key] ?? '#64748b' }} />
                {sample?.familyLabel ?? key}
              </span>
            );
          })}
        </div>
      </div>

      {selected ? (
        <div className="card">
          <div className="card-head">
            <h2>
              {selected.name} ({selected.symbol})
            </h2>
            <button type="button" className="btn small" onClick={() => setSelected(null)}>
              Fermer
            </button>
          </div>
          <div className="grid cols-2">
            <div className="table-wrap">
              <table className="table">
                <tbody>
                  <tr>
                    <th>Numéro atomique</th>
                    <td>{selected.z}</td>
                  </tr>
                  <tr>
                    <th>Masse atomique</th>
                    <td>{selected.mass.toString().replace('.', ',')} u</td>
                  </tr>
                  <tr>
                    <th>Groupe</th>
                    <td>{selected.group}</td>
                  </tr>
                  <tr>
                    <th>Période</th>
                    <td>{selected.period}</td>
                  </tr>
                  <tr>
                    <th>Famille</th>
                    <td>{selected.familyLabel}</td>
                  </tr>
                  <tr>
                    <th>Bloc</th>
                    <td>{blockLabel(selected.block)}</td>
                  </tr>
                  <tr>
                    <th>État à 25 °C</th>
                    <td>{STATE_LABELS[selected.state] ?? selected.state}</td>
                  </tr>
                  <tr>
                    <th>Élément synthétique</th>
                    <td>{selected.synthetic ? 'Oui' : 'Non'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <h3 className="mini-title">Structure électronique</h3>
              <p>
                Configuration complète : <code>{selected.electronConfig}</code>
              </p>
              <p>
                Configuration abrégée : <code>{selected.electronConfigShort}</code>
              </p>
              <p>
                Électrons par couche : {selected.shellElectrons.join(' – ')}
              </p>
              <div className="atom-summary">
                <div>
                  <strong>{selected.z}</strong>
                  <span>protons</span>
                </div>
                <div>
                  <strong>{selected.z}</strong>
                  <span>électrons (atome neutre)</span>
                </div>
                <div>
                  <strong>{selected.neutrons}</strong>
                  <span>neutrons (isotope le plus courant)</span>
                </div>
              </div>
              <p className="foot-note">
                Le nombre de neutrons correspond à l’isotope le plus abondant ; il varie selon les
                isotopes. Masse atomique standard en unités unifiées (u), source IUPAC.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <Notice kind="info">
          Sélectionnez un élément du tableau pour consulter sa configuration électronique, sa
          famille et ses particules constitutives.
        </Notice>
      )}

      <div className="card">
        <div className="card-head">
          <h2>Éléments correspondant au filtre</h2>
          <span className="badge primary">{filtered.length}</span>
        </div>
        {filtered.length === 0 ? (
          <p className="empty">Aucun élément ne correspond à cette recherche.</p>
        ) : (
          <div className="chips">
            {filtered.map((element) => (
              <button
                type="button"
                className="chip"
                key={`chip-${element.symbol}`}
                onClick={() => void openElement(getElement(element.symbol) ?? element)}
              >
                {element.symbol} · {element.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
