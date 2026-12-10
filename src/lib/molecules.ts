/**
 * Construction de modèles moléculaires 2D et 3D.
 *
 * Deux niveaux de fidélité, toujours signalés dans l'interface :
 *  1. Géométries de référence pour les molécules courantes (angles et longueurs de liaison
 *     expérimentaux, ex. 104,5° pour H2O, 109,5° pour CH4).
 *  2. Construction automatique par règles de valence et modèle VSEPR simplifié pour toutes
 *     les autres formules. La géométrie est alors approchée : elle sert à comprendre la
 *     connectivité, pas à prédire des propriétés quantiques.
 *
 * Aucune coordonnée n'est inventée à l'affichage : tout est calculé à partir de la formule.
 */

import { analyzeFormula, type ElementCounts } from './formula';

export interface Atom3D {
  id: number;
  element: string;
  x: number;
  y: number;
  z: number;
}

export interface Bond3D {
  a: number;
  b: number;
  order: number;
}

export interface MoleculeModel {
  formula: string;
  name?: string;
  atoms: Atom3D[];
  bonds: Bond3D[];
  geometry: string;
  approximate: boolean;
  note?: string;
}

/** Rayons covalents (Å) utilisés pour estimer les longueurs de liaison. */
const COVALENT_RADII: Record<string, number> = {
  H: 0.31, He: 0.28, Li: 1.28, Be: 0.96, B: 0.84, C: 0.76, N: 0.71, O: 0.66,
  F: 0.57, Na: 1.66, Mg: 1.41, Al: 1.21, Si: 1.11, P: 1.07, S: 1.05, Cl: 1.02,
  K: 2.03, Ca: 1.76, Fe: 1.32, Cu: 1.32, Zn: 1.22, Br: 1.2, Ag: 1.45, I: 1.39,
  Ba: 2.15, Pb: 1.46, Mn: 1.39, Cr: 1.39, Ni: 1.24, Co: 1.26, Ti: 1.6, Sn: 1.39,
  Hg: 1.32, Au: 1.36, Pt: 1.36, S2: 1.05,
};

const VALENCE: Record<string, number> = {
  H: 1, Li: 1, Na: 1, K: 1, Ag: 1, F: 1, Cl: 1, Br: 1, I: 1,
  Be: 2, Mg: 2, Ca: 2, Ba: 2, Zn: 2, Cu: 2, Fe: 2, Hg: 2, Pb: 2, O: 2, S: 2, Se: 2,
  B: 3, Al: 3, N: 3, P: 3, As: 3,
  C: 4, Si: 4, Sn: 4, Ti: 4,
};

function covalentRadius(element: string): number {
  return COVALENT_RADII[element] ?? 1.0;
}

function valenceOf(element: string): number {
  return VALENCE[element] ?? 1;
}

interface Vec {
  x: number;
  y: number;
  z: number;
}

const v = (x: number, y: number, z: number): Vec => ({ x, y, z });
const add = (a: Vec, b: Vec): Vec => v(a.x + b.x, a.y + b.y, a.z + b.z);
const scale = (a: Vec, k: number): Vec => v(a.x * k, a.y * k, a.z * k);
const length = (a: Vec): number => Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
const normalize = (a: Vec): Vec => {
  const l = length(a) || 1;
  return v(a.x / l, a.y / l, a.z / l);
};
const cross = (a: Vec, b: Vec): Vec => v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);

function perpendicular(a: Vec): Vec {
  const ref = Math.abs(a.z) < 0.9 ? v(0, 0, 1) : v(1, 0, 0);
  return normalize(cross(a, ref));
}

/** Géométries de référence (coordonnées en ångströms, longueurs de liaison expérimentales). */
const REFERENCE: Record<string, { atoms: Array<[string, number, number, number]>; bonds: Array<[number, number, number]>; geometry: string; note?: string }> = {
  H2: { atoms: [['H', -0.37, 0, 0], ['H', 0.37, 0, 0]], bonds: [[0, 1, 1]], geometry: 'Linéaire (diatomique)' },
  O2: { atoms: [['O', -0.6, 0, 0], ['O', 0.6, 0, 0]], bonds: [[0, 1, 2]], geometry: 'Linéaire (diatomique)', note: 'Double liaison O=O.' },
  N2: { atoms: [['N', -0.55, 0, 0], ['N', 0.55, 0, 0]], bonds: [[0, 1, 3]], geometry: 'Linéaire (diatomique)', note: 'Triple liaison N≡N, très stable.' },
  Cl2: { atoms: [['Cl', -0.99, 0, 0], ['Cl', 0.99, 0, 0]], bonds: [[0, 1, 1]], geometry: 'Linéaire (diatomique)' },
  F2: { atoms: [['F', -0.71, 0, 0], ['F', 0.71, 0, 0]], bonds: [[0, 1, 1]], geometry: 'Linéaire (diatomique)' },
  I2: { atoms: [['I', -1.33, 0, 0], ['I', 1.33, 0, 0]], bonds: [[0, 1, 1]], geometry: 'Linéaire (diatomique)' },
  Br2: { atoms: [['Br', -1.14, 0, 0], ['Br', 1.14, 0, 0]], bonds: [[0, 1, 1]], geometry: 'Linéaire (diatomique)' },
  HCl: { atoms: [['Cl', 0, 0, 0], ['H', 1.27, 0, 0]], bonds: [[0, 1, 1]], geometry: 'Linéaire (diatomique)' },
  H2O: {
    atoms: [['O', 0, 0.065, 0], ['H', 0.757, -0.52, 0], ['H', -0.757, -0.52, 0]],
    bonds: [[0, 1, 1], [0, 2, 1]],
    geometry: 'Coudée, angle H–O–H ≈ 104,5°',
    note: 'Deux doublets non liants sur l’oxygène expliquent l’angle inférieur à 109,5°.',
  },
  H2O2: {
    atoms: [['O', -0.74, 0, 0], ['O', 0.74, 0, 0], ['H', -1.03, 0.85, 0.35], ['H', 1.03, -0.85, 0.35]],
    bonds: [[0, 1, 1], [0, 2, 1], [1, 3, 1]],
    geometry: 'Structure en livre ouvert (dièdre ≈ 111°)',
  },
  CO2: {
    atoms: [['C', 0, 0, 0], ['O', 1.16, 0, 0], ['O', -1.16, 0, 0]],
    bonds: [[0, 1, 2], [0, 2, 2]],
    geometry: 'Linéaire, angle O=C=O = 180°',
  },
  CO: { atoms: [['C', -0.56, 0, 0], ['O', 0.56, 0, 0]], bonds: [[0, 1, 3]], geometry: 'Linéaire (diatomique)' },
  CH4: {
    atoms: [
      ['C', 0, 0, 0],
      ['H', 0.629, 0.629, 0.629],
      ['H', 0.629, -0.629, -0.629],
      ['H', -0.629, 0.629, -0.629],
      ['H', -0.629, -0.629, 0.629],
    ],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
    geometry: 'Tétraédrique, angle H–C–H ≈ 109,5°',
  },
  NH3: {
    atoms: [['N', 0, 0, 0.12], ['H', 0.94, 0, -0.28], ['H', -0.47, 0.81, -0.28], ['H', -0.47, -0.81, -0.28]],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
    geometry: 'Pyramidale, angle H–N–H ≈ 107°',
  },
  SO2: {
    atoms: [['S', 0, 0, 0], ['O', 1.23, 0.71, 0], ['O', -1.23, 0.71, 0]],
    bonds: [[0, 1, 2], [0, 2, 2]],
    geometry: 'Coudée, angle O–S–O ≈ 119°',
  },
  H2S: {
    atoms: [['S', 0, 0, 0], ['H', 0.96, 0.93, 0], ['H', -0.96, 0.93, 0]],
    bonds: [[0, 1, 1], [0, 2, 1]],
    geometry: 'Coudée, angle H–S–H ≈ 92°',
  },
  O3: {
    atoms: [['O', 0, 0.45, 0], ['O', 1.19, -0.2, 0], ['O', -1.19, -0.2, 0]],
    bonds: [[0, 1, 2], [0, 2, 1]],
    geometry: 'Coudée, angle ≈ 117°',
  },
  NO2: {
    atoms: [['N', 0, 0.4, 0], ['O', 1.1, -0.25, 0], ['O', -1.1, -0.25, 0]],
    bonds: [[0, 1, 2], [0, 2, 1]],
    geometry: 'Coudée, angle O–N–O ≈ 134°',
  },
  C2H2: {
    atoms: [['C', -0.6, 0, 0], ['C', 0.6, 0, 0], ['H', -1.66, 0, 0], ['H', 1.66, 0, 0]],
    bonds: [[0, 1, 3], [0, 2, 1], [1, 3, 1]],
    geometry: 'Linéaire (carbone sp)',
  },
  C2H4: {
    atoms: [
      ['C', -0.67, 0, 0], ['C', 0.67, 0, 0],
      ['H', -1.24, 0.93, 0], ['H', -1.24, -0.93, 0],
      ['H', 1.24, 0.93, 0], ['H', 1.24, -0.93, 0],
    ],
    bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]],
    geometry: 'Plane (carbone sp²)',
  },
  C2H6: {
    atoms: [
      ['C', -0.77, 0, 0], ['C', 0.77, 0, 0],
      ['H', -1.16, 1.02, 0], ['H', -1.16, -0.51, 0.88], ['H', -1.16, -0.51, -0.88],
      ['H', 1.16, -1.02, 0], ['H', 1.16, 0.51, 0.88], ['H', 1.16, 0.51, -0.88],
    ],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]],
    geometry: 'Tétraédrique autour de chaque carbone (sp³)',
  },
  C6H6: (() => {
    const atoms: Array<[string, number, number, number]> = [];
    const bonds: Array<[number, number, number]> = [];
    const rC = 1.39;
    const rH = 2.48;
    for (let i = 0; i < 6; i += 1) {
      const angle = (Math.PI / 3) * i;
      atoms.push(['C', rC * Math.cos(angle), rC * Math.sin(angle), 0]);
    }
    for (let i = 0; i < 6; i += 1) {
      const angle = (Math.PI / 3) * i;
      atoms.push(['H', rH * Math.cos(angle), rH * Math.sin(angle), 0]);
    }
    for (let i = 0; i < 6; i += 1) {
      bonds.push([i, (i + 1) % 6, i % 2 === 0 ? 2 : 1]);
      bonds.push([i, i + 6, 1]);
    }
    return { atoms, bonds, geometry: 'Hexagone plan (aromatique)', note: 'Les six liaisons C–C sont équivalentes (aromaticité) ; le dessin alterne liaisons simples et doubles.' };
  })(),
  HCN: {
    atoms: [['H', -1.66, 0, 0], ['C', -0.6, 0, 0], ['N', 0.56, 0, 0]],
    bonds: [[0, 1, 1], [1, 2, 3]],
    geometry: 'Linéaire',
  },
  CH3Cl: {
    atoms: [['C', 0, 0, 0], ['Cl', 1.78, 0, 0], ['H', -0.36, 1.03, 0], ['H', -0.36, -0.51, 0.89], ['H', -0.36, -0.51, -0.89]],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
    geometry: 'Tétraédrique',
  },
  CH2Cl2: {
    atoms: [['C', 0, 0, 0], ['Cl', 1.78, 0, 0], ['Cl', -0.59, 1.67, 0], ['H', -0.59, -0.6, 1.04], ['H', -0.59, -0.6, -1.04]],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
    geometry: 'Tétraédrique',
  },
  CCl4: {
    atoms: [['C', 0, 0, 0], ['Cl', 1.03, 1.03, 1.03], ['Cl', 1.03, -1.03, -1.03], ['Cl', -1.03, 1.03, -1.03], ['Cl', -1.03, -1.03, 1.03]],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
    geometry: 'Tétraédrique',
  },
  C2H6O: {
    atoms: [
      ['C', -1.28, -0.24, 0], ['C', 0.06, 0.44, 0], ['O', 1.1, -0.5, 0],
      ['H', -1.36, -0.88, 0.89], ['H', -1.36, -0.88, -0.89], ['H', -2.1, 0.48, 0],
      ['H', 0.15, 1.08, 0.89], ['H', 0.15, 1.08, -0.89], ['H', 1.94, -0.08, 0],
    ],
    bonds: [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1], [2, 8, 1]],
    geometry: 'Chaîne carbonée coudée (sp³)',
  },
  C2H4O2: {
    atoms: [
      ['C', -0.8, 0, 0], ['C', 0.68, -0.15, 0], ['O', 1.28, -1.2, 0], ['O', 1.32, 1.0, 0],
      ['H', -1.2, 1.0, 0], ['H', -1.25, -0.5, 0.88], ['H', -1.25, -0.5, -0.88], ['H', 2.2, 0.85, 0],
    ],
    bonds: [[0, 1, 1], [1, 2, 2], [1, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1], [3, 7, 1]],
    geometry: 'Groupe carboxyle plan',
  },
};

function modelFromReference(formula: string, ref: (typeof REFERENCE)[string]): MoleculeModel {
  return {
    formula,
    atoms: ref.atoms.map(([element, x, y, z], id) => ({ id, element, x, y, z })),
    bonds: ref.bonds.map(([a, b, order]) => ({ a, b, order })),
    geometry: ref.geometry,
    approximate: false,
    note: ref.note,
  };
}

interface Connectivity {
  elements: string[];
  bonds: Bond3D[];
  approximate: boolean;
  note?: string;
}

const MAX_ATOMS = 60;

/** Construit la connectivité (qui est lié à qui) à partir de la formule. */
function buildConnectivity(counts: ElementCounts): Connectivity {
  const elements: string[] = [];
  for (const [symbol, n] of Object.entries(counts)) {
    const capped = Math.min(n, MAX_ATOMS - elements.length);
    for (let i = 0; i < capped; i += 1) elements.push(symbol);
  }
  const truncated = elements.length < Object.values(counts).reduce((a, b) => a + b, 0);

  // Priorité : carbone (squelette), puis autres atomes lourds, puis hydrogène.
  const order = elements
    .map((el, index) => ({ el, index }))
    .sort((a, b) => {
      const rank = (el: string) => (el === 'C' ? 0 : el === 'H' ? 2 : 1);
      return rank(a.el) - rank(b.el) || a.index - b.index;
    });

  const free = new Map<number, number>();
  elements.forEach((el, index) => free.set(index, valenceOf(el)));

  const bonds: Bond3D[] = [];
  const addBond = (a: number, b: number, orderValue = 1): boolean => {
    if (a === b) return false;
    const freeA = free.get(a) ?? 0;
    const freeB = free.get(b) ?? 0;
    if (freeA < orderValue || freeB < orderValue) return false;
    free.set(a, freeA - orderValue);
    free.set(b, freeB - orderValue);
    bonds.push({ a, b, order: orderValue });
    return true;
  };

  const heavy = order.filter((o) => o.el !== 'H').map((o) => o.index);
  const hydrogens = order.filter((o) => o.el === 'H').map((o) => o.index);

  // 1) Chaîne entre atomes lourds.
  for (let i = 1; i < heavy.length; i += 1) {
    let connected = false;
    for (let j = i - 1; j >= 0 && !connected; j -= 1) {
      connected = addBond(heavy[j], heavy[i]);
    }
    if (!connected) {
      for (let j = 0; j < heavy.length && !connected; j += 1) {
        connected = addBond(heavy[j], heavy[i]);
      }
    }
  }

  // 2) Hydrogènes sur les atomes qui ont encore de la valence libre.
  for (const h of hydrogens) {
    let placed = false;
    for (const target of [...heavy, ...hydrogens]) {
      if (target === h) continue;
      if (addBond(target, h)) {
        placed = true;
        break;
      }
    }
    if (!placed) {
      // Molécule saturée : on relie malgré tout pour rester connecté.
      addBond(h, heavy[0] ?? hydrogens[0] ?? h);
    }
  }

  // 3) Doubles et triples liaisons pour compléter les valences (O2, N2, CO2, C2H4…).
  let guard = 0;
  let progress = true;
  while (progress && guard < 60) {
    progress = false;
    guard += 1;
    const needs = elements
      .map((_, index) => index)
      .filter((index) => (free.get(index) ?? 0) >= 1);
    for (let i = 0; i < needs.length; i += 1) {
      for (let j = i + 1; j < needs.length; j += 1) {
        const a = needs[i];
        const b = needs[j];
        if ((free.get(a) ?? 0) < 1 || (free.get(b) ?? 0) < 1) continue;
        const existing = bonds.find((bond) => (bond.a === a && bond.b === b) || (bond.a === b && bond.b === a));
        if (!existing) continue;
        const canAdd = Math.min(free.get(a) ?? 0, free.get(b) ?? 0, 2);
        if (canAdd < 1) continue;
        existing.order += canAdd;
        free.set(a, (free.get(a) ?? 0) - canAdd);
        free.set(b, (free.get(b) ?? 0) - canAdd);
        progress = true;
      }
    }
  }

  return {
    elements,
    bonds,
    approximate: true,
    note: truncated
      ? 'Molécule très volumineuse : l’affichage est limité à 60 atomes.'
      : undefined,
  };
}

interface PlacementTask {
  index: number;
  parent: number | null;
  direction: Vec | null;
}

/** Angle idéal (degrés) autour d'un centre en fonction du nombre de directions à placer. */
function idealAngle(neighbours: number, element: string, bondOrderSum: number): number {
  if (neighbours <= 1) return 180;
  if (neighbours === 2) {
    if (element === 'O' || element === 'S') return element === 'O' ? 104.5 : 92;
    if (bondOrderSum >= 4) return 180;
    return 120;
  }
  if (neighbours === 3) return 120;
  if (neighbours === 4) return 109.47;
  if (neighbours === 5) return 90;
  return 90;
}

function placeGeometry(elements: string[], bonds: Bond3D[]): Atom3D[] {
  const adjacency = new Map<number, number[]>();
  elements.forEach((_, index) => adjacency.set(index, []));
  for (const bond of bonds) {
    adjacency.get(bond.a)?.push(bond.b);
    adjacency.get(bond.b)?.push(bond.a);
  }

  const positions: Array<Vec | null> = elements.map(() => null);
  const visited = new Set<number>();

  // Racine : l'atome lourd le plus connecté (ou le premier).
  let root = 0;
  let bestDegree = -1;
  elements.forEach((el, index) => {
    if (el === 'H') return;
    const degree = adjacency.get(index)?.length ?? 0;
    if (degree > bestDegree) {
      bestDegree = degree;
      root = index;
    }
  });
  if (bestDegree < 0) root = 0;

  const queue: PlacementTask[] = [{ index: root, parent: null, direction: null }];
  positions[root] = v(0, 0, 0);
  visited.add(root);

  while (queue.length > 0) {
    const task = queue.shift() as PlacementTask;
    const base = positions[task.index] as Vec;
    const neighbours = (adjacency.get(task.index) ?? []).filter((n) => !visited.has(n));
    if (neighbours.length === 0) continue;

    const bondOrderSum = bonds
      .filter((b) => b.a === task.index || b.b === task.index)
      .reduce((sum, b) => sum + b.order, 0);
    const angle = (idealAngle(neighbours.length + (task.parent === null ? 0 : 1), elements[task.index], bondOrderSum) * Math.PI) / 180;

    const axis = task.direction ? normalize(task.direction) : v(0, 0, 1);
    const u = perpendicular(axis);
    const w = normalize(cross(axis, u));

    neighbours.forEach((child, k) => {
      const bond = bonds.find(
        (b) => (b.a === task.index && b.b === child) || (b.a === child && b.b === task.index),
      );
      const order = bond?.order ?? 1;
      const factor = order === 3 ? 0.78 : order === 2 ? 0.87 : 1;
      const bondLength = (covalentRadius(elements[task.index]) + covalentRadius(elements[child])) * factor;
      const azimuth = (2 * Math.PI * k) / neighbours.length + (task.parent === null ? 0 : 0.6);
      const dir = add(
        scale(axis, Math.cos(angle)),
        scale(add(scale(u, Math.cos(azimuth)), scale(w, Math.sin(azimuth))), Math.sin(angle)),
      );
      const position = add(base, scale(normalize(dir), bondLength));
      positions[child] = position;
      visited.add(child);
      queue.push({ index: child, parent: task.index, direction: normalize(add(base, scale(position, -1))) });
    });
  }

  return elements.map((element, index) => {
    const p = positions[index] ?? v(index * 1.4, 0, 0);
    return { id: index, element, x: p.x, y: p.y, z: p.z };
  });
}

/**
 * Construit un modèle moléculaire exploitable en 2D (projection) et en 3D.
 * Renvoie `null` si la formule est invalide.
 */
export function buildMolecule(formula: string): MoleculeModel | null {
  const analysis = analyzeFormula(formula);
  if (!analysis.ok) return null;

  const key = analysis.formula;
  const reference = REFERENCE[key];
  if (reference) return modelFromReference(key, reference);

  const connectivity = buildConnectivity(analysis.counts);
  const atoms = placeGeometry(connectivity.elements, connectivity.bonds);
  return {
    formula: key,
    atoms,
    bonds: connectivity.bonds,
    geometry: describeGeometry(connectivity.elements, connectivity.bonds),
    approximate: true,
    note:
      connectivity.note ??
      'Géométrie construite par un modèle VSEPR simplifié : les angles et longueurs sont des estimations, suffisantes pour visualiser la connectivité.',
  };
}

function describeGeometry(elements: string[], bonds: Bond3D[]): string {
  if (elements.length === 2) return 'Linéaire (diatomique)';
  if (elements.length === 1) return 'Atome isolé';
  const degree = new Map<number, number>();
  for (const b of bonds) {
    degree.set(b.a, (degree.get(b.a) ?? 0) + 1);
    degree.set(b.b, (degree.get(b.b) ?? 0) + 1);
  }
  const maxDegree = Math.max(...[...degree.values()]);
  if (maxDegree === 2) return 'Angulaire (modèle approché)';
  if (maxDegree === 3) return 'Trigonal plan ou pyramidale (modèle approché)';
  if (maxDegree === 4) return 'Tétraédrique (modèle approché)';
  return 'Géométrie étendue (modèle approché)';
}

/** Centre et rayon de la molécule, pour cadrer la caméra 3D. */
export function modelBounds(model: MoleculeModel): { center: Vec; radius: number } {
  if (model.atoms.length === 0) return { center: v(0, 0, 0), radius: 1 };
  const center = model.atoms.reduce(
    (acc, atom) => v(acc.x + atom.x, acc.y + atom.y, acc.z + atom.z),
    v(0, 0, 0),
  );
  const c = scale(center, 1 / model.atoms.length);
  const radius = Math.max(
    ...model.atoms.map((atom) => length(v(atom.x - c.x, atom.y - c.y, atom.z - c.z)) + 0.9),
    1.2,
  );
  return { center: c, radius };
}

export interface ProjectedAtom {
  id: number;
  element: string;
  x: number;
  y: number;
  depth: number;
}

export interface ProjectedModel {
  atoms: ProjectedAtom[];
  bonds: Array<{ a: number; b: number; order: number }>;
  width: number;
  height: number;
  scale: number;
}

/** Projection orthographique 2D (plan x/y) utilisée par les schémas SVG. */
export function project2D(model: MoleculeModel, size = 320): ProjectedModel {
  const { center, radius } = modelBounds(model);
  const scale = (size * 0.42) / radius;
  const atoms = model.atoms.map((atom) => ({
    id: atom.id,
    element: atom.element,
    x: size / 2 + (atom.x - center.x) * scale,
    y: size / 2 - (atom.y - center.y) * scale,
    depth: atom.z - center.z,
  }));
  return { atoms, bonds: model.bonds, width: size, height: size, scale };
}
