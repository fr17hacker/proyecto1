/**
 * Moteur de calculs chimiques et stœchiométriques.
 *
 * Chaque fonction renvoie non seulement le résultat, mais aussi la démarche complète
 * (données, formule littérale, substitution numérique, étapes, unité) afin que
 * l'élève puisse reproduire le calcul à la main.
 *
 * Constantes utilisées :
 *  - Nombre d'Avogadro : N_A = 6,022 140 76 × 10^23 mol⁻¹ (valeur exacte depuis 2019).
 *  - Volume molaire : 22,414 L/mol à 0 °C et 101,325 kPa (CNTP)
 *                     24,00 L/mol à 25 °C et 100 kPa (conditions usuelles).
 */

import type { ElementCounts } from './formula';
import { analyzeFormula, molarMassFromCounts } from './formula';
import type { BalanceResult } from './balance';
import { describeSpecies } from './nomenclature';

export const AVOGADRO = 6.02214076e23;
export const MOLAR_VOLUME_CNTP = 22.414; // L/mol à 0 °C, 101,325 kPa
export const MOLAR_VOLUME_25C = 24.0; // L/mol à 25 °C, 100 kPa

export interface CalcStep {
  label: string;
  formula?: string;
  substitution?: string;
  result?: string;
  note?: string;
}

export interface CalcResult {
  ok: boolean;
  value: number;
  unit: string;
  steps: CalcStep[];
  error?: string;
}

/** Formate un nombre à la française, avec notation scientifique si nécessaire. */
export function frNumber(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-3 || abs >= 1e6)) {
    const exponent = Math.floor(Math.log10(abs));
    const mantissa = value / 10 ** exponent;
    return `${mantissa.toFixed(digits - 1).replace('.', ',')} × 10^${exponent}`;
  }
  const fixed = value.toFixed(digits);
  const trimmed = fixed.replace(/\.?0+$/, '');
  return (trimmed === '' ? '0' : trimmed).replace('.', ',');
}

export function frNumberSuperscript(value: number, digits = 4): string {
  return frNumber(value, digits).replace(/\^(\-?\d+)/, '×10$1');
}

/** Masse molaire avec le détail du calcul (somme des masses atomiques). */
export function molarMassSteps(formula: string): CalcResult {
  const analysis = analyzeFormula(formula);
  if (!analysis.ok) {
    return { ok: false, value: 0, unit: 'g/mol', steps: [], error: analysis.error };
  }
  const terms = analysis.elements.map((sym) => {
    const count = analysis.counts[sym];
    const mass = (analysis.molarMass / 1) * 0; // placeholder remplacé ci-dessous
    void mass;
    return { sym, count, atomic: analysis.counts[sym] > 0 ? analysis.molarMass : 0 };
  });
  void terms;
  const rows = analysis.elements.map((sym) => {
    const count = analysis.counts[sym];
    const atomic = atomicMassSafe(sym);
    return `${count} × ${frNumber(atomic, 3)}`;
  });
  return {
    ok: true,
    value: analysis.molarMass,
    unit: 'g/mol',
    steps: [
      {
        label: 'Formule et composition',
        formula: `M(${formula}) = Σ (nombre d’atomes × masse atomique)`,
        note: analysis.elements
          .map((sym) => `${analysis.counts[sym]} atome(s) de ${sym}`)
          .join(', '),
      },
      {
        label: 'Substitution',
        formula: `M(${formula}) = ${rows.join(' + ')}`,
      },
      {
        label: 'Résultat',
        result: `M(${formula}) = ${frNumber(analysis.molarMass, 3)} g/mol`,
        note: `Masse d’une mole de ${describeSpecies(formula, analysis.counts).name}.`,
      },
    ],
  };
}

function atomicMassSafe(symbol: string): number {
  // Import local pour éviter un cycle d'imports au chargement du module.
  const found = analyzeFormula(symbol);
  return found.ok ? found.molarMass : 0;
}

/** Quantité de matière à partir d'une masse. */
export function molesFromMass(mass: number, molarMass: number, formula?: string): CalcResult {
  if (!(molarMass > 0)) {
    return { ok: false, value: 0, unit: 'mol', steps: [], error: 'Masse molaire invalide.' };
  }
  if (mass < 0) {
    return { ok: false, value: 0, unit: 'mol', steps: [], error: 'La masse doit être positive.' };
  }
  const n = mass / molarMass;
  return {
    ok: true,
    value: n,
    unit: 'mol',
    steps: [
      { label: 'Données', formula: `m = ${frNumber(mass)} g`, note: formula ? `Espèce : ${formula}` : undefined },
      { label: 'Formule', formula: 'n = m / M' },
      { label: 'Substitution', formula: `n = ${frNumber(mass)} / ${frNumber(molarMass)}` },
      { label: 'Résultat', result: `n = ${frNumber(n)} mol` },
    ],
  };
}

/** Masse à partir d'une quantité de matière. */
export function massFromMoles(moles: number, molarMass: number): CalcResult {
  if (!(molarMass > 0)) {
    return { ok: false, value: 0, unit: 'g', steps: [], error: 'Masse molaire invalide.' };
  }
  const m = moles * molarMass;
  return {
    ok: true,
    value: m,
    unit: 'g',
    steps: [
      { label: 'Formule', formula: 'm = n × M' },
      { label: 'Substitution', formula: `m = ${frNumber(moles)} × ${frNumber(molarMass)}` },
      { label: 'Résultat', result: `m = ${frNumber(m)} g` },
    ],
  };
}

/** Nombre de particules à partir d'une quantité de matière. */
export function particlesFromMoles(moles: number): CalcResult {
  const count = moles * AVOGADRO;
  return {
    ok: true,
    value: count,
    unit: 'particules',
    steps: [
      { label: 'Constante', formula: 'N_A = 6,022 140 76 × 10^23 mol⁻¹' },
      { label: 'Formule', formula: 'N = n × N_A' },
      { label: 'Substitution', formula: `N = ${frNumber(moles)} × 6,022 140 76 × 10^23` },
      { label: 'Résultat', result: `N ≈ ${frNumber(count)} particules` },
    ],
  };
}

/** Quantité de matière à partir d'un nombre de particules. */
export function molesFromParticles(particles: number): CalcResult {
  const n = particles / AVOGADRO;
  return {
    ok: true,
    value: n,
    unit: 'mol',
    steps: [
      { label: 'Formule', formula: 'n = N / N_A' },
      { label: 'Substitution', formula: `n = ${frNumber(particles)} / 6,022 140 76 × 10^23` },
      { label: 'Résultat', result: `n ≈ ${frNumber(n)} mol` },
    ],
  };
}

/** Concentration molaire d'une solution. */
export function concentrationFrom(moles: number, volumeL: number, solute?: string): CalcResult {
  if (!(volumeL > 0)) {
    return { ok: false, value: 0, unit: 'mol/L', steps: [], error: 'Le volume doit être strictement positif.' };
  }
  const c = moles / volumeL;
  return {
    ok: true,
    value: c,
    unit: 'mol/L',
    steps: [
      { label: 'Données', formula: `n = ${frNumber(moles)} mol ; V = ${frNumber(volumeL)} L`, note: solute ? `Soluté : ${solute}` : undefined },
      { label: 'Formule', formula: 'C = n / V' },
      { label: 'Substitution', formula: `C = ${frNumber(moles)} / ${frNumber(volumeL)}` },
      { label: 'Résultat', result: `C = ${frNumber(c)} mol/L` },
    ],
  };
}

/** Quantité de matière présente dans une solution de concentration connue. */
export function molesFromConcentration(concentration: number, volumeL: number): CalcResult {
  const n = concentration * volumeL;
  return {
    ok: true,
    value: n,
    unit: 'mol',
    steps: [
      { label: 'Formule', formula: 'n = C × V' },
      { label: 'Substitution', formula: `n = ${frNumber(concentration)} × ${frNumber(volumeL)}` },
      { label: 'Résultat', result: `n = ${frNumber(n)} mol` },
    ],
  };
}

/** Volume molaire : volume occupé par un gaz. */
export function gasVolume(moles: number, conditions: 'cntp' | '25c' = 'cntp'): CalcResult {
  const vm = conditions === 'cntp' ? MOLAR_VOLUME_CNTP : MOLAR_VOLUME_25C;
  const label = conditions === 'cntp' ? '0 °C et 101,325 kPa (CNTP)' : '25 °C et 100 kPa';
  const v = moles * vm;
  return {
    ok: true,
    value: v,
    unit: 'L',
    steps: [
      { label: 'Conditions', formula: `V_m = ${frNumber(vm, 3)} L/mol à ${label}` },
      { label: 'Formule', formula: 'V = n × V_m' },
      { label: 'Substitution', formula: `V = ${frNumber(moles)} × ${frNumber(vm, 3)}` },
      { label: 'Résultat', result: `V = ${frNumber(v)} L` },
    ],
  };
}

/** Dilution : C₁ · V₁ = C₂ · V₂ (la quantité de matière de soluté est conservée). */
export function dilution(
  c1: number,
  v1: number | null,
  c2: number | null,
  v2: number | null,
): CalcResult & { solvedFor: string } {
  const steps: CalcStep[] = [
    { label: 'Principe', formula: 'C₁ × V₁ = C₂ × V₂', note: 'Lors d’une dilution, la quantité de matière de soluté ne change pas.' },
  ];
  const known = [c1, v1, c2, v2].filter((v) => v !== null && v > 0).length;
  if (known < 3) {
    return { ok: false, value: 0, unit: '', steps, error: 'Renseignez exactement trois grandeurs sur quatre.', solvedFor: '' };
  }
  if (v1 !== null && v1 > 0 && c2 !== null && c2 > 0 && v2 === null) {
    const c1v1 = c1 * v1;
    const v2calc = c1v1 / c2;
    steps.push({ label: 'Isoler V₂', formula: 'V₂ = (C₁ × V₁) / C₂' });
    steps.push({ label: 'Substitution', formula: `V₂ = (${frNumber(c1)} × ${frNumber(v1)}) / ${frNumber(c2)}` });
    steps.push({ label: 'Résultat', result: `V₂ = ${frNumber(v2calc)} L` });
    return { ok: true, value: v2calc, unit: 'L', steps, solvedFor: 'V₂' };
  }
  if (v1 !== null && v1 > 0 && v2 !== null && v2 > 0 && c2 === null) {
    const c2calc = (c1 * v1) / v2;
    steps.push({ label: 'Isoler C₂', formula: 'C₂ = (C₁ × V₁) / V₂' });
    steps.push({ label: 'Substitution', formula: `C₂ = (${frNumber(c1)} × ${frNumber(v1)}) / ${frNumber(v2)}` });
    steps.push({ label: 'Résultat', result: `C₂ = ${frNumber(c2calc)} mol/L` });
    return { ok: true, value: c2calc, unit: 'mol/L', steps, solvedFor: 'C₂' };
  }
  if (v1 !== null && v1 > 0 && c2 !== null && c2 > 0 && c1 === 0) {
    const c1calc = (c2 * (v2 ?? 0)) / v1;
    steps.push({ label: 'Isoler C₁', formula: 'C₁ = (C₂ × V₂) / V₁' });
    steps.push({ label: 'Résultat', result: `C₁ = ${frNumber(c1calc)} mol/L` });
    return { ok: true, value: c1calc, unit: 'mol/L', steps, solvedFor: 'C₁' };
  }
  if (c1 > 0 && c2 !== null && v2 !== null && v2 > 0) {
    const v1calc = (c2 * v2) / c1;
    steps.push({ label: 'Isoler V₁', formula: 'V₁ = (C₂ × V₂) / C₁' });
    steps.push({ label: 'Substitution', formula: `V₁ = (${frNumber(c2)} × ${frNumber(v2)}) / ${frNumber(c1)}` });
    steps.push({ label: 'Résultat', result: `V₁ = ${frNumber(v1calc)} L` });
    return { ok: true, value: v1calc, unit: 'L', steps, solvedFor: 'V₁' };
  }
  return { ok: false, value: 0, unit: '', steps, error: 'Combinaison de données non reconnue.', solvedFor: '' };
}

export interface ReactantAmount {
  /** Indice de l'espèce dans la liste des réactifs. */
  index: number;
  value: number;
  unit: 'g' | 'mol';
}

export interface StoichiometryResult {
  ok: boolean;
  steps: CalcStep[];
  error?: string;
  limiting?: {
    formula: string;
    name: string;
    moles: number;
    coefficient: number;
    ratio: number;
  };
  excess: Array<{
    formula: string;
    name: string;
    molesInitial: number;
    molesUsed: number;
    molesRemaining: number;
    massRemaining: number;
  }>;
  product?: { formula: string; name: string; coefficient: number; moles: number; mass: number };
  yieldPercent?: number;
  actualMass?: number;
}

/**
 * Résout un problème de stœchiométrie complet : réactif limitant, réactif en excès,
 * quantité de produit formé et rendement.
 */
export function solveStoichiometry(
  balance: BalanceResult,
  amounts: ReactantAmount[],
  targetProductIndex: number,
  actualMass?: number,
): StoichiometryResult {
  const steps: CalcStep[] = [];
  if (!balance.ok || balance.reactants.length === 0 || balance.products.length === 0) {
    return { ok: false, steps, excess: [], error: "Équilibrez d'abord une équation valide." };
  }
  if (amounts.length === 0) {
    return { ok: false, steps, excess: [], error: 'Indiquez la quantité d’au moins un réactif.' };
  }

  steps.push({
    label: '1. Équation équilibrée de référence',
    formula: balance.equation,
    note: 'Les coefficients donnent les proportions (rapports molaires) dans lesquelles les espèces réagissent.',
  });

  const computed = amounts.map((amount) => {
    const species = balance.reactants[amount.index];
    const name = describeSpecies(species.formula, species.counts).name;
    const moles = amount.unit === 'g' ? amount.value / species.molarMass : amount.value;
    if (amount.unit === 'g') {
      steps.push({
        label: `2. Quantité de matière de ${species.formula}`,
        formula: 'n = m / M',
        substitution: `n = ${frNumber(amount.value)} / ${frNumber(species.molarMass)} = ${frNumber(moles)} mol`,
        note: `M(${species.formula}) = ${frNumber(species.molarMass, 3)} g/mol`,
      });
    } else {
      steps.push({
        label: `2. Quantité de matière de ${species.formula}`,
        formula: `n(${species.formula}) = ${frNumber(moles)} mol (donnée directe)`,
      });
    }
    const ratio = moles / species.coefficient;
    return { species, name, moles, ratio, coefficient: species.coefficient };
  });

  steps.push({
    label: '3. Comparaison des rapports molaires',
    formula: computed
      .map((c) => `n(${c.species.formula}) / ${c.coefficient} = ${frNumber(c.moles)} / ${c.coefficient} = ${frNumber(c.ratio)} mol`)
      .join('   |   '),
    note: 'Le réactif qui donne le plus petit rapport est le réactif limitant : c’est lui qui s’épuise le premier.',
  });

  const limiting = computed.reduce((min, current) => (current.ratio < min.ratio ? current : min), computed[0]);

  const product = balance.products[targetProductIndex];
  if (!product) {
    return { ok: false, steps, excess: [], error: 'Sélectionnez un produit de la réaction.' };
  }
  const productName = describeSpecies(product.formula, product.counts).name;
  const productMoles = product.coefficient * limiting.ratio;
  const productMass = productMoles * product.molarMass;

  steps.push({
    label: '4. Réactif limitant',
    result: `${limiting.species.formula} (${limiting.name}) — rapport le plus faible : ${frNumber(limiting.ratio)} mol`,
  });

  steps.push({
    label: `5. Quantité de ${product.formula} formée`,
    formula: `n(${product.formula}) = ${product.coefficient} × ${frNumber(limiting.ratio)}`,
    substitution: `n(${product.formula}) = ${frNumber(productMoles)} mol`,
    note: `Rapport molaire ${product.coefficient} : ${limiting.coefficient} entre ${product.formula} et ${limiting.species.formula}.`,
  });

  steps.push({
    label: '6. Masse de produit attendue (rendement théorique)',
    formula: 'm = n × M',
    substitution: `m = ${frNumber(productMoles)} × ${frNumber(product.molarMass)} = ${frNumber(productMass)} g`,
    result: `m(${product.formula}) = ${frNumber(productMass)} g`,
  });

  const excess = computed
    .filter((c) => c !== limiting)
    .map((c) => {
      const used = c.coefficient * limiting.ratio;
      const remaining = Math.max(0, c.moles - used);
      return {
        formula: c.species.formula,
        name: c.name,
        molesInitial: c.moles,
        molesUsed: used,
        molesRemaining: remaining,
        massRemaining: remaining * c.species.molarMass,
      };
    });

  if (excess.length > 0) {
    steps.push({
      label: '7. Réactif(s) en excès',
      note: excess
        .map(
          (e) =>
            `${e.formula} : ${frNumber(e.molesInitial)} mol au départ, ${frNumber(e.molesUsed)} mol consommées, reste ${frNumber(e.molesRemaining)} mol (${frNumber(e.massRemaining)} g).`,
        )
        .join(' '),
    });
  }

  let yieldPercent: number | undefined;
  if (actualMass !== undefined && actualMass >= 0 && productMass > 0) {
    yieldPercent = (actualMass / productMass) * 100;
    steps.push({
      label: '8. Rendement de la réaction',
      formula: 'rendement = (masse expérimentale / masse théorique) × 100',
      substitution: `rendement = (${frNumber(actualMass)} / ${frNumber(productMass)}) × 100`,
      result: `rendement = ${frNumber(yieldPercent, 2)} %`,
      note:
        yieldPercent > 100
          ? 'Un rendement supérieur à 100 % signale une erreur de mesure ou un produit impur.'
          : 'Le rendement traduit les pertes et les réactions secondaires.',
    });
  }

  return {
    ok: true,
    steps,
    limiting: {
      formula: limiting.species.formula,
      name: limiting.name,
      moles: limiting.moles,
      coefficient: limiting.coefficient,
      ratio: limiting.ratio,
    },
    excess,
    product: {
      formula: product.formula,
      name: productName,
      coefficient: product.coefficient,
      moles: productMoles,
      mass: productMass,
    },
    yieldPercent,
    actualMass,
  };
}

/** Masse molaire d'un décompte d'atomes (raccourci exposé pour l'interface). */
export function molarMassOfCounts(counts: ElementCounts): number {
  return molarMassFromCounts(counts);
}

/** Pourcentage massique d'un élément dans une espèce. */
export function massPercent(formula: string, symbol: string): CalcResult {
  const analysis = analyzeFormula(formula);
  if (!analysis.ok) {
    return { ok: false, value: 0, unit: '%', steps: [], error: analysis.error };
  }
  const count = analysis.counts[symbol] ?? 0;
  if (count === 0) {
    return { ok: false, value: 0, unit: '%', steps: [], error: `L’élément ${symbol} n’est pas présent dans ${formula}.` };
  }
  const elementMass = (analysis.molarMass / Object.values(analysis.counts).reduce((a, b) => a + b, 0)) * 0 + count * atomicMassSafe(symbol);
  const percent = (elementMass / analysis.molarMass) * 100;
  return {
    ok: true,
    value: percent,
    unit: '%',
    steps: [
      { label: 'Formule', formula: '% = (masse de l’élément / masse molaire) × 100' },
      {
        label: 'Substitution',
        formula: `% = (${count} × ${frNumber(atomicMassSafe(symbol), 3)} / ${frNumber(analysis.molarMass, 3)}) × 100`,
      },
      { label: 'Résultat', result: `${frNumber(percent, 2)} % de ${symbol} dans ${formula}` },
    ],
  };
}
