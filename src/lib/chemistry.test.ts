import { describe, expect, it } from 'vitest';
import { analyzeFormula, molarMassOf, parseEquation, compositionOf } from './formula';
import { balanceEquation } from './balance';
import { ELEMENTS, getElement } from './elements';
import { buildMolecule } from './molecules';
import { solveStoichiometry, molesFromMass, gasVolume, dilution } from './stoichiometry';
import { buildSession, checkAnswer } from './exercises';

function balance(input: string) {
  const parsed = parseEquation(input);
  expect(parsed.ok, `équation non reconnue : ${input} (${parsed.error ?? ''})`).toBe(true);
  return balanceEquation(parsed);
}

describe('Analyse des formules chimiques', () => {
  it('compte les atomes d’une formule simple', () => {
    const analysis = analyzeFormula('H2O');
    expect(analysis.ok).toBe(true);
    expect(analysis.counts).toEqual({ H: 2, O: 1 });
    expect(analysis.atomCount).toBe(3);
  });

  it('gère les parenthèses et les groupes', () => {
    const analysis = analyzeFormula('Ca(OH)2');
    expect(analysis.ok).toBe(true);
    expect(analysis.counts).toEqual({ Ca: 1, O: 2, H: 2 });
    expect(analysis.molarMass).toBeCloseTo(74.093, 2);
  });

  it('calcule des masses molaires de référence', () => {
    expect(molarMassOf('H2O')).toBeCloseTo(18.015, 2);
    expect(molarMassOf('C6H12O6')).toBeCloseTo(180.156, 2);
    expect(molarMassOf('Fe2(SO4)3')).toBeCloseTo(399.88, 1);
    expect(molarMassOf('NaCl')).toBeCloseTo(58.44, 1);
  });

  it('rejette une formule invalide', () => {
    expect(analyzeFormula('Xx2').ok).toBe(false);
    expect(analyzeFormula('H2O(').ok).toBe(false);
    expect(molarMassOf('ZZ')).toBeNull();
  });

  it('fournit une composition massique cohérente', () => {
    const rows = compositionOf(analyzeFormula('H2O').counts);
    const total = rows.reduce((sum, row) => sum + row.percent, 0);
    expect(total).toBeCloseTo(100, 1);
    const oxygen = rows.find((row) => row.symbol === 'O');
    expect(oxygen?.percent).toBeCloseTo(88.81, 1);
  });
});

describe('Équilibrage des équations', () => {
  it('équilibre une combustion simple', () => {
    const result = balance('H2 + O2 -> H2O');
    expect(result.ok).toBe(true);
    expect(result.reactants.map((s) => s.coefficient)).toEqual([2, 1]);
    expect(result.products.map((s) => s.coefficient)).toEqual([2]);
  });

  it('équilibre la formation de la rouille', () => {
    const result = balance('Fe + O2 -> Fe2O3');
    expect(result.ok).toBe(true);
    expect(result.reactants.map((s) => s.coefficient)).toEqual([4, 3]);
    expect(result.products.map((s) => s.coefficient)).toEqual([2]);
  });

  it('équilibre une combustion d’alcane', () => {
    const result = balance('C3H8 + O2 -> CO2 + H2O');
    expect(result.ok).toBe(true);
    expect(result.reactants.map((s) => s.coefficient)).toEqual([1, 5]);
    expect(result.products.map((s) => s.coefficient)).toEqual([3, 4]);
  });

  it('équilibre une réaction d’oxydoréduction complexe', () => {
    const result = balance('KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2');
    expect(result.ok).toBe(true);
    expect(result.reactants.map((s) => s.coefficient)).toEqual([2, 16]);
    expect(result.products.map((s) => s.coefficient)).toEqual([2, 2, 8, 5]);
  });

  it('équilibre une équation avec parenthèses', () => {
    const result = balance('Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O');
    expect(result.ok).toBe(true);
    expect(result.reactants.map((s) => s.coefficient)).toEqual([3, 2]);
    expect(result.products.map((s) => s.coefficient)).toEqual([1, 6]);
  });

  it('conserve chaque élément', () => {
    const result = balance('C3H8 + O2 -> CO2 + H2O');
    for (const row of result.atomRows) {
      expect(row.left).toBe(row.right);
      expect(row.balanced).toBe(true);
    }
  });

  it('produit des coefficients entiers minimaux', () => {
    const result = balance('H2 + O2 -> H2O');
    const all = [...result.reactants, ...result.products].map((s) => s.coefficient);
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    expect(all.reduce((a, b) => gcd(a, b))).toBe(1);
  });

  it('signale une équation impossible', () => {
    const result = balance('H2 -> He');
    expect(result.ok).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('signale une formule illisible', () => {
    const parsed = parseEquation('H2O +');
    expect(parsed.ok).toBe(false);
  });
});

describe('Calculs stœchiométriques', () => {
  it('identifie le réactif limitant et la masse de produit', () => {
    const result = balance('H2 + O2 -> H2O');
    const solved = solveStoichiometry(
      result,
      [
        // 1 mol de H₂ (2,016 g) et 1 mol de O₂ (31,998 g) : H₂ est limitant.
        { index: 0, value: 2.016, unit: 'g' },
        { index: 1, value: 31.998, unit: 'g' },
      ],
      0,
    );
    expect(solved.ok).toBe(true);
    expect(solved.limiting?.formula ?? solved.limiting?.species?.formula).toBe('H2');
    expect(solved.product?.moles).toBeCloseTo(1, 3);
    expect(solved.product?.mass).toBeCloseTo(18.015, 1);
  });

  it('calcule un rendement expérimental', () => {
    const result = balance('H2 + O2 -> H2O');
    const solved = solveStoichiometry(
      result,
      [
        { index: 0, value: 2.016, unit: 'g' },
        { index: 1, value: 31.998, unit: 'g' },
      ],
      0,
      9,
    );
    expect(solved.ok).toBe(true);
    expect(solved.yieldPercent).toBeCloseTo(50, 0);
  });

  it('convertit masse, quantité de matière et volume molaire', () => {
    const moles = molesFromMass(18.015, 18.015);
    expect(moles.ok).toBe(true);
    expect(moles.value).toBeCloseTo(1, 6);
    const volume = gasVolume(1, 'cntp');
    expect(volume.value).toBeCloseTo(22.414, 3);
  });

  it('calcule une dilution', () => {
    const result = dilution(0.5, 20, null, 200);
    expect(result.ok).toBe(true);
    expect(result.value).toBeCloseTo(0.05, 6);
  });
});

describe('Tableau périodique', () => {
  it('contient les 118 éléments avec des données cohérentes', () => {
    expect(ELEMENTS).toHaveLength(118);
    expect(new Set(ELEMENTS.map((e) => e.symbol)).size).toBe(118);
    for (const element of ELEMENTS) {
      expect(element.mass).toBeGreaterThan(0);
      expect(element.z).toBeGreaterThanOrEqual(1);
      expect(element.z).toBeLessThanOrEqual(118);
      expect(element.name.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('retrouve un élément par symbole', () => {
    expect(getElement('Fe')?.z).toBe(26);
    expect(getElement('O')?.name).toBe('Oxygène');
    expect(getElement('Zz')).toBeUndefined();
  });
});

describe('Modèles moléculaires', () => {
  it('construit un modèle 3D pour l’eau', () => {
    const model = buildMolecule('H2O');
    expect(model).not.toBeNull();
    expect(model?.atoms).toHaveLength(3);
    expect(model?.bonds).toHaveLength(2);
  });

  it('renvoie null pour une formule inconnue', () => {
    expect(buildMolecule('Xx2')).toBeNull();
  });
});

describe('Exercices', () => {
  it('génère une session reproductible avec une graine', () => {
    const first = buildSession({ count: 5, difficulty: 'facile', seed: 42 });
    const second = buildSession({ count: 5, difficulty: 'facile', seed: 42 });
    expect(first).toHaveLength(5);
    expect(first.map((ex) => ex.id)).toEqual(second.map((ex) => ex.id));
  });

  it('corrige une réponse exacte et une réponse fausse', () => {
    const session = buildSession({ count: 12, difficulty: 'facile', seed: 7 });
    const exercise = session.find((ex) => ex.input === 'nombre' && ex.answer);
    expect(exercise).toBeDefined();
    if (!exercise) return;
    const good = checkAnswer(exercise, exercise.answer ?? '');
    expect(good.correct).toBe(true);
    const bad = checkAnswer(exercise, '-999');
    expect(bad.correct).toBe(false);
    expect(bad.feedback.length).toBeGreaterThan(0);
  });

  it('accepte les réponses à choix multiples par leur contenu', () => {
    const session = buildSession({ count: 20, difficulty: 'moyen', seed: 11 });
    const qcm = session.find((ex) => ex.input === 'choix' && ex.choices && ex.correctIndex !== undefined);
    expect(qcm).toBeDefined();
    if (!qcm || !qcm.choices) return;
    const right = qcm.choices[qcm.correctIndex ?? 0];
    expect(checkAnswer(qcm, right).correct).toBe(true);
    const wrong = qcm.choices.find((_, index) => index !== qcm.correctIndex) ?? '';
    expect(checkAnswer(qcm, wrong).correct).toBe(false);
  });
});
