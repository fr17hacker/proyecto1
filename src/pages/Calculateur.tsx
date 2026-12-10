import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../state';
import {
  concentrationFrom,
  dilution,
  frNumber,
  gasVolume,
  massFromMoles,
  massPercent,
  molarMassSteps,
  molesFromConcentration,
  molesFromMass,
  molesFromParticles,
  particlesFromMoles,
  solveStoichiometry,
} from '../lib/stoichiometry';
import type { CalcResult } from '../lib/stoichiometry';
import { analyzeFormula, parseEquation } from '../lib/formula';
import { balanceEquation } from '../lib/balance';
import { addHistoryEntry } from '../lib/db';
import { CalcSteps, Formula, Notice } from '../components/ui';

type Tab =
  | 'masse'
  | 'quantite'
  | 'particules'
  | 'concentration'
  | 'gaz'
  | 'dilution'
  | 'pourcentage'
  | 'stoechiometrie';

const TABS: { key: Tab; label: string }[] = [
  { key: 'masse', label: 'Masse molaire' },
  { key: 'quantite', label: 'Quantité de matière' },
  { key: 'particules', label: 'Particules' },
  { key: 'concentration', label: 'Concentration' },
  { key: 'gaz', label: 'Volume molaire' },
  { key: 'dilution', label: 'Dilution' },
  { key: 'pourcentage', label: 'Pourcentage massique' },
  { key: 'stoechiometrie', label: 'Stœchiométrie' },
];

function toNumber(value: string): number {
  return Number(value.replace(',', '.').trim());
}

function ResultBox({ result, unit }: { result: CalcResult | null; unit?: string }) {
  if (!result) {
    return <Notice kind="info">Renseignez les données pour lancer le calcul.</Notice>;
  }
  if (!result.ok) {
    return (
      <Notice kind="danger" title="Calcul impossible :">
        {result.error ?? 'Données invalides.'}
      </Notice>
    );
  }
  return (
    <div className="card inner">
      <div className="card-head">
        <h3>Résultat</h3>
        <span className="badge ok">
          {frNumber(result.value)} {result.unit || unit || ''}
        </span>
      </div>
      <CalcSteps steps={result.steps} />
    </div>
  );
}

export default function Calculateur() {
  const { sharedEquation, clearSharedEquation, notify } = useApp();
  const [tab, setTab] = useState<Tab>('masse');

  const [formula, setFormula] = useState('H2O');
  const [mass, setMass] = useState('18');
  const [moles, setMoles] = useState('1');
  const [particles, setParticles] = useState('6,022e23');
  const [concMoles, setConcMoles] = useState('0,5');
  const [concVolume, setConcVolume] = useState('0,25');
  const [concValue, setConcValue] = useState('0,1');
  const [concVolForMoles, setConcVolForMoles] = useState('0,5');
  const [gasMoles, setGasMoles] = useState('1');
  const [gasConditions, setGasConditions] = useState<'cntp' | '25c'>('cntp');
  const [c1, setC1] = useState('0,1');
  const [v1, setV1] = useState('');
  const [c2, setC2] = useState('0,01');
  const [v2, setV2] = useState('100');
  const [percentSymbol, setPercentSymbol] = useState('H');

  const [equation, setEquation] = useState('CH4 + 2 O2 -> CO2 + 2 H2O');
  const [amounts, setAmounts] = useState<string[]>([]);
  const [targetIndex, setTargetIndex] = useState(0);
  const [actualMass, setActualMass] = useState('');

  useEffect(() => {
    if (sharedEquation) {
      setEquation(sharedEquation);
      setTab('stoechiometrie');
      clearSharedEquation();
    }
  }, [sharedEquation, clearSharedEquation]);

  const parsedFormula = useMemo(() => analyzeFormula(formula), [formula]);

  const molarMass = useMemo<CalcResult | null>(
    () => (formula.trim() ? molarMassSteps(formula) : null),
    [formula],
  );

  const quantityResult = useMemo<CalcResult | null>(() => {
    if (!parsedFormula.ok) return null;
    const m = toNumber(mass);
    if (!Number.isFinite(m) || m <= 0) return null;
    return molesFromMass(m, parsedFormula.molarMass, formula);
  }, [mass, parsedFormula, formula]);

  const particlesResult = useMemo<CalcResult | null>(() => {
    const n = toNumber(moles);
    if (!Number.isFinite(n) || n <= 0) return null;
    return particlesFromMoles(n);
  }, [moles]);

  const molesFromParticlesResult = useMemo<CalcResult | null>(() => {
    const p = toNumber(particles);
    if (!Number.isFinite(p) || p <= 0) return null;
    return molesFromParticles(p);
  }, [particles]);

  const concentrationResult = useMemo<CalcResult | null>(() => {
    const n = toNumber(concMoles);
    const v = toNumber(concVolume);
    if (!Number.isFinite(n) || !Number.isFinite(v) || v <= 0) return null;
    return concentrationFrom(n, v, formula);
  }, [concMoles, concVolume, formula]);

  const molesFromConcentrationResult = useMemo<CalcResult | null>(() => {
    const c = toNumber(concValue);
    const v = toNumber(concVolForMoles);
    if (!Number.isFinite(c) || !Number.isFinite(v) || c <= 0 || v <= 0) return null;
    return molesFromConcentration(c, v);
  }, [concValue, concVolForMoles]);

  const gasResult = useMemo<CalcResult | null>(() => {
    const n = toNumber(gasMoles);
    if (!Number.isFinite(n) || n <= 0) return null;
    return gasVolume(n, gasConditions);
  }, [gasMoles, gasConditions]);

  const dilutionResult = useMemo<CalcResult | null>(() => {
    const a = c1.trim() ? toNumber(c1) : null;
    const b = v1.trim() ? toNumber(v1) : null;
    const c = c2.trim() ? toNumber(c2) : null;
    const d = v2.trim() ? toNumber(v2) : null;
    if (a === null && b === null) return null;
    return dilution(a ?? 0, b, c, d);
  }, [c1, v1, c2, v2]);

  const percentResult = useMemo<CalcResult | null>(() => {
    if (!formula.trim() || !percentSymbol.trim()) return null;
    return massPercent(formula, percentSymbol.trim());
  }, [formula, percentSymbol]);

  const balance = useMemo(() => {
    const parsed = parseEquation(equation);
    if (!parsed.ok) return { ok: false as const, error: parsed.error ?? 'Équation illisible.' };
    return balanceEquation(parsed);
  }, [equation]);

  const stoichiometry = useMemo(() => {
    if (!balance.ok) return null;
    const values = balance.reactants.map((_, index) => {
      const raw = amounts[index];
      if (!raw || !raw.trim()) return null;
      const value = toNumber(raw);
      return Number.isFinite(value) && value > 0 ? { index, value, unit: 'g' as const } : null;
    });
    const valid = values.filter((item): item is { index: number; value: number; unit: 'g' } => item !== null);
    if (valid.length === 0) return null;
    const actual = actualMass.trim() ? toNumber(actualMass) : null;
    return solveStoichiometry(
      balance,
      valid,
      targetIndex,
      actual !== null && Number.isFinite(actual) && actual > 0 ? actual : null,
    );
  }, [balance, amounts, targetIndex, actualMass]);

  async function saveCalculation() {
    const label = TABS.find((item) => item.key === tab)?.label ?? 'Calcul';
    await addHistoryEntry({
      kind: 'calcul',
      title: label,
      detail: formula ? `Espèce : ${formula}` : 'Calcul chimique',
      createdAt: Date.now(),
    });
    notify('Calcul enregistré dans l’historique.', 'ok');
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-head">
          <h2>Calculateur chimique</h2>
          <button type="button" className="btn small" onClick={saveCalculation}>
            Enregistrer
          </button>
        </div>
        <div className="tabs" role="tablist">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              className={`tab ${tab === item.key ? 'active' : ''}`}
              onClick={() => setTab(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'masse' ? (
          <div className="grid cols-2">
            <label className="field">
              <span>Formule chimique</span>
              <input
                className="input"
                value={formula}
                onChange={(event) => setFormula(event.target.value)}
                spellCheck={false}
              />
            </label>
            <ResultBox result={molarMass} />
          </div>
        ) : null}

        {tab === 'quantite' ? (
          <div className="grid cols-2">
            <div>
              <label className="field">
                <span>Formule</span>
                <input
                  className="input"
                  value={formula}
                  onChange={(event) => setFormula(event.target.value)}
                />
              </label>
              <label className="field">
                <span>Masse de l’échantillon (g)</span>
                <input
                  className="input"
                  value={mass}
                  inputMode="decimal"
                  onChange={(event) => setMass(event.target.value)}
                />
              </label>
              <p className="foot-note">
                Masse molaire utilisée : {parsedFormula.ok ? `${frNumber(parsedFormula.molarMass)} g/mol` : '—'}
              </p>
            </div>
            <ResultBox result={quantityResult} />
          </div>
        ) : null}

        {tab === 'particules' ? (
          <div className="grid cols-2">
            <div>
              <label className="field">
                <span>Quantité de matière (mol) → nombre de particules</span>
                <input
                  className="input"
                  value={moles}
                  inputMode="decimal"
                  onChange={(event) => setMoles(event.target.value)}
                />
              </label>
              <ResultBox result={particlesResult} />
              <label className="field">
                <span>Nombre de particules → quantité de matière (mol)</span>
                <input
                  className="input"
                  value={particles}
                  onChange={(event) => setParticles(event.target.value)}
                />
              </label>
              <ResultBox result={molesFromParticlesResult} />
            </div>
            <Notice kind="info" title="Nombre d’Avogadro :">
              N<sub>A</sub> = 6,022 140 76 × 10²³ mol⁻¹. Une mole contient toujours ce nombre
              d’entités, quel que soit le corps chimique.
            </Notice>
          </div>
        ) : null}

        {tab === 'concentration' ? (
          <div className="grid cols-2">
            <div>
              <label className="field">
                <span>Quantité de soluté (mol)</span>
                <input
                  className="input"
                  value={concMoles}
                  inputMode="decimal"
                  onChange={(event) => setConcMoles(event.target.value)}
                />
              </label>
              <label className="field">
                <span>Volume de solution (L)</span>
                <input
                  className="input"
                  value={concVolume}
                  inputMode="decimal"
                  onChange={(event) => setConcVolume(event.target.value)}
                />
              </label>
              <ResultBox result={concentrationResult} />
            </div>
            <div>
              <label className="field">
                <span>Concentration (mol/L) × volume (L) → quantité de matière</span>
                <input
                  className="input"
                  value={concValue}
                  inputMode="decimal"
                  onChange={(event) => setConcValue(event.target.value)}
                />
              </label>
              <label className="field">
                <span>Volume (L)</span>
                <input
                  className="input"
                  value={concVolForMoles}
                  inputMode="decimal"
                  onChange={(event) => setConcVolForMoles(event.target.value)}
                />
              </label>
              <ResultBox result={molesFromConcentrationResult} />
            </div>
          </div>
        ) : null}

        {tab === 'gaz' ? (
          <div className="grid cols-2">
            <div>
              <label className="field">
                <span>Quantité de gaz (mol)</span>
                <input
                  className="input"
                  value={gasMoles}
                  inputMode="decimal"
                  onChange={(event) => setGasMoles(event.target.value)}
                />
              </label>
              <div className="chips">
                <button
                  type="button"
                  className={`chip ${gasConditions === 'cntp' ? 'active' : ''}`}
                  onClick={() => setGasConditions('cntp')}
                >
                  CNTP (0 °C, 101,325 kPa)
                </button>
                <button
                  type="button"
                  className={`chip ${gasConditions === '25c' ? 'active' : ''}`}
                  onClick={() => setGasConditions('25c')}
                >
                  25 °C (100 kPa)
                </button>
              </div>
            </div>
            <ResultBox result={gasResult} />
          </div>
        ) : null}

        {tab === 'dilution' ? (
          <div className="grid cols-2">
            <div>
              <p className="foot-note">Renseignez trois grandeurs : la quatrième est calculée.</p>
              <label className="field">
                <span>C₁ (mol/L)</span>
                <input className="input" value={c1} inputMode="decimal" onChange={(e) => setC1(e.target.value)} />
              </label>
              <label className="field">
                <span>V₁ (L)</span>
                <input className="input" value={v1} inputMode="decimal" onChange={(e) => setV1(e.target.value)} />
              </label>
              <label className="field">
                <span>C₂ (mol/L)</span>
                <input className="input" value={c2} inputMode="decimal" onChange={(e) => setC2(e.target.value)} />
              </label>
              <label className="field">
                <span>V₂ (L)</span>
                <input className="input" value={v2} inputMode="decimal" onChange={(e) => setV2(e.target.value)} />
              </label>
            </div>
            <ResultBox result={dilutionResult} />
          </div>
        ) : null}

        {tab === 'pourcentage' ? (
          <div className="grid cols-2">
            <div>
              <label className="field">
                <span>Formule</span>
                <input className="input" value={formula} onChange={(e) => setFormula(e.target.value)} />
              </label>
              <label className="field">
                <span>Symbole de l’élément</span>
                <input
                  className="input"
                  value={percentSymbol}
                  onChange={(e) => setPercentSymbol(e.target.value)}
                  maxLength={2}
                />
              </label>
            </div>
            <ResultBox result={percentResult} />
          </div>
        ) : null}

        {tab === 'stoechiometrie' ? (
          <div>
            <label className="field">
              <span>Équation de la réaction</span>
              <input
                className="input equation"
                value={equation}
                onChange={(e) => setEquation(e.target.value)}
                spellCheck={false}
              />
            </label>
            {!balance.ok ? (
              <Notice kind="danger" title="Équation invalide :">
                {balance.error}
              </Notice>
            ) : (
              <>
                <p className="foot-note">
                  Équation équilibrée : <Formula value={balance.equation} />
                </p>
                <div className="grid cols-2">
                  <div>
                    <h3 className="mini-title">Masse de chaque réactif (g)</h3>
                    {balance.reactants.map((species, index) => (
                      <label className="field" key={`${species.formula}-${index}`}>
                        <span>
                          <Formula value={species.formula} /> (M = {frNumber(species.molarMass)} g/mol)
                        </span>
                        <input
                          className="input"
                          value={amounts[index] ?? ''}
                          inputMode="decimal"
                          placeholder="Laisser vide si inconnu"
                          onChange={(event) => {
                            const next = [...amounts];
                            next[index] = event.target.value;
                            setAmounts(next);
                          }}
                        />
                      </label>
                    ))}
                    <label className="field">
                      <span>Produit ciblé</span>
                      <select
                        className="input"
                        value={targetIndex}
                        onChange={(event) => setTargetIndex(Number(event.target.value))}
                      >
                        {balance.products.map((species, index) => (
                          <option key={`${species.formula}-${index}`} value={index}>
                            {species.formula}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="field">
                      <span>Masse réellement obtenue (g) — facultatif</span>
                      <input
                        className="input"
                        value={actualMass}
                        inputMode="decimal"
                        onChange={(event) => setActualMass(event.target.value)}
                        placeholder="Pour calculer le rendement"
                      />
                    </label>
                  </div>
                  <div>
                    {stoichiometry === null ? (
                      <Notice kind="info">
                        Indiquez la masse d’au moins un réactif pour déterminer le réactif limitant.
                      </Notice>
                    ) : !stoichiometry.ok ? (
                      <Notice kind="danger" title="Calcul impossible :">
                        {stoichiometry.error ?? 'Données incomplètes.'}
                      </Notice>
                    ) : (
                      <div className="card inner">
                        <div className="card-head">
                          <h3>Bilan de matière</h3>
                          <span className="badge primary">
                            {stoichiometry.limiting
                              ? `Limitant : ${stoichiometry.limiting.formula}`
                              : 'Réactif limitant indéterminé'}
                          </span>
                        </div>
                        <CalcSteps steps={stoichiometry.steps} />
                        {stoichiometry.product ? (
                          <p className="foot-note">
                            Produit formé : {stoichiometry.product.name} —{' '}
                            {frNumber(stoichiometry.product.mass)} g ({frNumber(stoichiometry.product.moles)} mol)
                          </p>
                        ) : null}
                        {stoichiometry.yieldPercent !== null &&
                        stoichiometry.yieldPercent !== undefined ? (
                          <p className="foot-note">
                            Rendement expérimental : {frNumber(stoichiometry.yieldPercent, 2)} %
                          </p>
                        ) : null}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        ) : null}
      </div>

      <Notice kind="info" title="Unités et précision :">
        les volumes sont exprimés en litres et les masses en grammes. Les calculs utilisent les
        masses atomiques standard ; l’affichage arrondit le résultat sans modifier la valeur
        exacte utilisée pour les calculs suivants.
      </Notice>
    </div>
  );
}
