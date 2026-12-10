/**
 * Banque d'exercices et générateur d'évaluations.
 *
 * Toutes les corrections sont calculées par les moteurs déterministes
 * (`balanceEquation`, `analyzeFormula`, `molarMassOf`) : aucun corrigé n'est inventé.
 */

import { ELEMENTS } from './elements';
import { analyzeFormula, molarMassOf, parseEquation, formatEquation } from './formula';
import { balanceEquation } from './balance';
import { describeSpecies } from './nomenclature';
import { frNumber } from './stoichiometry';
import { analyzeSpec } from './organic';
import type { SubstituentKey } from './organic';

export type ExerciseKind =
  | 'qcm'
  | 'equilibrage'
  | 'element'
  | 'masse-molaire'
  | 'stoechiometrie'
  | 'molecule'
  | 'nomenclature'
  | 'chaines'
  | 'groupes'
  | 'isomerie';

export type Difficulty = 1 | 2 | 3 | 4;

export interface Exercise {
  id: string;
  kind: ExerciseKind;
  kindLabel: string;
  difficulty: Difficulty;
  prompt: string;
  instructions: string;
  input: 'choix' | 'texte' | 'nombre';
  choices?: string[];
  correctIndex?: number;
  answer?: string;
  tolerance?: number;
  explanation: string[];
  display?: string;
}

export interface CheckOutcome {
  correct: boolean;
  feedback: string;
}

export const KIND_LABELS: Record<ExerciseKind, string> = {
  qcm: 'Question de cours',
  equilibrage: 'Équilibrage',
  element: 'Éléments chimiques',
  'masse-molaire': 'Masse molaire',
  stoechiometrie: 'Stœchiométrie',
  molecule: 'Molécules',
  nomenclature: 'Nomenclature IUPAC',
  chaines: 'Chaînes carbonées',
  groupes: 'Groupes fonctionnels',
  isomerie: 'Isomérie',
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  1: 'Découverte',
  2: 'Entraînement',
  3: 'Maîtrise',
  4: 'Expert',
};

/** Générateur pseudo-aléatoire déterministe (mulberry32). */
function makeRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rand: () => number, list: T[]): T {
  return list[Math.floor(rand() * list.length)];
}

function shuffle<T>(rand: () => number, list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ------------------------------------------------------------------ */
/* 1. Questions de cours (QCM)                                        */
/* ------------------------------------------------------------------ */

interface QcmSeed {
  q: string;
  choices: string[];
  correct: number;
  explanation: string[];
  difficulty: Difficulty;
}

const QCM_BANK: QcmSeed[] = [
  {
    q: "Que représente le nombre d'Avogadro ?",
    choices: [
      'Le nombre d’entités (atomes, molécules, ions) dans une mole',
      'Le nombre de protons d’un atome de carbone',
      'La masse d’une mole d’hydrogène',
      'Le volume occupé par une mole de gaz',
    ],
    correct: 0,
    explanation: [
      'N_A = 6,022 140 76 × 10²³ mol⁻¹ (valeur exacte depuis la redéfinition du SI en 2019).',
      'Une mole contient toujours ce nombre d’entités, quelle que soit la substance.',
    ],
    difficulty: 1,
  },
  {
    q: 'La masse molaire de l’eau H₂O est environ :',
    choices: ['18 g/mol', '10 g/mol', '36 g/mol', '20 g/mol'],
    correct: 0,
    explanation: [
      'M(H₂O) = 2 × M(H) + M(O) = 2 × 1,008 + 16,00 = 18,016 g/mol.',
      'On arrondit couramment à 18 g/mol.',
    ],
    difficulty: 1,
  },
  {
    q: 'Dans une réaction chimique, que signifie « équilibrer » une équation ?',
    choices: [
      'Ajuster les coefficients pour conserver chaque élément en quantité égale de part et d’autre',
      'Écrire les formules dans l’ordre alphabétique',
      'Ajouter de l’énergie du côté des produits',
      'Mettre les mêmes indices partout',
    ],
    correct: 0,
    explanation: [
      'La matière est conservée : le nombre d’atomes de chaque élément doit être identique dans les réactifs et les produits.',
      'On modifie uniquement les coefficients stœchiométriques, jamais les indices des formules (H₂O ne devient pas H₂O₂).',
    ],
    difficulty: 1,
  },
  {
    q: 'Un pH de 3 correspond à une solution :',
    choices: ['acide', 'basique', 'neutre', 'il est impossible de conclure'],
    correct: 0,
    explanation: [
      'pH < 7 : milieu acide ; pH = 7 : neutre (à 25 °C) ; pH > 7 : milieu basique.',
      'pH = 3 signifie [H₃O⁺] = 10⁻³ mol/L.',
    ],
    difficulty: 1,
  },
  {
    q: 'Quel est le nombre d’électrons de l’ion Na⁺ (Z = 11) ?',
    choices: ['10', '11', '12', '23'],
    correct: 0,
    explanation: [
      'L’atome neutre de sodium possède 11 électrons.',
      'L’ion Na⁺ a perdu un électron : 11 − 1 = 10 électrons.',
    ],
    difficulty: 1,
  },
  {
    q: 'Le réactif limitant est :',
    choices: [
      'celui qui est entièrement consommé en premier et qui impose la quantité de produit',
      'celui qui a la plus grande masse initiale',
      'celui qui a le plus grand coefficient stœchiométrique',
      'toujours le premier réactif écrit',
    ],
    correct: 0,
    explanation: [
      'On compare les quantités de matière divisées par leurs coefficients stœchiométriques.',
      'La plus petite valeur correspond au réactif limitant : c’est lui qui s’épuise en premier.',
    ],
    difficulty: 2,
  },
  {
    q: 'Le volume molaire d’un gaz dans les conditions normales (0 °C, 101,3 kPa) vaut :',
    choices: ['22,4 L/mol', '24,0 L/mol', '1 L/mol', '6,02 L/mol'],
    correct: 0,
    explanation: [
      'V_m = 22,414 L/mol à 0 °C et 101,325 kPa.',
      'À 25 °C et 100 kPa, V_m ≈ 24,0 L/mol : la valeur dépend des conditions.',
    ],
    difficulty: 2,
  },
  {
    q: 'Une liaison covalente est une liaison dans laquelle :',
    choices: [
      'des électrons sont mis en commun entre deux atomes',
      'un atome cède totalement un électron à un autre',
      'les noyaux fusionnent',
      'les atomes sont maintenus par des forces magnétiques',
    ],
    correct: 0,
    explanation: [
      'La liaison covalente résulte de la mise en commun d’un doublet d’électrons.',
      'Une liaison ionique correspond, elle, à un transfert d’électron(s).',
    ],
    difficulty: 2,
  },
  {
    q: 'La formule de l’ion sulfate est :',
    choices: ['SO₄²⁻', 'SO₃²⁻', 'S²⁻', 'HSO₄⁻'],
    correct: 0,
    explanation: [
      'SO₄²⁻ : ion sulfate (2 charges négatives).',
      'SO₃²⁻ est l’ion sulfite, HSO₄⁻ l’ion hydrogénosulfate.',
    ],
    difficulty: 2,
  },
  {
    q: 'Dans 2 mol de H₂O, combien y a-t-il de molécules d’eau ?',
    choices: [
      '1,204 × 10²⁴',
      '6,022 × 10²³',
      '2,0 × 10²³',
      '3,011 × 10²³',
    ],
    correct: 0,
    explanation: [
      'N = n × N_A = 2 × 6,022 × 10²³ = 1,204 × 10²⁴ molécules.',
      'Chaque mole contient 6,022 × 10²³ entités.',
    ],
    difficulty: 2,
  },
  {
    q: 'Le nombre d’oxydation du soufre dans H₂SO₄ est :',
    choices: ['+VI', '+II', '−II', '0'],
    correct: 0,
    explanation: [
      '2 × (+I) + n(S) + 4 × (−II) = 0, d’où n(S) = +6, soit +VI.',
      'Le soufre est au degré d’oxydation maximal dans l’acide sulfurique.',
    ],
    difficulty: 3,
  },
  {
    q: 'Une réaction d’oxydoréduction implique :',
    choices: [
      'un transfert d’électrons entre un réducteur et un oxydant',
      'un transfert de protons uniquement',
      'la formation obligatoire d’un précipité',
      'la disparition de tous les ions',
    ],
    correct: 0,
    explanation: [
      'Le réducteur cède des électrons (il s’oxyde), l’oxydant les capte (il est réduit).',
      'Les deux demi-équations doivent être équilibrées en électrons avant addition.',
    ],
    difficulty: 3,
  },
  {
    q: 'La configuration électronique du carbone (Z = 6) à l’état fondamental est :',
    choices: ['1s² 2s² 2p²', '1s² 2s⁴', '1s² 2s² 2p⁴', '1s² 2p⁴'],
    correct: 0,
    explanation: [
      'On remplit 1s (2 e⁻), puis 2s (2 e⁻), puis 2p (2 e⁻ sur les 6 places disponibles).',
      'Soit 2 + 2 + 2 = 6 électrons : 1s² 2s² 2p².',
    ],
    difficulty: 3,
  },
  {
    q: 'La masse d’une mole d’atomes de carbone 12 est exactement :',
    choices: ['12 g', '6 g', '24 g', '1,99 g'],
    correct: 0,
    explanation: [
      'Par définition historique du mole : 12 g de carbone 12 contiennent 6,022 140 76 × 10²³ atomes.',
      'La masse molaire du carbone naturel est 12,011 g/mol (mélange isotopique).',
    ],
    difficulty: 3,
  },
  {
    q: 'Pour diluer une solution, on ajoute :',
    choices: [
      'du solvant, sans ajouter de soluté : la quantité de matière reste constante',
      'du soluté pour compenser',
      'de l’eau et du sel',
      'de l’énergie thermique uniquement',
    ],
    correct: 0,
    explanation: [
      'Lors d’une dilution : C₁ × V₁ = C₂ × V₂, car n = C × V est conservé.',
      'La concentration diminue, la quantité de matière de soluté ne change pas.',
    ],
    difficulty: 2,
  },
];

/* ------------------------------------------------------------------ */
/* 2. Équations à équilibrer                                          */
/* ------------------------------------------------------------------ */

const BALANCING_SEEDS: { equation: string; difficulty: Difficulty }[] = [
  { equation: 'H2 + O2 -> H2O', difficulty: 1 },
  { equation: 'N2 + H2 -> NH3', difficulty: 1 },
  { equation: 'C + O2 -> CO2', difficulty: 1 },
  { equation: 'Fe + O2 -> Fe2O3', difficulty: 2 },
  { equation: 'Al + HCl -> AlCl3 + H2', difficulty: 2 },
  { equation: 'Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O', difficulty: 3 },
  { equation: 'C3H8 + O2 -> CO2 + H2O', difficulty: 3 },
  { equation: 'KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O', difficulty: 3 },
  { equation: 'Cu + AgNO3 -> Cu(NO3)2 + Ag', difficulty: 2 },
  { equation: 'NaHCO3 + H2SO4 -> Na2SO4 + CO2 + H2O', difficulty: 3 },
];

/* ------------------------------------------------------------------ */
/* 3. Masse molaire                                                   */
/* ------------------------------------------------------------------ */

const MOLAR_MASS_SEEDS: { formula: string; difficulty: Difficulty }[] = [
  { formula: 'H2O', difficulty: 1 },
  { formula: 'CO2', difficulty: 1 },
  { formula: 'NaCl', difficulty: 1 },
  { formula: 'O2', difficulty: 1 },
  { formula: 'H2SO4', difficulty: 2 },
  { formula: 'Ca(OH)2', difficulty: 2 },
  { formula: 'C6H12O6', difficulty: 2 },
  { formula: 'Al2(SO4)3', difficulty: 3 },
  { formula: 'KMnO4', difficulty: 3 },
  { formula: 'CuSO4', difficulty: 3 },
];

/* ------------------------------------------------------------------ */
/* 4. Molécules (reconnaissance)                                      */
/* ------------------------------------------------------------------ */

const MOLECULE_SEEDS: { formula: string; difficulty: Difficulty }[] = [
  { formula: 'CH4', difficulty: 1 },
  { formula: 'CO2', difficulty: 1 },
  { formula: 'NH3', difficulty: 1 },
  { formula: 'H2SO4', difficulty: 2 },
  { formula: 'C2H5OH', difficulty: 2 },
  { formula: 'NaOH', difficulty: 2 },
  { formula: 'CaCO3', difficulty: 3 },
  { formula: 'KMnO4', difficulty: 3 },
];

/* ------------------------------------------------------------------ */
/* Générateurs                                                        */
/* ------------------------------------------------------------------ */

function qcmExercise(rand: () => number, difficulty: Difficulty, index: number): Exercise {
  const pool = QCM_BANK.filter((item) => item.difficulty === difficulty);
  const seed = pick(rand, pool.length > 0 ? pool : QCM_BANK);
  const correctText = seed.choices[seed.correct];
  const choices = shuffle(rand, seed.choices);
  return {
    id: `qcm-${difficulty}-${index}`,
    kind: 'qcm',
    kindLabel: KIND_LABELS.qcm,
    difficulty,
    prompt: seed.q,
    instructions: 'Choisissez la seule réponse exacte.',
    input: 'choix',
    choices,
    correctIndex: choices.indexOf(correctText),
    answer: correctText,
    explanation: seed.explanation,
  };
}

function balancingExercise(rand: () => number, difficulty: Difficulty, index: number): Exercise {
  const pool = BALANCING_SEEDS.filter((item) => item.difficulty === difficulty);
  const seed = pick(rand, pool.length > 0 ? pool : BALANCING_SEEDS);
  const parsed = parseEquation(seed.equation);
  const balanced = balanceEquation(parsed);
  const expected = balanced.coefficients;
  return {
    id: `eq-${difficulty}-${index}`,
    kind: 'equilibrage',
    kindLabel: KIND_LABELS.equilibrage,
    difficulty,
    prompt: 'Équilibrez l’équation suivante.',
    instructions:
      'Saisissez uniquement les coefficients, dans l’ordre des espèces, séparés par des espaces ou des virgules (exemple : « 2 1 2 »).',
    input: 'texte',
    answer: expected.join(' '),
    display: balanced.inputEquation,
    explanation: [
      `Équation équilibrée : ${balanced.equation}`,
      ...balanced.steps.slice(0, 3).map((step) => step.title + (step.text ? ` — ${step.text}` : '')),
      'Vérification : ' +
        balanced.atomRows
          .map((row) => `${row.symbol} : ${row.left} = ${row.right}`)
          .join(' ; '),
    ],
  };
}

function elementExercise(rand: () => number, difficulty: Difficulty, index: number): Exercise {
  const pool =
    difficulty === 1
      ? ELEMENTS.slice(0, 20)
      : difficulty === 2
        ? ELEMENTS.slice(0, 60)
        : ELEMENTS.slice(0, 92);
  const target = pick(rand, pool);
  const mode = Math.floor(rand() * 3);
  const others = shuffle(rand, ELEMENTS.filter((el) => el.z !== target.z)).slice(0, 3);

  if (mode === 0) {
    const choices = shuffle(rand, [target.name, ...others.map((el) => el.name)]);
    return {
      id: `el-${difficulty}-${index}`,
      kind: 'element',
      kindLabel: KIND_LABELS.element,
      difficulty,
      prompt: `Quel est le nom français de l’élément de symbole ${target.symbol} ?`,
      instructions: 'Une seule proposition est correcte.',
      input: 'choix',
      choices,
      correctIndex: choices.indexOf(target.name),
      answer: target.name,
      explanation: [
        `${target.symbol} est le symbole de ${target.name} (Z = ${target.z}).`,
        `Famille : ${target.familyLabel}. Configuration électronique : ${target.electronConfigShort}.`,
      ],
    };
  }

  if (mode === 1) {
    const values = shuffle(rand, [target.z, ...others.map((el) => el.z)]).map(String);
    return {
      id: `el-${difficulty}-${index}`,
      kind: 'element',
      kindLabel: KIND_LABELS.element,
      difficulty,
      prompt: `Quel est le numéro atomique Z de ${target.name} (${target.symbol}) ?`,
      instructions: 'Le numéro atomique est le nombre de protons du noyau.',
      input: 'choix',
      choices: values,
      correctIndex: values.indexOf(String(target.z)),
      answer: String(target.z),
      explanation: [
        `${target.name} possède ${target.z} protons, donc Z = ${target.z}.`,
        `L’atome neutre compte aussi ${target.z} électrons.`,
      ],
    };
  }

  const shells = target.shellElectrons.join(' – ');
  return {
    id: `el-${difficulty}-${index}`,
    kind: 'element',
    kindLabel: KIND_LABELS.element,
    difficulty,
    prompt: `Combien d’électrons contient la couche externe de ${target.name} (${target.symbol}) ?`,
    instructions: 'On donne la répartition des électrons par couche : ' + shells,
    input: 'nombre',
    answer: String(target.shellElectrons[target.shellElectrons.length - 1]),
    tolerance: 0.001,
    explanation: [
      `Répartition électronique de ${target.name} : ${shells}.`,
      `La couche externe contient ${target.shellElectrons[target.shellElectrons.length - 1]} électron(s), ce qui explique sa valence.`,
    ],
  };
}

function molarMassExercise(rand: () => number, difficulty: Difficulty, index: number): Exercise {
  const pool = MOLAR_MASS_SEEDS.filter((item) => item.difficulty === difficulty);
  const seed = pick(rand, pool.length > 0 ? pool : MOLAR_MASS_SEEDS);
  const analysis = analyzeFormula(seed.formula);
  const details = analysis.elements.map((symbol) => {
    const count = analysis.counts[symbol];
    const atomic = ELEMENTS.find((el) => el.symbol === symbol)?.mass ?? 0;
    return `${count} × ${frNumber(atomic, 3)} (${symbol})`;
  });
  return {
    id: `mm-${difficulty}-${index}`,
    kind: 'masse-molaire',
    kindLabel: KIND_LABELS['masse-molaire'],
    difficulty,
    prompt: `Calculez la masse molaire de ${analysis.formula}.`,
    instructions: 'Donnez le résultat en g/mol (une tolérance de 1 % est acceptée).',
    input: 'nombre',
    answer: String(analysis.molarMass),
    tolerance: 0.01,
    display: analysis.formula,
    explanation: [
      `M(${analysis.formula}) = ${details.join(' + ')} = ${frNumber(analysis.molarMass, 3)} g/mol.`,
      `La molécule contient ${analysis.atomCount} atomes au total.`,
    ],
  };
}

function stoichiometryExercise(rand: () => number, difficulty: Difficulty, index: number): Exercise {
  if (difficulty === 1) {
    const formula = pick(rand, ['H2O', 'CO2', 'NaCl', 'CH4', 'C6H12O6']);
    const molar = molarMassOf(formula) ?? 0;
    const moles = Math.round((0.5 + rand() * 3) * 10) / 10;
    const mass = moles * molar;
    return {
      id: `st-1-${index}`,
      kind: 'stoechiometrie',
      kindLabel: KIND_LABELS.stoechiometrie,
      difficulty,
      prompt: `Quelle est la masse de ${frNumber(moles, 2)} mol de ${formula} ?`,
      instructions: 'Résultat en grammes (tolérance 1 %).',
      input: 'nombre',
      answer: String(mass),
      tolerance: 0.01,
      explanation: [
        `M(${formula}) = ${frNumber(molar, 4)} g/mol.`,
        `m = n × M = ${frNumber(moles, 2)} × ${frNumber(molar, 4)} = ${frNumber(mass, 4)} g.`,
      ],
    };
  }

  if (difficulty === 2) {
    const mass = Math.round((5 + rand() * 45) * 10) / 10;
    const formula = pick(rand, ['H2O', 'CO2', 'NaOH', 'H2SO4', 'C6H12O6']);
    const molar = molarMassOf(formula) ?? 0;
    const moles = mass / molar;
    return {
      id: `st-2-${index}`,
      kind: 'stoechiometrie',
      kindLabel: KIND_LABELS.stoechiometrie,
      difficulty,
      prompt: `Quelle quantité de matière (en mol) représente ${frNumber(mass, 3)} g de ${formula} ?`,
      instructions: 'Résultat en mol (tolérance 1 %).',
      input: 'nombre',
      answer: String(moles),
      tolerance: 0.01,
      explanation: [
        `M(${formula}) = ${frNumber(molar, 4)} g/mol.`,
        `n = m / M = ${frNumber(mass, 3)} / ${frNumber(molar, 4)} = ${frNumber(moles, 4)} mol.`,
      ],
    };
  }

  const equation = pick(rand, ['H2 + O2 -> H2O', 'N2 + H2 -> NH3', 'CH4 + O2 -> CO2 + H2O']);
  const balanced = balanceEquation(parseEquation(equation));
  const first = balanced.reactants[0];
  const target = balanced.products[0];
  const moles = Math.round((1 + rand() * 4) * 10) / 10;
  const ratio = target.coefficient / first.coefficient;
  const produced = moles * ratio;
  return {
    id: `st-3-${index}`,
    kind: 'stoechiometrie',
    kindLabel: KIND_LABELS.stoechiometrie,
    difficulty,
    prompt: `On fait réagir ${frNumber(moles, 2)} mol de ${first.formula} en excès d’autres réactifs selon ${balanced.equation}. Quelle quantité de ${target.formula} obtient-on (en mol) ?`,
    instructions: 'Utilisez les coefficients stœchiométriques de l’équation équilibrée.',
    input: 'nombre',
    answer: String(produced),
    tolerance: 0.01,
    explanation: [
      `Équation équilibrée : ${balanced.equation}.`,
      `Rapport molaire ${target.formula}/${first.formula} = ${target.coefficient}/${first.coefficient} = ${frNumber(ratio, 3)}.`,
      `n(${target.formula}) = ${frNumber(moles, 2)} × ${frNumber(ratio, 3)} = ${frNumber(produced, 4)} mol.`,
    ],
  };
}

function moleculeExercise(rand: () => number, difficulty: Difficulty, index: number): Exercise {
  const pool = MOLECULE_SEEDS.filter((item) => item.difficulty === difficulty);
  const seed = pick(rand, pool.length > 0 ? pool : MOLECULE_SEEDS);
  const info = describeSpecies(seed.formula);
  const distractors = shuffle(
    rand,
    MOLECULE_SEEDS.filter((item) => item.formula !== seed.formula).map(
      (item) => describeSpecies(item.formula).name,
    ),
  ).slice(0, 3);
  const choices = shuffle(rand, [info.name, ...distractors]);
  return {
    id: `mol-${difficulty}-${index}`,
    kind: 'molecule',
    kindLabel: KIND_LABELS.molecule,
    difficulty,
    prompt: `Quel est le nom scientifique de l’espèce chimique ${seed.formula} ?`,
    instructions: 'Le nom usuel peut différer du nom scientifique.',
    input: 'choix',
    choices,
    correctIndex: choices.indexOf(info.name),
    answer: info.name,
    explanation: [
      `${seed.formula} : ${info.name}${info.common ? ` (nom usuel : ${info.common})` : ''}.`,
      info.note ?? 'La formule indique la nature et le nombre d’atomes de chaque élément.',
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Vérification des réponses                                          */
/* ------------------------------------------------------------------ */

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function parseFrenchNumber(raw: string): number | null {
  const cleaned = raw.replace(/\s/g, '').replace(',', '.').replace(/[^0-9.eE+\-]/g, '');
  if (cleaned === '') return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

function coefficientList(raw: string): number[] | null {
  const matches = raw.match(/-?\d+(?:[.,]\d+)?/g);
  if (!matches) return null;
  return matches.map((item) => Number(item.replace(',', '.')));
}

/** Vérifie une réponse et renvoie une correction pédagogique. */
export function checkAnswer(exercise: Exercise, raw: string): CheckOutcome {
  if (raw.trim() === '') {
    return { correct: false, feedback: 'Aucune réponse saisie : relisez l’énoncé puis réessayez.' };
  }

  if (exercise.input === 'choix') {
    const chosen = exercise.choices?.indexOf(raw) ?? -1;
    if (chosen === exercise.correctIndex) {
      return { correct: true, feedback: 'Exact ! ' + exercise.explanation[0] };
    }
    return {
      correct: false,
      feedback:
        `Réponse incorrecte. La bonne réponse est « ${exercise.answer} ». ` +
        exercise.explanation.join(' '),
    };
  }

  if (exercise.input === 'nombre') {
    const value = parseFrenchNumber(raw);
    const expected = Number(exercise.answer);
    if (value === null) {
      return { correct: false, feedback: 'Saisissez une valeur numérique (exemple : 18,02).' };
    }
    const tolerance = exercise.tolerance ?? 0.01;
    const allowed = Math.max(Math.abs(expected) * tolerance, 1e-6);
    if (Math.abs(value - expected) <= allowed) {
      return { correct: true, feedback: 'Bien calculé ! ' + exercise.explanation.join(' ') };
    }
    return {
      correct: false,
      feedback:
        `Votre valeur (${frNumber(value, 4)}) n’est pas correcte ; la réponse attendue est ${frNumber(expected, 4)}. ` +
        exercise.explanation.join(' '),
    };
  }

  // Réponse rédigée (nom IUPAC, famille de composé) : comparaison normalisée.
  if (exercise.input === 'texte') {
    const squash = (value: string) => normalizeText(value).replace(/[\s-]/g, '');
    if (squash(raw) === squash(exercise.answer ?? '')) {
      return { correct: true, feedback: 'Exact ! ' + exercise.explanation[0] };
    }
    return {
      correct: false,
      feedback:
        `Réponse attendue : « ${exercise.answer} ». ` + exercise.explanation.join(' '),
    };
  }

  // Équilibrage : coefficients seuls ou équation complète.
  const expected = (exercise.answer ?? '').split(' ').map(Number);
  let given: number[] | null = null;
  if (/[=→>]/.test(raw)) {
    const parsed = parseEquation(raw.replace(/=>/g, '->').replace(/=/g, '->'));
    given = parsed.ok ? parsed.reactants.concat(parsed.products).map((sp) => sp.coefficient ?? 1) : null;
  } else {
    given = coefficientList(raw);
  }

  if (!given || given.length !== expected.length) {
    return {
      correct: false,
      feedback: `Indiquez ${expected.length} coefficients, dans l’ordre des espèces. ` +
        `Correction : ${exercise.explanation[0]}`,
    };
  }

  const minExpected = Math.min(...expected);
  const minGiven = Math.min(...given);
  if (minGiven <= 0) {
    return { correct: false, feedback: 'Les coefficients doivent être des entiers strictement positifs.' };
  }

  const normalizedExpected = expected.map((value) => value / minExpected);
  const normalizedGiven = given.map((value) => value / minGiven);
  const sameRatio = normalizedExpected.every(
    (value, index) => Math.abs(value - normalizedGiven[index]) < 1e-6,
  );

  if (sameRatio) {
    return {
      correct: true,
      feedback: 'Équation correcte : la matière est conservée de chaque côté. ' + exercise.explanation[0],
    };
  }

  return {
    correct: false,
    feedback: 'Les proportions ne conservent pas les atomes. ' + exercise.explanation.join(' '),
  };
}

/* ------------------------------------------------------------------ */
/* Génération d'une évaluation                                        */
/* ------------------------------------------------------------------ */

export interface SessionOptions {
  count: number;
  difficulty: Difficulty;
  kinds?: ExerciseKind[];
  seed?: number;
}

/** Construit une évaluation de `count` exercices, difficulté progressive. */
export function buildSession(options: SessionOptions): Exercise[] {
  const rand = makeRandom(options.seed ?? Date.now());
  const kinds: ExerciseKind[] = options.kinds && options.kinds.length > 0
    ? options.kinds
    : [
        'qcm',
        'equilibrage',
        'element',
        'masse-molaire',
        'stoechiometrie',
        'molecule',
        'nomenclature',
        'chaines',
        'groupes',
        'isomerie',
      ];

  const exercises: Exercise[] = [];
  for (let i = 0; i < options.count; i += 1) {
    const kind = kinds[i % kinds.length];
    // Difficulté progressive : début plus facile que la fin de la série.
    const step = Math.floor((i / Math.max(options.count, 1)) * 3);
    const difficulty = Math.min(4, Math.max(1, options.difficulty + (step > 1 ? 1 : 0) - (step === 0 ? 1 : 0))) as Difficulty;
    const index = exercises.length;
    switch (kind) {
      case 'qcm':
        exercises.push(qcmExercise(rand, difficulty, index));
        break;
      case 'equilibrage':
        exercises.push(balancingExercise(rand, difficulty, index));
        break;
      case 'element':
        exercises.push(elementExercise(rand, difficulty, index));
        break;
      case 'masse-molaire':
        exercises.push(molarMassExercise(rand, difficulty, index));
        break;
      case 'stoechiometrie':
        exercises.push(stoichiometryExercise(rand, difficulty, index));
        break;
      case 'nomenclature':
        exercises.push(nomenclatureExercise(rand, difficulty, index));
        break;
      case 'chaines':
        exercises.push(chainExercise(rand, difficulty, index));
        break;
      case 'groupes':
        exercises.push(groupExercise(rand, difficulty, index));
        break;
      case 'isomerie':
        exercises.push(isomerieExercise(rand, difficulty, index));
        break;
      default:
        exercises.push(moleculeExercise(rand, difficulty, index));
        break;
    }
  }
  return exercises;
}

/** Formate une équation pour l'affichage (coefficients optionnels). */
export function previewBalanced(equation: string): string {
  const parsed = parseEquation(equation);
  if (!parsed.ok) return equation;
  const result = balanceEquation(parsed);
  return result.ok ? result.equation : formatEquation(parsed.reactants.map((s) => s.formula), parsed.products.map((s) => s.formula));
}

/* ------------------------------------------------------------------ */
/* Exercices avancés : chimie organique (moteur déterministe)          */
/* ------------------------------------------------------------------ */

interface SpecPool {
  chain: number;
  substituents: { position: number; kind: SubstituentKey }[];
  principal?: 'aucun' | 'ol';
  olPosition?: number;
}

const ORGANIC_POOLS: Record<Difficulty, SpecPool[]> = {
  1: [
    { chain: 4, substituents: [] },
    { chain: 5, substituents: [] },
    { chain: 6, substituents: [] },
    { chain: 7, substituents: [] },
  ],
  2: [
    { chain: 4, substituents: [{ position: 2, kind: 'methyle' }] },
    { chain: 5, substituents: [{ position: 2, kind: 'methyle' }] },
    { chain: 5, substituents: [{ position: 3, kind: 'methyle' }] },
    { chain: 6, substituents: [{ position: 2, kind: 'methyle' }] },
    { chain: 3, substituents: [{ position: 2, kind: 'chloro' }] },
  ],
  3: [
    {
      chain: 6,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 3, kind: 'methyle' },
      ],
    },
    {
      chain: 6,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 3, kind: 'ethyle' },
      ],
    },
    {
      chain: 5,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 2, kind: 'methyle' },
      ],
    },
    { chain: 4, substituents: [], principal: 'ol', olPosition: 2 },
  ],
  4: [
    {
      chain: 4,
      substituents: [
        { position: 2, kind: 'methyle' },
        { position: 2, kind: 'methyle' },
        { position: 3, kind: 'methyle' },
      ],
    },
    {
      chain: 6,
      substituents: [
        { position: 2, kind: 'isopropyle' },
        { position: 4, kind: 'methyle' },
      ],
    },
    {
      chain: 3,
      substituents: [
        { position: 2, kind: 'bromo' },
        { position: 2, kind: 'methyle' },
      ],
    },
    {
      chain: 5,
      substituents: [{ position: 3, kind: 'methyle' }],
      principal: 'ol',
      olPosition: 2,
    },
  ],
};

function organicSpec(rand: () => number, difficulty: Difficulty): SpecPool {
  const pool = ORGANIC_POOLS[difficulty] ?? ORGANIC_POOLS[2];
  return pick(rand, pool);
}

function namingSteps(report: ReturnType<typeof analyzeSpec>): string[] {
  const steps: string[] = [];
  steps.push(
    `La chaîne principale la plus longue contient ${report.mainChain?.length ?? 0} carbones : le nom de base est donc un dérivé en -ane${report.groups.includes('Alcool') ? ' (terminaison -ol)' : ''}.`,
  );
  if (report.substituentSummary.length > 0) {
    steps.push(`Substituants repérés : ${report.substituentSummary.join(' ; ')}.`);
  } else {
    steps.push('Aucune ramification : la chaîne est linéaire.');
  }
  steps.push(
    'La numérotation est choisie pour donner les plus petits indices possibles au groupe principal, puis au premier substituant rencontré.',
  );
  steps.push(
    'Les préfixes sont rangés par ordre alphabétique, avec di-, tri-, tétra- pour les répétitions, puis réunis avec les positions.',
  );
  return steps;
}

function nomenclatureExercise(rand: () => number, difficulty: Difficulty, index: number): Exercise {
  const spec = organicSpec(rand, difficulty);
  const report = analyzeSpec(spec);
  const name = report.name ?? '';
  return {
    id: `nomenclature-${difficulty}-${index}`,
    kind: 'nomenclature',
    kindLabel: KIND_LABELS.nomenclature,
    difficulty,
    prompt: 'Nommez ce composé organique selon les règles IUPAC.',
    instructions:
      'Écrivez le nom complet, positions et préfixes inclus (exemple : 3-éthyl-2-méthylhexane).',
    input: 'texte',
    answer: name,
    display: report.semiDeveloped,
    explanation: [`Nom attendu : ${name}.`, ...namingSteps(report)],
  };
}

function chainExercise(rand: () => number, difficulty: Difficulty, index: number): Exercise {
  const spec = organicSpec(rand, difficulty);
  const report = analyzeSpec(spec);
  const length = report.mainChain?.length ?? 0;
  return {
    id: `chaines-${difficulty}-${index}`,
    kind: 'chaines',
    kindLabel: KIND_LABELS.chaines,
    difficulty,
    prompt: `Combien de carbones compte la chaîne principale du composé « ${report.name} » ?`,
    instructions: 'Répondez par un nombre entier.',
    input: 'nombre',
    answer: String(length),
    explanation: [
      `La chaîne principale retenue par le moteur contient ${length} carbones.`,
      'On recherche la plus longue séquence continue de carbones ; les ramifications en sont exclues.',
      `Le nom de base correspond donc au préfixe d’un alcane à ${length} carbones.`,
    ],
  };
}

function groupExercise(rand: () => number, difficulty: Difficulty, index: number): Exercise {
  const spec = organicSpec(rand, difficulty);
  const report = analyzeSpec(spec);
  const correct = report.groups[0] ?? 'Alcane';
  const options = ['Alcane', 'Halogénoalcane', 'Alcool', 'Acide carboxylique'];
  const distractors = options.filter((item) => item !== correct).slice(0, 3);
  const choices = [...distractors];
  const insertAt = Math.floor(rand() * (choices.length + 1));
  choices.splice(insertAt, 0, correct);
  return {
    id: `groupes-${difficulty}-${index}`,
    kind: 'groupes',
    kindLabel: KIND_LABELS.groupes,
    difficulty,
    prompt: `À quelle famille appartient le composé « ${report.name} » ?`,
    instructions: 'Choisissez la famille chimique correspondante.',
    input: 'choix',
    choices,
    correctIndex: choices.indexOf(correct),
    answer: correct,
    explanation: [
      `La famille est « ${correct} ».`,
      `Groupes détectés par le moteur : ${report.groups.join(', ')}.`,
      'Un halogène (F, Cl, Br, I) fixé sur une chaîne donne un halogénoalcane ; un groupe –OH donne un alcool ; sans hétéroatome, c’est un alcane.',
    ],
  };
}

/** Nombre d'isomères de constitution des alcanes acycliques (données de référence). */
const ALKANE_ISOMERS: { carbons: number; isomers: number }[] = [
  { carbons: 4, isomers: 2 },
  { carbons: 5, isomers: 3 },
  { carbons: 6, isomers: 5 },
  { carbons: 7, isomers: 9 },
  { carbons: 8, isomers: 18 },
];

function isomerieExercise(rand: () => number, difficulty: Difficulty, index: number): Exercise {
  const pool = difficulty <= 2 ? ALKANE_ISOMERS.slice(0, 3) : ALKANE_ISOMERS;
  const item = pick(rand, pool);
  const others = ALKANE_ISOMERS.filter((entry) => entry.isomers !== item.isomers).map(
    (entry) => entry.isomers,
  );
  const choices = [item.isomers, ...others.slice(0, 3)].map(String);
  return {
    id: `isomerie-${difficulty}-${index}`,
    kind: 'isomerie',
    kindLabel: KIND_LABELS.isomerie,
    difficulty,
    prompt: `Combien d’isomères de constitution existe-t-il pour l’alcane de formule C${item.carbons}H${2 * item.carbons + 2} ?`,
    instructions: 'Choisissez le nombre d’isomères de constitution (squelettes différents).',
    input: 'choix',
    choices,
    correctIndex: choices.indexOf(String(item.isomers)),
    answer: String(item.isomers),
    explanation: [
      `Il existe ${item.isomers} isomères de constitution pour C${item.carbons}H${2 * item.carbons + 2}.`,
      'Deux isomères de constitution ont la même formule brute mais des enchaînements d’atomes différents.',
      'On les énumère en allongeant la chaîne principale, puis en déplaçant les ramifications jusqu’à épuisement des squelettes distincts.',
    ],
  };
}
