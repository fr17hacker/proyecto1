import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../state';
import { balanceEquation } from '../lib/balance';
import { parseEquation } from '../lib/formula';
import { addHistoryEntry } from '../lib/db';
import { REACTION_EXAMPLES } from '../lib/reactions';
import { BalanceSteps, EquationLine, Formula, Notice, SpeciesCard } from '../components/ui';
import { formulaToUnicode } from '../lib/formula';

export default function Equilibrage() {
  const { sharedEquation, clearSharedEquation, notify, navigate } = useApp();
  const [input, setInput] = useState('H2 + O2 -> H2O');

  useEffect(() => {
    if (sharedEquation) {
      setInput(sharedEquation);
      clearSharedEquation();
    }
  }, [sharedEquation, clearSharedEquation]);

  const outcome = useMemo(() => {
    const trimmed = input.trim();
    if (!trimmed) {
      return { kind: 'empty' as const };
    }
    const parsed = parseEquation(trimmed);
    if (!parsed.ok) {
      return { kind: 'parse-error' as const, message: parsed.error ?? 'Équation illisible.' };
    }
    const result = balanceEquation(parsed);
    return { kind: 'result' as const, result };
  }, [input]);

  async function saveToHistory() {
    if (outcome.kind !== 'result' || !outcome.result.ok) {
      notify('Impossible d’enregistrer : l’équation n’est pas équilibrée.', 'error');
      return;
    }
    await addHistoryEntry({
      kind: 'equilibrage',
      title: formulaToUnicode(outcome.result.equation),
      detail: outcome.result.wasAlreadyBalanced
        ? 'Équation déjà équilibrée'
        : `Coefficients : ${outcome.result.coefficients.join(' : ')}`,
      createdAt: Date.now(),
    });
    notify('Équilibrage enregistré dans l’historique.', 'ok');
  }

  async function copyEquation() {
    if (outcome.kind !== 'result') return;
    const text = outcome.result.equation;
    try {
      await navigator.clipboard.writeText(text);
      notify('Équation copiée dans le presse-papiers.', 'ok');
    } catch {
      notify('Copie impossible : sélectionnez l’équation manuellement.', 'error');
    }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-head">
          <h2>Équation à équilibrer</h2>
          <span className="badge">Moteur déterministe</span>
        </div>
        <label className="field">
          <span>Écrivez les réactifs, une flèche, puis les produits</span>
          <input
            className="input equation"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ex. : C3H8 + O2 -> CO2 + H2O"
            spellCheck={false}
            autoCapitalize="off"
          />
        </label>
        <div className="chips" style={{ marginTop: 10 }}>
          <button type="button" className="btn btn-primary" onClick={saveToHistory}>
            Enregistrer le résultat
          </button>
          <button type="button" className="btn" onClick={copyEquation}>
            Copier l’équation
          </button>
          <button type="button" className="btn" onClick={() => navigate('visualisation')}>
            Voir les molécules
          </button>
        </div>
        <div className="chips" style={{ marginTop: 12 }}>
          {REACTION_EXAMPLES.slice(0, 8).map((example) => (
            <button
              type="button"
              className="chip"
              key={example.id}
              onClick={() => setInput(example.equation)}
              title={example.title}
            >
              {example.title}
            </button>
          ))}
        </div>
        <p className="foot-note">
          Symboles acceptés pour la flèche : <code>-&gt;</code>, <code>=</code>, <code>→</code>,{' '}
          <code>⇌</code>. Les coefficients déjà présents sont conservés comme point de départ.
        </p>
      </div>

      {outcome.kind === 'empty' ? (
        <Notice kind="info">Saisissez une équation pour lancer l’équilibrage.</Notice>
      ) : null}

      {outcome.kind === 'parse-error' ? (
        <Notice kind="danger" title="Équation illisible :">
          {outcome.message}
        </Notice>
      ) : null}

      {outcome.kind === 'result' && !outcome.result.ok ? (
        <Notice kind="danger" title="Équilibrage impossible :">
          {outcome.result.message}
        </Notice>
      ) : null}

      {outcome.kind === 'result' && outcome.result.ok ? (
        <>
          <div className="card">
            <div className="card-head">
              <h2>Équation équilibrée</h2>
              <span className={`badge ${outcome.result.wasAlreadyBalanced ? 'ok' : 'primary'}`}>
                {outcome.result.wasAlreadyBalanced ? 'Déjà équilibrée' : 'Équilibrée'}
              </span>
            </div>
            <EquationLine value={outcome.result.equation} />
            <p className="foot-note">
              {outcome.result.message}
            </p>
            <div className="grid cols-2" style={{ marginTop: 12 }}>
              <div>
                <h3 className="mini-title">Réactifs</h3>
                <div className="species-grid">
                  {outcome.result.reactants.map((species) => (
                    <SpeciesCard
                      key={`r-${species.formula}`}
                      formula={species.formula}
                      coefficient={species.coefficient}
                      molarMass={species.molarMass}
                      atoms={species.atoms}
                    />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mini-title">Produits</h3>
                <div className="species-grid">
                  {outcome.result.products.map((species) => (
                    <SpeciesCard
                      key={`p-${species.formula}`}
                      formula={species.formula}
                      coefficient={species.coefficient}
                      molarMass={species.molarMass}
                      atoms={species.atoms}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <h2>Conservation de la matière</h2>
              <span
                className={`badge ${
                  outcome.result.atomRows.every((row) => row.balanced) ? 'ok' : 'danger'
                }`}
              >
                {outcome.result.atomRows.every((row) => row.balanced)
                  ? 'Atomes conservés'
                  : 'Déséquilibre détecté'}
              </span>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Élément</th>
                    <th>Réactifs</th>
                    <th>Produits</th>
                    <th>Vérification</th>
                  </tr>
                </thead>
                <tbody>
                  {outcome.result.atomRows.map((row) => (
                    <tr key={row.symbol}>
                      <td>
                        {row.name} ({row.symbol})
                      </td>
                      <td>{row.left}</td>
                      <td>{row.right}</td>
                      <td>{row.balanced ? 'Équilibré' : 'À corriger'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <h2>Méthode pas à pas</h2>
            </div>
            <BalanceSteps steps={outcome.result.steps} />
            {outcome.result.alternatives.length > 0 ? (
              <Notice kind="warn" title="Autres solutions mathématiques :">
                <ul>
                  {outcome.result.alternatives.map((alt) => (
                    <li key={alt}>
                      <Formula value={alt} />
                    </li>
                  ))}
                </ul>
                Ces solutions sont proportionnelles : les coefficients minimaux entiers affichés
                ci-dessus sont la forme attendue en chimie.
              </Notice>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
