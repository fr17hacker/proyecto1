import { useMemo, useState } from 'react';
import { MAX_CHAIN, SUBSTITUENTS, analyzeName, analyzeSpec } from '../lib/organic';
import type { NameReport, StructureReport, StructureSpec, SubstituentKey } from '../lib/organic';
import { Notice } from '../components/ui';

type Tab = 'construire' | 'nom' | 'exemples';

interface SubRow {
  position: number;
  kind: SubstituentKey;
}

const PRESETS: { label: string; spec: StructureSpec }[] = [
  { label: 'Butane', spec: { chain: 4, substituents: [] } },
  { label: '2-méthylbutane', spec: { chain: 4, substituents: [{ position: 2, kind: 'methyle' }] } },
  {
    label: '2,2-diméthylpropane',
    spec: {
      chain: 3,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 2, kind: 'methyle' },
      ],
    },
  },
  {
    label: '3-éthyl-2-méthylhexane',
    spec: {
      chain: 6,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 3, kind: 'ethyle' },
      ],
    },
  },
  {
    label: '2,3-diméthylpentane',
    spec: {
      chain: 5,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 3, kind: 'methyle' },
      ],
    },
  },
  {
    label: '2,2,3-triméthylbutane',
    spec: {
      chain: 4,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 2, kind: 'methyle' },
        { position: 3, kind: 'methyle' },
      ],
    },
  },
  {
    label: '2-chloro-2-méthylpropane',
    spec: {
      chain: 3,
      substituents: [
        { position: 2, kind: 'chloro' },
        { position: 2, kind: 'methyle' },
      ],
    },
  },
  { label: 'Propan-2-ol', spec: { chain: 3, substituents: [], principal: 'ol', olPosition: 2 } },
  {
    label: '3-méthylbutan-2-ol',
    spec: {
      chain: 4,
      substituents: [{ position: 3, kind: 'methyle' }],
      principal: 'ol',
      olPosition: 2,
    },
  },
];

/** Schéma topologique : chaîne principale colorée, ramifications distinguées, numérotation affichée. */
function Sketch({ report }: { report: StructureReport }) {
  const layout = report.layout;
  if (!layout) return null;
  const locants = new Map<number, number>();
  for (const item of report.numbering ?? []) locants.set(item.carbon, item.locant);
  const chain = new Set(report.mainChain ?? []);
  return (
    <svg
      className="organic-sketch"
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="img"
      aria-label={`Représentation topologique de ${report.name ?? 'la structure'}`}
    >
      {layout.bonds.map((bond, index) => (
        <line
          key={`b-${index}`}
          x1={bond.x1}
          y1={bond.y1}
          x2={bond.x2}
          y2={bond.y2}
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          opacity={0.75}
        />
      ))}
      {layout.nodes.map((node, index) => {
        if (node.element !== 'C') {
          return (
            <text key={`h-${index}`} x={node.x} y={node.y + 5} textAnchor="middle" className="sketch-hetero">
              {node.label}
            </text>
          );
        }
        const inChain = node.carbon !== undefined && chain.has(node.carbon);
        return (
          <g key={`c-${index}`}>
            <circle
              cx={node.x}
              cy={node.y}
              r={inChain ? 5.5 : 4.5}
              className={inChain ? 'sketch-carbon-chain' : 'sketch-carbon-branch'}
            />
            {node.carbon !== undefined && locants.has(node.carbon) && (
              <text x={node.x} y={node.y + 22} textAnchor="middle" className="sketch-locant">
                {locants.get(node.carbon)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function ReportView({ report }: { report: StructureReport }) {
  if (!report.ok) {
    return (
      <Notice kind="danger" title="Structure non prise en charge">
        {report.message ?? 'Cette structure sort du périmètre du moteur.'}
        {report.notes.length > 0 && (
          <ul className="variables">
            {report.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        )}
      </Notice>
    );
  }
  return (
    <div className="stack">
      <div className="card">
        <div className="card-head">
          <h3 className="card-title">Nom IUPAC</h3>
        </div>
        <p className="organic-name">{report.name}</p>
        <div className="kv">
          <div>
            <span>Formule brute</span>
            <strong className="mono">{report.formula}</strong>
          </div>
          <div>
            <span>Masse molaire</span>
            <strong>{report.molarMass?.toFixed(3)} g·mol⁻¹</strong>
          </div>
          <div>
            <span>Chaîne principale</span>
            <strong>{report.mainChain?.length} carbones</strong>
          </div>
          <div>
            <span>Famille</span>
            <strong>{report.groups.join(', ')}</strong>
          </div>
        </div>
        {report.semiDeveloped && (
          <p className="mono organic-formula">{report.semiDeveloped}</p>
        )}
      </div>

      <div className="card">
        <div className="card-head">
          <h3 className="card-title">Structure et numérotation</h3>
        </div>
        <Sketch report={report} />
        <ul className="variables">
          <li>Chaîne principale : {(report.mainChain?.length ?? 0)} carbones (en couleur pleine).</li>
          <li>Ramifications et hétéroatomes : points plus petits.</li>
          <li>Numérotation retenue affichée sous chaque carbone de la chaîne.</li>
          {report.substituentSummary.map((line) => (
            <li key={line}>{line.charAt(0).toUpperCase() + line.slice(1)}.</li>
          ))}
        </ul>
        {report.notes.length > 0 && (
          <Notice kind="info" title="Remarques du moteur">
            <ul className="variables">
              {report.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </Notice>
        )}
      </div>
    </div>
  );
}

export default function Laboratoire() {
  const [tab, setTab] = useState<Tab>('construire');
  const [chain, setChain] = useState(6);
  const [principal, setPrincipal] = useState<'aucun' | 'ol'>('aucun');
  const [olPosition, setOlPosition] = useState(2);
  const [subs, setSubs] = useState<SubRow[]>([
    { position: 2, kind: 'methyle' },
    { position: 3, kind: 'ethyle' },
  ]);
  const [nameInput, setNameInput] = useState('3-éthyl-2-méthylhexane');

  const spec: StructureSpec = useMemo(
    () => ({
      chain,
      substituents: subs.filter((row) => row.position >= 1 && row.position <= chain),
      principal,
      olPosition,
    }),
    [chain, subs, principal, olPosition],
  );

  const report = useMemo(() => analyzeSpec(spec), [spec]);
  const nameReport: NameReport = useMemo(() => analyzeName(nameInput), [nameInput]);

  const updateSub = (index: number, patch: Partial<SubRow>) =>
    setSubs((rows) => rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));

  const loadPreset = (next: StructureSpec) => {
    setChain(next.chain);
    setSubs(next.substituents.map((item) => ({ position: item.position, kind: item.kind })));
    setPrincipal(next.principal ?? 'aucun');
    setOlPosition(next.olPosition ?? 2);
    setTab('construire');
  };

  return (
    <div className="page">
      <header className="page-head">
        <h1>Laboratoire de chimie organique</h1>
        <p className="lead">
          Construisez une chaîne carbonée, ajoutez des ramifications et obtenez son nom IUPAC, ou
          faites l’opération inverse. Tous les résultats sont calculés par un moteur déterministe :
          aucune réponse n’est générée par un modèle de langage.
        </p>
      </header>

      <div className="course-tabs" role="tablist" aria-label="Outils du laboratoire">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'construire'}
          className={`course-tab${tab === 'construire' ? ' active' : ''}`}
          onClick={() => setTab('construire')}
        >
          Construire une structure
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'nom'}
          className={`course-tab${tab === 'nom' ? ' active' : ''}`}
          onClick={() => setTab('nom')}
        >
          Nom → structure
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'exemples'}
          className={`course-tab${tab === 'exemples' ? ' active' : ''}`}
          onClick={() => setTab('exemples')}
        >
          Exemples guidés
        </button>
      </div>

      {tab === 'construire' && (
        <div className="stack">
          <section className="card">
            <div className="card-head">
              <h2 className="card-title">Chaîne principale</h2>
            </div>
            <div className="grid cols-2">
              <label className="field">
                <span>Nombre de carbones de la chaîne</span>
                <select
                  className="select"
                  value={chain}
                  onChange={(event) => setChain(Number(event.target.value))}
                >
                  {Array.from({ length: MAX_CHAIN }, (_, index) => index + 1).map((value) => (
                    <option key={value} value={value}>
                      {value} carbone{value > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Groupe principal</span>
                <select
                  className="select"
                  value={principal}
                  onChange={(event) => setPrincipal(event.target.value as 'aucun' | 'ol')}
                >
                  <option value="aucun">Aucun (alcane ou halogénoalcane)</option>
                  <option value="ol">Alcool (–OH)</option>
                </select>
              </label>
              {principal === 'ol' && (
                <label className="field">
                  <span>Position du groupe –OH</span>
                  <input
                    className="input"
                    type="number"
                    min={1}
                    max={chain}
                    value={olPosition}
                    onChange={(event) => setOlPosition(Number(event.target.value))}
                  />
                </label>
              )}
            </div>
          </section>

          <section className="card">
            <div className="card-head">
              <h2 className="card-title">Ramifications et substituants</h2>
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => setSubs((rows) => [...rows, { position: 1, kind: 'methyle' }])}
              >
                Ajouter un substituant
              </button>
            </div>
            {subs.length === 0 ? (
              <p className="muted small">
                Aucun substituant : la structure est une chaîne linéaire.
              </p>
            ) : (
              <div className="stack">
                {subs.map((row, index) => (
                  <div className="grid cols-2" key={`sub-${index}`}>
                    <label className="field">
                      <span>Position sur la chaîne</span>
                      <input
                        className="input"
                        type="number"
                        min={1}
                        max={chain}
                        value={row.position}
                        onChange={(event) => updateSub(index, { position: Number(event.target.value) })}
                      />
                    </label>
                    <label className="field">
                      <span>Substituant</span>
                      <select
                        className="select"
                        value={row.kind}
                        onChange={(event) =>
                          updateSub(index, { kind: event.target.value as SubstituentKey })
                        }
                      >
                        {SUBSTITUENTS.map((item) => (
                          <option key={item.key} value={item.key}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setSubs((rows) => rows.filter((_, i) => i !== index))}
                    >
                      Retirer ce substituant
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <ReportView report={report} />
        </div>
      )}

      {tab === 'nom' && (
        <div className="stack">
          <section className="card">
            <div className="card-head">
              <h2 className="card-title">Analyser un nom IUPAC</h2>
            </div>
            <label className="field">
              <span>Nom du composé</span>
              <input
                className="input"
                type="text"
                value={nameInput}
                placeholder="3-éthyl-2-méthylhexane"
                onChange={(event) => setNameInput(event.target.value)}
              />
            </label>
            <p className="tiny muted">
              Périmètre du moteur : alcanes acycliques ramifiés (méthyle, éthyle, propyle, butyle,
              isopropyle), halogénoalcanes (fluoro, chloro, bromo, iodo) et monoalcools.
            </p>
            {nameReport.preferredName && nameReport.ok && (
              <p className="small">
                Nom normalisé : <strong className="mono">{nameReport.preferredName}</strong>
              </p>
            )}
          </section>
          <ReportView report={nameReport} />
        </div>
      )}

      {tab === 'exemples' && (
        <div className="stack">
          <section className="card">
            <div className="card-head">
              <h2 className="card-title">Exemples du cours</h2>
            </div>
            <p className="small muted">
              Chargez un exemple pour l’ouvrir dans le constructeur : la chaîne principale, la
              numérotation et le nom sont recalculés devant vous.
            </p>
            <div className="chips">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  className="chip"
                  onClick={() => loadPreset(preset.spec)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </section>
          <section className="card">
            <div className="card-head">
              <h2 className="card-title">Méthode en cinq décisions</h2>
            </div>
            <ol className="variables">
              <li>Trouver la plus longue chaîne carbonée continue : elle donne le nom de base.</li>
              <li>Repérer les ramifications et les groupes fonctionnels attachés à cette chaîne.</li>
              <li>
                Numéroter de l’extrémité qui donne le plus petit indice au groupe principal, puis au
                premier point de ramification.
              </li>
              <li>
                Nommer les substituants avec leur position, classer les préfixes par ordre
                alphabétique et utiliser di-, tri-, tétra- pour les répétitions.
              </li>
              <li>Assembler : positions-substituants + chaîne + terminaison de la famille.</li>
            </ol>
          </section>
        </div>
      )}
    </div>
  );
}
