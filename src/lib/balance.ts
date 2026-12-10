/**
 * Moteur d'équilibrage des équations chimiques.
 *
 * Algorithme déterministe et vérifiable, sans aucune intelligence artificielle :
 *  1. On construit la matrice des atomes : une ligne par élément, une colonne par espèce
 *     (colonnes des réactifs affectées du signe −, colonnes des produits du signe +).
 *  2. Les coefficients stœchiométriques sont le noyau (espace nul) de cette matrice :
 *     A · x = 0 traduit exactement la conservation de chaque élément.
 *  3. Le noyau est calculé par élimination de Gauss-Jordan en arithmétique rationnelle
 *     exacte (fractions d'entiers) : aucune erreur d'arrondi.
 *  4. On normalise la solution en plus petits entiers positifs (PPCM des dénominateurs
 *     puis PGCD des numérateurs).
 *
 * Le résultat est donc mathématiquement vérifiable : pour chaque élément, le nombre
 * d'atomes est identique de part et d'autre de la flèche.
 */

import { elementName } from './elements';
import type { ElementCounts, ParsedEquation, Species } from './formula';
import { formatEquation, givenCoefficients, molarMassFromCounts } from './formula';

interface Frac {
  n: number;
  d: number;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y > 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0 ? 1 : x;
}

function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a / gcd(a, b)) * b);
}

function frac(n: number, d = 1): Frac {
  if (d === 0) throw new Error('Division par zéro');
  const sign = d < 0 ? -1 : 1;
  const g = gcd(n, d);
  return { n: (sign * n) / g, d: Math.abs(d) / g };
}

const ZERO: Frac = { n: 0, d: 1 };

function add(a: Frac, b: Frac): Frac {
  return frac(a.n * b.d + b.n * a.d, a.d * b.d);
}

function sub(a: Frac, b: Frac): Frac {
  return frac(a.n * b.d - b.n * a.d, a.d * b.d);
}

function mul(a: Frac, b: Frac): Frac {
  return frac(a.n * b.n, a.d * b.d);
}

function div(a: Frac, b: Frac): Frac {
  if (b.n === 0) throw new Error('Division par zéro');
  return frac(a.n * b.d, a.d * b.n);
}

function isZero(a: Frac): boolean {
  return a.n === 0;
}

/** Élimination de Gauss-Jordan ; renvoie la matrice réduite et les colonnes pivots. */
function reducedRowEchelon(matrix: Frac[][]): { rows: Frac[][]; pivots: number[] } {
  const rows = matrix.map((r) => r.slice());
  const rowCount = rows.length;
  const colCount = rowCount > 0 ? rows[0].length : 0;
  const pivots: number[] = [];
  let pivotRow = 0;

  for (let col = 0; col < colCount && pivotRow < rowCount; col += 1) {
    let selected = -1;
    for (let r = pivotRow; r < rowCount; r += 1) {
      if (!isZero(rows[r][col])) {
        selected = r;
        break;
      }
    }
    if (selected === -1) continue;
    [rows[pivotRow], rows[selected]] = [rows[selected], rows[pivotRow]];

    const pivot = rows[pivotRow][col];
    for (let c = 0; c < colCount; c += 1) {
      rows[pivotRow][c] = div(rows[pivotRow][c], pivot);
    }
    for (let r = 0; r < rowCount; r += 1) {
      if (r === pivotRow || isZero(rows[r][col])) continue;
      const factor = rows[r][col];
      for (let c = 0; c < colCount; c += 1) {
        rows[r][c] = sub(rows[r][c], mul(factor, rows[pivotRow][c]));
      }
    }
    pivots.push(col);
    pivotRow += 1;
  }
  return { rows, pivots };
}

/** Base du noyau d'une matrice (vecteurs en fractions). */
function nullSpaceBasis(matrix: Frac[][], colCount: number): Frac[][] {
  const { rows, pivots } = reducedRowEchelon(matrix);
  const freeCols: number[] = [];
  for (let c = 0; c < colCount; c += 1) {
    if (!pivots.includes(c)) freeCols.push(c);
  }
  const basis: Frac[][] = [];
  for (const free of freeCols) {
    const vector: Frac[] = Array.from({ length: colCount }, () => ({ ...ZERO }));
    vector[free] = frac(1);
    pivots.forEach((pivotCol, rowIndex) => {
      vector[pivotCol] = sub(ZERO, rows[rowIndex][free]);
    });
    basis.push(vector);
  }
  return basis;
}

/** Convertit un vecteur de fractions en plus petits entiers, en conservant l'orientation. */
function toIntegers(vector: Frac[]): number[] | null {
  let denominator = 1;
  for (const value of vector) {
    if (isZero(value)) continue;
    denominator = lcm(denominator, value.d);
    if (denominator > 1e9) return null;
  }
  const integers = vector.map((value) => Math.round((value.n * denominator) / value.d));
  let divisor = 0;
  for (const value of integers) {
    divisor = gcd(divisor, value);
  }
  if (divisor === 0) return null;
  return integers.map((value) => value / divisor);
}

function isUniformSign(vector: number[]): boolean {
  const positives = vector.filter((v) => v > 0).length;
  const negatives = vector.filter((v) => v < 0).length;
  const zeros = vector.filter((v) => v === 0).length;
  if (zeros > 0) return false;
  return positives === vector.length || negatives === vector.length;
}

function flip(vector: number[]): number[] {
  return vector.every((v) => v <= 0) ? vector.map((v) => -v) : vector.slice();
}

function vectorKey(vector: number[]): string {
  return vector.join(',');
}

function sum(vector: number[]): number {
  return vector.reduce((a, b) => a + b, 0);
}

function maxOf(vector: number[]): number {
  return vector.reduce((a, b) => Math.max(a, b), 0);
}

export interface AtomBalanceRow {
  symbol: string;
  name: string;
  left: number;
  right: number;
  balanced: boolean;
}

export interface BalanceStep {
  title: string;
  text?: string;
  list?: string[];
  equations?: string[];
  table?: { head: string[]; rows: (string | number)[][] };
}

export interface BalancedSpecies {
  formula: string;
  coefficient: number;
  counts: ElementCounts;
  molarMass: number;
  atoms: number;
}

export interface BalanceResult {
  ok: boolean;
  message: string;
  reversible: boolean;
  reactants: BalancedSpecies[];
  products: BalancedSpecies[];
  coefficients: number[];
  equation: string;
  inputEquation: string;
  atomRows: AtomBalanceRow[];
  steps: BalanceStep[];
  wasAlreadyBalanced: boolean;
  multipleSolutions: boolean;
  alternatives: string[];
  error?: string;
}

const VARIABLE_NAMES = 'abcdefghijklmnopqrstuvwxyz'.split('');

function variable(index: number): string {
  const base = VARIABLE_NAMES[index % VARIABLE_NAMES.length];
  const suffix = index >= VARIABLE_NAMES.length ? String(Math.floor(index / VARIABLE_NAMES.length) + 1) : '';
  return `${base}${suffix}`;
}

function buildAtomRows(
  elements: string[],
  species: Species[],
  coefficients: number[],
): AtomBalanceRow[] {
  return elements.map((symbol) => {
    let left = 0;
    let right = 0;
    species.forEach((sp, i) => {
      const count = sp.counts[symbol] ?? 0;
      const coef = coefficients[i] ?? 0;
      if (i < species.length) {
        // les réactifs occupent les premières positions
        if (i < currentReactantCount) left += count * coef;
        else right += count * coef;
      }
    });
    return { symbol, name: elementName(symbol), left, right, balanced: left === right };
  });
}

// Variable de module utilisée uniquement pour répartir réactifs/produits dans buildAtomRows.
let currentReactantCount = 0;

/** Équilibre une équation déjà analysée. */
export function balanceParsedEquation(equation: ParsedEquation): BalanceResult {
  const inputEquation = formatEquation(
    equation.reactants.map((s) => s.formula),
    equation.products.map((s) => s.formula),
  );
  const emptyResult: BalanceResult = {
    ok: false,
    message: '',
    reversible: equation.reversible,
    reactants: [],
    products: [],
    coefficients: [],
    equation: '',
    inputEquation,
    atomRows: [],
    steps: [],
    wasAlreadyBalanced: false,
    multipleSolutions: false,
    alternatives: [],
  };

  if (!equation.ok) {
    return { ...emptyResult, error: equation.error ?? 'Équation invalide.' };
  }
  if (equation.reactants.length === 0 || equation.products.length === 0) {
    return { ...emptyResult, error: 'Il faut au moins un réactif et un produit.' };
  }

  const allSpecies: Species[] = [...equation.reactants, ...equation.products];
  const reactantCount = equation.reactants.length;
  const speciesCount = allSpecies.length;

  const elements: string[] = [];
  for (const sp of allSpecies) {
    for (const sym of Object.keys(sp.counts)) {
      if (!elements.includes(sym)) elements.push(sym);
    }
  }
  elements.sort((a, b) => a.localeCompare(b));

  // Matrice : réactifs négatifs, produits positifs.
  const matrix: Frac[][] = elements.map((symbol) =>
    allSpecies.map((sp, index) => {
      const count = sp.counts[symbol] ?? 0;
      const sign = index < reactantCount ? -1 : 1;
      return frac(count * sign);
    }),
  );

  const basis = nullSpaceBasis(matrix, speciesCount);

  const atomRowsOf = (coefficients: number[]): AtomBalanceRow[] =>
    elements.map((symbol) => {
      let left = 0;
      let right = 0;
      allSpecies.forEach((sp, index) => {
        const count = sp.counts[symbol] ?? 0;
        if (index < reactantCount) left += count * (coefficients[index] ?? 0);
        else right += count * (coefficients[index] ?? 0);
      });
      return { symbol, name: elementName(symbol), left, right, balanced: left === right };
    });

  if (basis.length === 0) {
    return {
      ...emptyResult,
      error:
        "Cette équation ne peut pas être équilibrée : la conservation de la matière est impossible. Vérifiez qu'un même élément apparaît bien des deux côtés de la flèche et que les formules sont correctes.",
      steps: [
        {
          title: 'Pourquoi aucune solution ?',
          text: 'Le système « nombre d’atomes à gauche = nombre d’atomes à droite » n’a que la solution triviale (tous les coefficients nuls). Cela signifie qu’au moins un élément présent dans un réactif est totalement absent des produits (ou inversement).',
        },
      ],
    };
  }

  // Recherche de la (des) solution(s) à coefficients strictement positifs.
  const candidates = new Map<string, number[]>();
  const tryVector = (vector: Frac[]) => {
    const integers = toIntegers(vector);
    if (!integers) return;
    if (!isUniformSign(integers)) return;
    const positive = flip(integers);
    candidates.set(vectorKey(positive), positive);
  };

  for (const vector of basis) tryVector(vector);

  if (basis.length > 1) {
    const range = basis.length > 2 ? 2 : 3;
    const combos = (index: number, acc: Frac[]) => {
      if (index === basis.length) {
        tryVector(acc);
        return;
      }
      for (let t = -range; t <= range; t += 1) {
        const next = acc.map((value, i) => add(value, mul(basis[index][i], frac(t))));
        combos(index + 1, next);
      }
    };
    combos(0, Array.from({ length: speciesCount }, () => ({ ...ZERO })));
  }

  if (candidates.size === 0) {
    return {
      ...emptyResult,
      error:
        "Aucun coefficient strictement positif ne permet d'équilibrer cette équation. Vérifiez les formules : un élément ne doit pas apparaître uniquement d'un côté, et chaque espèce doit réellement participer à la réaction.",
      steps: [
        {
          title: 'Analyse du système',
          text: `Le système comporte ${elements.length} équation(s) (une par élément) et ${speciesCount} inconnue(s) (une par espèce). Le noyau de la matrice existe, mais aucune solution ne donne des coefficients tous strictement positifs : au moins une espèce devrait avoir un coefficient nul ou négatif.`,
        },
      ],
    };
  }

  const sorted = [...candidates.values()].sort((a, b) => sum(a) - sum(b) || maxOf(a) - maxOf(b) || vectorKey(a).localeCompare(vectorKey(b)));
  const coefficients = sorted[0];

  // Vérification finale de la conservation de la matière.
  const atomRows = atomRowsOf(coefficients);
  const allBalanced = atomRows.every((row) => row.balanced);

  const given = givenCoefficients(equation);
  const wasAlreadyBalanced =
    given.length === coefficients.length && given.every((value, index) => value === coefficients[index]);

  const balancedReactants: BalancedSpecies[] = equation.reactants.map((sp, i) => ({
    formula: sp.formula,
    coefficient: coefficients[i],
    counts: sp.counts,
    molarMass: sp.molarMass,
    atoms: Object.values(sp.counts).reduce((a, b) => a + b, 0),
  }));
  const balancedProducts: BalancedSpecies[] = equation.products.map((sp, i) => ({
    formula: sp.formula,
    coefficient: coefficients[i + reactantCount],
    counts: sp.counts,
    molarMass: sp.molarMass,
    atoms: Object.values(sp.counts).reduce((a, b) => a + b, 0),
  }));

  const equationText = formatEquation(
    equation.reactants.map((s) => s.formula),
    equation.products.map((s) => s.formula),
    coefficients,
  );

  const steps = buildSteps({
    elements,
    allSpecies,
    reactantCount,
    coefficients,
    basisDimension: basis.length,
    atomRows,
    equationText,
    inputEquation,
    wasAlreadyBalanced,
    equation,
  });

  const alternatives = sorted
    .slice(1, 4)
    .map((vec) =>
      formatEquation(
        equation.reactants.map((s) => s.formula),
        equation.products.map((s) => s.formula),
        vec,
      ),
    );

  return {
    ok: allBalanced,
    message: allBalanced
      ? 'La matière est conservée : le nombre d’atomes de chaque élément est identique de part et d’autre de la flèche.'
      : "Attention : la vérification atome par atome a échoué, l'équation n'est pas équilibrée.",
    reversible: equation.reversible,
    reactants: balancedReactants,
    products: balancedProducts,
    coefficients,
    equation: equationText,
    inputEquation,
    atomRows,
    steps,
    wasAlreadyBalanced,
    multipleSolutions: sorted.length > 1,
    alternatives,
  };
}

interface StepContext {
  elements: string[];
  allSpecies: Species[];
  reactantCount: number;
  coefficients: number[];
  basisDimension: number;
  atomRows: AtomBalanceRow[];
  equationText: string;
  inputEquation: string;
  wasAlreadyBalanced: boolean;
  equation: ParsedEquation;
}

function sideExpression(
  species: Species[],
  coefficients: number[],
  offset: number,
  symbol: string,
): string {
  const terms: string[] = [];
  species.forEach((sp, index) => {
    const count = sp.counts[symbol] ?? 0;
    if (count === 0) return;
    const coef = coefficients[offset + index] ?? 1;
    const factor = count * coef;
    terms.push(factor === 1 ? variable(offset + index) : `${factor}${variable(offset + index)}`);
  });
  return terms.length > 0 ? terms.join(' + ') : '0';
}

function buildSteps(ctx: StepContext): BalanceStep[] {
  const {
    elements,
    equation,
    coefficients,
    reactantCount,
    atomRows,
    equationText,
    inputEquation,
    basisDimension,
    wasAlreadyBalanced,
  } = ctx;

  const steps: BalanceStep[] = [];

  steps.push({
    title: '1. Recenser les éléments présents',
    text: `On relève ${elements.length} élément(s) différent(s) dans la réaction : ${elements
      .map((sym) => `${sym} (${elementName(sym)})`)
      .join(', ')}. Chaque élément doit être conservé séparément : c'est ce qui fournit une équation par élément.`,
    list: elements.map(
      (sym) =>
        `${sym} — ${elementName(sym)} : présent dans ${equation.reactants
          .filter((s) => s.counts[sym])
          .map((s) => s.formula)
          .join(', ') || '—'} → ${equation.products
          .filter((s) => s.counts[sym])
          .map((s) => s.formula)
          .join(', ') || '—'}`,
    ),
  });

  steps.push({
    title: '2. Attribuer un coefficient inconnu à chaque espèce',
    text: "On place devant chaque formule un coefficient stœchiométrique inconnu (jamais dans la formule : les indices d'une molécule ne changent pas, seuls les coefficients placés devant changent).",
    equations: [
      `${equation.reactants
        .map((s, i) => `${variable(i)}·${s.formula}`)
        .join(' + ')} → ${equation.products
        .map((s, i) => `${variable(reactantCount + i)}·${s.formula}`)
        .join(' + ')}`,
    ],
  });

  const systemLines = elements.map((symbol) => {
    const left = sideExpression(equation.reactants, coefficients, 0, symbol);
    const right = sideExpression(equation.products, coefficients, reactantCount, symbol);
    return `${symbol} : ${left} = ${right}`;
  });
  steps.push({
    title: "3. Écrire une équation de conservation par élément",
    text: 'Pour chaque élément, le nombre d’atomes à gauche égale le nombre d’atomes à droite. On obtient un système linéaire homogène.',
    equations: systemLines,
  });

  steps.push({
    title: '4. Résoudre le système (algèbre linéaire exacte)',
    text: `Le système se traduit par une matrice de ${elements.length} ligne(s) et ${reactantCount + equation.products.length} colonne(s). On calcule son noyau par élimination de Gauss-Jordan en fractions exactes : ${
      basisDimension === 1
        ? "la solution est unique à un facteur multiplicatif près, il n'y a donc qu'une seule façon d'équilibrer cette réaction."
        : `la dimension du noyau est ${basisDimension} : plusieurs équilibrages sont mathématiquement possibles, l'application retient celui dont la somme des coefficients est la plus petite.`
    }`,
    list: [
      'Les réactifs sont comptés négativement, les produits positivement : A·x = 0.',
      'Chaque vecteur du noyau donne une combinaison de coefficients qui conserve tous les éléments.',
      "On multiplie par le PPCM des dénominateurs, puis on divise par le PGCD des numérateurs pour obtenir les plus petits entiers.",
    ],
  });

  const coefficientList = coefficients
    .map((value, index) => `${variable(index)} = ${value}`)
    .join('   ;   ');
  steps.push({
    title: '5. Coefficients les plus petits entiers',
    text: wasAlreadyBalanced
      ? "L'équation saisie était déjà équilibrée : les coefficients calculés sont identiques à ceux de votre saisie."
      : 'Solution retenue, réduite aux plus petits coefficients entiers possibles (PGCD = 1).',
    equations: [coefficientList, equationText],
  });

  steps.push({
    title: '6. Vérifier la conservation de la matière',
    text: 'On recompte les atomes avec les coefficients retenus. Les deux colonnes doivent être identiques.',
    table: {
      head: ['Élément', 'Réactifs', 'Produits', 'Conservé ?'],
      rows: atomRows.map((row) => [
        `${row.name} (${row.symbol})`,
        row.left,
        row.right,
        row.balanced ? 'Oui' : 'Non',
      ]),
    },
  });

  steps.push({
    title: 'Conclusion',
    text: `Équation de départ : ${inputEquation}. Équation équilibrée : ${equationText}. Le nombre total d'atomes est conservé : aucune matière n'est créée ni perdue, seules les liaisons se réorganisent.`,
  });

  return steps;
}

/** Point d'entrée principal : analyse puis équilibrage d'une équation écrite par l'utilisateur. */
export function balanceEquation(input: ParsedEquation): BalanceResult {
  return balanceParsedEquation(input);
}

/** Vérifie si des coefficients donnés équilibrent réellement l'équation. */
export function checkBalance(equation: ParsedEquation, coefficients: number[]): AtomBalanceRow[] {
  const allSpecies = [...equation.reactants, ...equation.products];
  const reactantCount = equation.reactants.length;
  const elements = new Set<string>();
  for (const sp of allSpecies) Object.keys(sp.counts).forEach((sym) => elements.add(sym));
  return [...elements].sort().map((symbol) => {
    let left = 0;
    let right = 0;
    allSpecies.forEach((sp, index) => {
      const count = sp.counts[symbol] ?? 0;
      if (index < reactantCount) left += count * (coefficients[index] ?? 0);
      else right += count * (coefficients[index] ?? 0);
    });
    return { symbol, name: elementName(symbol), left, right, balanced: left === right };
  });
}

/** Masse molaire d'une espèce équilibrée (utile pour la stœchiométrie). */
export function speciesMolarMass(counts: ElementCounts): number {
  return molarMassFromCounts(counts);
}

// `buildAtomRows` n'est conservé que pour la compatibilité interne des anciennes versions.
void buildAtomRows;
