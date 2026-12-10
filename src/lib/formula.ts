/**
 * Analyseur de formules et d'équations chimiques.
 *
 * Fonctionnalités :
 *  - formules simples (H2O), composés (Ca(OH)2), sels hydratés (CuSO4·5H2O),
 *    parenthèses et crochets imbriqués, notation ionique (Fe^2+), indices Unicode (H₂O) ;
 *  - validation stricte contre la base des 118 éléments ;
 *  - calcul de la masse molaire et de la composition centésimale ;
 *  - découpage d'une équation en réactifs / produits.
 *
 * Toutes les fonctions sont pures et déterministes : aucun appel réseau, aucun modèle
 * de langage n'intervient dans les calculs.
 */

import { atomicMass, getElement, isElementSymbol } from './elements';

export type ElementCounts = Record<string, number>;

export interface FormulaAnalysis {
  ok: boolean;
  input: string;
  formula: string;
  counts: ElementCounts;
  elements: string[];
  atomCount: number;
  molarMass: number;
  error?: string;
}

export interface CompositionRow {
  symbol: string;
  name: string;
  count: number;
  mass: number;
  percent: number;
}

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
  '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
};

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '⁺': '+', '⁻': '-',
};

/** Normalise la saisie : indices/s exposants Unicode, espaces, annotations d'état. */
export function normalizeFormula(input: string): string {
  let out = input.trim();
  out = out.replace(/[₀-₉]/g, (c) => SUBSCRIPT_MAP[c] ?? c);
  out = out.replace(/[⁰-⁹⁺⁻]/g, (c) => SUPERSCRIPT_MAP[c] ?? c);
  out = out.replace(/\s+/g, '');
  // États physiques : (s), (l), (g), (aq)
  out = out.replace(/\((s|l|g|aq)\)$/i, '');
  // Charges ioniques : Fe^2+, SO4^2-, Cl-
  out = out.replace(/\^?\d*[+-]$/, (m) => (m.includes('^') ? '' : m === '+' || m === '-' ? '' : m));
  return out;
}

/** Supprime une éventuelle charge en fin de formule, en conservant la formule neutre. */
function stripCharge(formula: string): string {
  return formula.replace(/\^\d*[+-]$/, '').replace(/[+-]$/, '');
}

interface GroupResult {
  ok: boolean;
  counts: ElementCounts;
  index: number;
  error?: string;
}

function parseGroup(src: string, start: number, stopAt?: string): GroupResult {
  const counts: ElementCounts = {};
  let i = start;
  while (i < src.length) {
    const ch = src[i];
    if (stopAt && ch === stopAt) {
      return { ok: true, counts, index: i + 1 };
    }
    if (ch === ')' || ch === ']') {
      return { ok: false, counts: {}, index: i, error: `Parenthèse fermante « ${ch} » sans ouverture.` };
    }
    if (ch === '(' || ch === '[') {
      const close = ch === '(' ? ')' : ']';
      const inner = parseGroup(src, i + 1, close);
      if (!inner.ok) return inner;
      let j = inner.index;
      let mult = 1;
      const digits = readNumber(src, j);
      if (digits.value !== null) {
        mult = digits.value;
        j = digits.index;
      }
      for (const [sym, n] of Object.entries(inner.counts)) {
        counts[sym] = (counts[sym] ?? 0) + n * mult;
      }
      i = j;
      continue;
    }
    if (/[A-Z]/.test(ch)) {
      let symbol = ch;
      let j = i + 1;
      while (j < src.length && /[a-z]/.test(src[j])) {
        symbol += src[j];
        j += 1;
      }
      if (!isElementSymbol(symbol)) {
        // Tentative : symbole à une lettre suivi d'une lettre minuscule parasite
        if (symbol.length > 2 || !isElementSymbol(symbol.slice(0, 2))) {
          return {
            ok: false,
            counts: {},
            index: i,
            error: `Symbole chimique inconnu : « ${symbol} ». Utilisez une majuscule suivie éventuellement d'une minuscule (ex. Fe, Cl, Ca).`,
          };
        }
      }
      const digits = readNumber(src, j);
      const n = digits.value ?? 1;
      counts[symbol] = (counts[symbol] ?? 0) + n;
      i = digits.index;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      return {
        ok: false,
        counts: {},
        index: i,
        error: `Chiffre inattendu à la position ${i + 1} de « ${src} » : un indice doit suivre un élément ou une parenthèse.`,
      };
    }
    if (ch === '·' || ch === '.' || ch === '*') {
      return { ok: false, counts: {}, index: i, error: 'Séparateur inattendu dans la formule.' };
    }
    return {
      ok: false,
      counts: {},
      index: i,
      error: `Caractère non reconnu « ${ch} » dans la formule « ${src} ».`,
    };
  }
  if (stopAt) {
    return { ok: false, counts: {}, index: i, error: `Parenthèse « ${stopAt} » manquante.` };
  }
  return { ok: true, counts, index: i };
}

function readNumber(src: string, start: number): { value: number | null; index: number } {
  let j = start;
  let digits = '';
  while (j < src.length && /[0-9]/.test(src[j])) {
    digits += src[j];
    j += 1;
  }
  if (!digits) return { value: null, index: start };
  const value = Number(digits);
  return { value, index: j };
}

function mergeCounts(target: ElementCounts, source: ElementCounts, factor = 1): void {
  for (const [sym, n] of Object.entries(source)) {
    target[sym] = (target[sym] ?? 0) + n * factor;
  }
}

/** Analyse complète d'une formule : atomes, masse molaire, composition. */
export function analyzeFormula(input: string): FormulaAnalysis {
  const normalized = stripCharge(normalizeFormula(input));
  const empty: FormulaAnalysis = {
    ok: false,
    input,
    formula: normalized,
    counts: {},
    elements: [],
    atomCount: 0,
    molarMass: 0,
  };
  if (!normalized) {
    return { ...empty, error: 'La formule est vide.' };
  }

  const segments = normalized.split(/[·.*]/).filter((s) => s.length > 0);
  if (segments.length === 0) {
    return { ...empty, error: 'La formule est vide.' };
  }

  const counts: ElementCounts = {};
  for (const segment of segments) {
    const lead = /^(\d+)(.+)$/.exec(segment);
    const factor = lead ? Number(lead[1]) : 1;
    const body = lead ? lead[2] : segment;
    const parsed = parseGroup(body, 0);
    if (!parsed.ok) {
      return { ...empty, error: parsed.error };
    }
    if (Object.keys(parsed.counts).length === 0) {
      return { ...empty, error: `La formule « ${body} » ne contient aucun élément.` };
    }
    mergeCounts(counts, parsed.counts, factor);
  }

  const elements = Object.keys(counts);
  let molarMass = 0;
  let atomCount = 0;
  for (const sym of elements) {
    const m = atomicMass(sym);
    if (m === undefined) {
      return { ...empty, error: `Élément inconnu : ${sym}.` };
    }
    molarMass += m * counts[sym];
    atomCount += counts[sym];
  }

  return {
    ok: true,
    input,
    formula: normalized,
    counts,
    elements,
    atomCount,
    molarMass,
  };
}

/** Masse molaire (g/mol) d'une formule. Renvoie `null` si la formule est invalide. */
export function molarMassOf(formula: string): number | null {
  const analysis = analyzeFormula(formula);
  return analysis.ok ? analysis.molarMass : null;
}

/** Masse molaire (g/mol) à partir d'un décompte d'atomes. */
export function molarMassFromCounts(counts: ElementCounts): number {
  let total = 0;
  for (const [sym, n] of Object.entries(counts)) {
    total += (atomicMass(sym) ?? 0) * n;
  }
  return total;
}

export function atomCountOf(counts: ElementCounts): number {
  return Object.values(counts).reduce((a, b) => a + b, 0);
}

export function compositionOf(counts: ElementCounts): CompositionRow[] {
  const molarMass = molarMassFromCounts(counts);
  return Object.entries(counts).map(([symbol, count]) => {
    const mass = (atomicMass(symbol) ?? 0) * count;
    return {
      symbol,
      name: getElement(symbol)?.name ?? symbol,
      count,
      mass,
      percent: molarMass > 0 ? (mass / molarMass) * 100 : 0,
    };
  });
}

/** Écrit une formule avec des indices HTML (indices en <sub>). */
export function formulaToHtml(formula: string): string {
  return formula.replace(/(\d+)/g, '<sub>$1</sub>');
}

/** Écrit une formule en indices Unicode (₂) pour les contextes non HTML. */
export function formulaToUnicode(formula: string): string {
  const sub = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  return formula.replace(/(\d+)/g, (m) =>
    m
      .split('')
      .map((d) => sub[Number(d)])
      .join(''),
  );
}

export interface Species {
  raw: string;
  formula: string;
  coefficient: number;
  counts: ElementCounts;
  molarMass: number;
  ok: boolean;
  error?: string;
}

export interface ParsedEquation {
  ok: boolean;
  input: string;
  reactants: Species[];
  products: Species[];
  reversible: boolean;
  error?: string;
}

const ARROW_REGEX = /\s*(?:<=>|<->|⇌|↔|⟶|→|->|=>|=)\s*/;

/** Découpe une équation en réactifs et produits. */
export function parseEquation(input: string): ParsedEquation {
  const trimmed = input.trim();
  const base: ParsedEquation = { ok: false, input, reactants: [], products: [], reversible: false };
  if (!trimmed) {
    return { ...base, error: 'Saisissez une équation chimique, par exemple : H2 + O2 → H2O' };
  }

  const arrowMatch = ARROW_REGEX.exec(trimmed);
  if (!arrowMatch) {
    return {
      ...base,
      error:
        'Il manque la flèche de réaction. Écrivez par exemple « H2 + O2 → H2O » (vous pouvez aussi utiliser -> ou =).',
    };
  }
  const reversible = /<=>|⇌|↔|<->/.test(arrowMatch[0]);
  const left = trimmed.slice(0, arrowMatch.index);
  const right = trimmed.slice(arrowMatch.index + arrowMatch[0].length);

  const leftParts = splitSpecies(left);
  const rightParts = splitSpecies(right);
  if (leftParts.length === 0) return { ...base, reversible, error: 'Aucun réactif détecté à gauche de la flèche.' };
  if (rightParts.length === 0) return { ...base, reversible, error: 'Aucun produit détecté à droite de la flèche.' };

  const build = (part: string): Species => {
    const match = /^(\d+)\s*(.+)$/.exec(part);
    const coefficient = match ? Number(match[1]) : 1;
    const rawFormula = match ? match[2] : part;
    const analysis = analyzeFormula(rawFormula);
    return {
      raw: part,
      formula: analysis.formula || rawFormula,
      coefficient,
      counts: analysis.counts,
      molarMass: analysis.molarMass,
      ok: analysis.ok,
      error: analysis.error,
    };
  };

  const reactants = leftParts.map(build);
  const products = rightParts.map(build);
  const invalid = [...reactants, ...products].find((s) => !s.ok);
  if (invalid) {
    return { ...base, reversible, reactants, products, error: invalid.error };
  }
  return { ok: true, input: trimmed, reactants, products, reversible };
}

/** Sépare les espèces sur le « + » en ignorant les charges ioniques (Fe^2+). */
function splitSpecies(side: string): string[] {
  const parts: string[] = [];
  let current = '';
  for (let i = 0; i < side.length; i += 1) {
    const ch = side[i];
    if (ch === '+') {
      const before = current.trimEnd();
      if (/\^\d*$/.test(before)) {
        current += ch;
        continue;
      }
      parts.push(current);
      current = '';
      continue;
    }
    current += ch;
  }
  parts.push(current);
  return parts.map((p) => p.trim()).filter((p) => p.length > 0);
}

/** Formate une équation lisible (coefficients omis lorsqu'ils valent 1). */
export function formatEquation(reactants: string[], products: string[], coefficients?: number[]): string {
  const render = (formula: string, coefficient: number) =>
    coefficient === 1 ? formula : `${coefficient} ${formula}`;
  const left = reactants.map((f, i) => render(f, coefficients?.[i] ?? 1)).join(' + ');
  const right = products
    .map((f, i) => render(f, coefficients?.[reactants.length + i] ?? 1))
    .join(' + ');
  return `${left} → ${right}`;
}

/** Indices stœchiométriques lus dans la saisie (1 par défaut). */
export function givenCoefficients(equation: ParsedEquation): number[] {
  return [...equation.reactants.map((s) => s.coefficient), ...equation.products.map((s) => s.coefficient)];
}
