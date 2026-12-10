import type { ReactNode } from 'react';
import { formulaToHtml } from '../lib/formula';
import type { CalcStep } from '../lib/stoichiometry';
import type { BalanceStep } from '../lib/balance';
import { describeSpecies, stateLabel } from '../lib/nomenclature';

/** Formule chimique avec indices correctement positionnés. */
export function Formula({ value }: { value: string }) {
  return (
    <span
      className="formula"
      dangerouslySetInnerHTML={{ __html: formulaToHtml(value) }}
    />
  );
}

/** Équation complète affichée en grand. */
export function EquationLine({ value }: { value: string }) {
  return (
    <p
      className="equation"
      dangerouslySetInnerHTML={{ __html: formulaToHtml(value) }}
    />
  );
}

export function Notice({
  kind = 'info',
  title,
  children,
}: {
  kind?: 'info' | 'ok' | 'warn' | 'danger';
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className={`notice ${kind}`}>
      {title ? <strong>{title} </strong> : null}
      {children}
    </div>
  );
}

/** Démarche de calcul : formule littérale, substitution, résultat, commentaire. */
export function CalcSteps({ steps }: { steps: CalcStep[] }) {
  if (steps.length === 0) return null;
  return (
    <div className="step-list">
      {steps.map((step, index) => (
        <div className="step" key={`${step.label}-${index}`}>
          <h4>{step.label}</h4>
          {step.formula ? (
            <p>
              Formule : <code>{step.formula}</code>
            </p>
          ) : null}
          {step.substitution ? <p>Application numérique : <code>{step.substitution}</code></p> : null}
          {step.result ? (
            <p>
              Résultat : <strong>{step.result}</strong>
            </p>
          ) : null}
          {step.note ? <p>{step.note}</p> : null}
        </div>
      ))}
    </div>
  );
}

/** Explication d'équilibrage étape par étape. */
export function BalanceSteps({ steps }: { steps: BalanceStep[] }) {
  if (steps.length === 0) return null;
  return (
    <div className="step-list">
      {steps.map((step, index) => (
        <div className="step" key={`${step.title}-${index}`}>
          <h4>{step.title}</h4>
          {step.text ? <p>{step.text}</p> : null}
          {step.list ? (
            <ul>
              {step.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {step.equations ? (
            <ul>
              {step.equations.map((item) => (
                <li key={item}>
                  <Formula value={item} />
                </li>
              ))}
            </ul>
          ) : null}
          {step.table ? (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    {step.table.head.map((cell) => (
                      <th key={cell}>{cell}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {step.table.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/** Fiche d'une espèce chimique : formule, nom, état, masse molaire. */
export function SpeciesCard({
  formula,
  coefficient,
  molarMass,
  atoms,
}: {
  formula: string;
  coefficient: number;
  molarMass: number;
  atoms: number;
}) {
  const info = describeSpecies(formula);
  return (
    <div className="species-card">
      <div className="top">
        <span className="coef">{coefficient === 1 ? '' : coefficient}</span>
        <Formula value={formula} />
        <span className="name">{info.name}</span>
      </div>
      <dl>
        <dt>Nom usuel</dt>
        <dd>{info.common ?? '—'}</dd>
        <dt>État (25 °C)</dt>
        <dd>{stateLabel(info.state)}</dd>
        <dt>Atomes</dt>
        <dd>{atoms}</dd>
        <dt>Masse molaire</dt>
        <dd>{molarMass.toFixed(2).replace('.', ',')} g/mol</dd>
      </dl>
      {info.note ? <p className="foot-note">{info.note}</p> : null}
      {info.generated ? (
        <p className="foot-note">
          Nom construit automatiquement par les règles de nomenclature : la formule affichée
          reste la référence.
        </p>
      ) : null}
    </div>
  );
}

export function Stat({ label, value, foot }: { label: string; value: ReactNode; foot?: string }) {
  return (
    <div className="stat">
      <span className="label">{label}</span>
      <span className="value">{value}</span>
      {foot ? <span className="foot">{foot}</span> : null}
    </div>
  );
}

export function ProgressBar({ value, max }: { value: number; max: number }) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${percent}%` }} />
    </div>
  );
}
