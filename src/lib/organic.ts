/**
 * Moteur de nomenclature organique — déterministe, sans modèle de langage.
 *
 * Périmètre pris en charge (annoncé explicitement dans l'interface) :
 *  - alcanes acycliques ramifiés (méthyle, éthyle, propyle, butyle, isopropyle) ;
 *  - halogénoalcanes (fluoro, chloro, bromo, iodo) ;
 *  - monoalcools (-ol).
 *
 * Règles appliquées (IUPAC, Nomenclature of Organic Chemistry, Blue Book 2013) :
 *  1. la chaîne principale est la plus longue chaîne carbonée (elle doit porter le groupe
 *     caractéristique -OH lorsqu'il existe) ;
 *  2. la numérotation minimise d'abord l'indice du groupe caractéristique, puis l'ensemble
 *     des indices des substituants, comparé terme à terme ;
 *  3. les substituants sont cités par ordre alphabétique en ignorant les préfixes
 *     multiplicateurs (di-, tri-, tétra-) ;
 *  4. les indices sont séparés par des virgules, les indices et les mots par des traits d'union.
 *
 * Toute structure hors périmètre renvoie un message explicite : aucune réponse n'est inventée.
 * Masses atomiques : valeurs CIAAW/IUPAC (C 12,011 ; H 1,008 ; O 15,999 ; halogènes usuels).
 */

export type Hetero = 'F' | 'Cl' | 'Br' | 'I' | 'O';

export type SubstituentKey =
  | 'methyle'
  | 'ethyle'
  | 'propyle'
  | 'butyle'
  | 'isopropyle'
  | 'fluoro'
  | 'chloro'
  | 'bromo'
  | 'iodo';

export interface SubstituentInfo {
  key: SubstituentKey;
  label: string;
  prefix: string;
  carbons: number;
  hetero?: Hetero;
  branched?: boolean;
}

export const SUBSTITUENTS: SubstituentInfo[] = [
  { key: 'methyle', label: 'Méthyle (–CH₃)', prefix: 'méthyl', carbons: 1 },
  { key: 'ethyle', label: 'Éthyle (–CH₂CH₃)', prefix: 'éthyl', carbons: 2 },
  { key: 'propyle', label: 'Propyle (–CH₂CH₂CH₃)', prefix: 'propyl', carbons: 3 },
  { key: 'butyle', label: 'Butyle (–CH₂CH₂CH₂CH₃)', prefix: 'butyl', carbons: 4 },
  { key: 'isopropyle', label: 'Isopropyle (–CH(CH₃)₂)', prefix: 'isopropyl', carbons: 3, branched: true },
  { key: 'fluoro', label: 'Fluoro (–F)', prefix: 'fluoro', carbons: 0, hetero: 'F' },
  { key: 'chloro', label: 'Chloro (–Cl)', prefix: 'chloro', carbons: 0, hetero: 'Cl' },
  { key: 'bromo', label: 'Bromo (–Br)', prefix: 'bromo', carbons: 0, hetero: 'Br' },
  { key: 'iodo', label: 'Iodo (–I)', prefix: 'iodo', carbons: 0, hetero: 'I' },
];

const STEMS_FR = ['méth', 'éth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'déc', 'undéc', 'dodéc'];
const STEMS_ASCII = ['meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec', 'undec', 'dodec'];

const ATOMIC_MASS: Record<string, number> = {
  C: 12.011,
  H: 1.008,
  O: 15.999,
  F: 18.9984,
  Cl: 35.45,
  Br: 79.904,
  I: 126.904,
};

export const MAX_CHAIN = 12;

export interface OrganicGraph {
  carbons: number;
  bonds: [number, number][];
  hetero: { carbon: number; element: Hetero }[];
  principal: 'aucun' | 'ol';
}

export interface StructureSpec {
  chain: number;
  substituents: { position: number; kind: SubstituentKey }[];
  principal?: 'aucun' | 'ol';
  olPosition?: number;
}

export function ascii(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function adjacency(graph: OrganicGraph): number[][] {
  const adj: number[][] = Array.from({ length: graph.carbons }, () => []);
  for (const [a, b] of graph.bonds) {
    if (adj[a] && adj[b]) {
      adj[a].push(b);
      adj[b].push(a);
    }
  }
  return adj;
}

function pathBetween(adj: number[][], from: number, to: number): number[] {
  const parent = new Map<number, number>();
  const queue = [from];
  const seen = new Set([from]);
  while (queue.length) {
    const node = queue.shift() as number;
    if (node === to) break;
    for (const next of adj[node]) {
      if (seen.has(next)) continue;
      seen.add(next);
      parent.set(next, node);
      queue.push(next);
    }
  }
  if (!seen.has(to)) return [];
  const path: number[] = [to];
  let cursor = to;
  while (cursor !== from) {
    const prev = parent.get(cursor);
    if (prev === undefined) return [];
    cursor = prev;
    path.unshift(cursor);
  }
  return path;
}

/** Plus longue chaîne carbonée ; si `required` est fourni, elle doit contenir cet atome. */
function longestChain(adj: number[][], required?: number): number[] {
  const n = adj.length;
  let best: number[] = n > 0 ? [0] : [];
  for (let a = 0; a < n; a += 1) {
    for (let b = a; b < n; b += 1) {
      const path = pathBetween(adj, a, b);
      if (path.length <= best.length) continue;
      if (required !== undefined && !path.includes(required)) continue;
      best = path;
    }
  }
  if (required !== undefined && !best.includes(required)) return [];
  return best;
}

function degrees(graph: OrganicGraph, adj: number[][]): number[] {
  const counts = adj.map((list) => list.length);
  for (const item of graph.hetero) counts[item.carbon] += 1;
  return counts;
}

/** Identification d'une ramification : préfixe et nombre de carbones. */
function identifyBranch(
  adj: number[][],
  start: number,
  from: number,
): { prefix: string; ascii: string; carbons: number; kind: SubstituentKey } | null {
  const nodes: number[] = [];
  const stack = [start];
  const seen = new Set([from]);
  while (stack.length) {
    const node = stack.pop() as number;
    if (seen.has(node)) continue;
    seen.add(node);
    nodes.push(node);
    for (const next of adj[node]) stack.push(next);
  }
  const children = adj[start].filter((next) => next !== from);
  const childDegrees = children.map((child) => adj[child].filter((next) => next !== start).length);
  if (children.length === 2 && childDegrees.every((value) => value === 0)) {
    return { prefix: 'isopropyl', ascii: 'isopropyl', carbons: 3, kind: 'isopropyle' };
  }
  const isPath =
    children.length <= 1 &&
    nodes.every((node) => {
      const inner = adj[node].filter((next) => next !== from && seen.has(next)).length;
      return inner <= 2;
    });
  if (!isPath) return null;
  const size = nodes.length;
  const linear: Record<number, SubstituentKey> = {
    1: 'methyle',
    2: 'ethyle',
    3: 'propyle',
    4: 'butyle',
  };
  const kind = linear[size];
  if (!kind) return null;
  const info = SUBSTITUENTS.find((item) => item.key === kind);
  if (!info) return null;
  return { prefix: info.prefix, ascii: ascii(info.prefix), carbons: size, kind };
}

export interface NamingResult {
  ok: boolean;
  message?: string;
  name?: string;
  mainChain?: number[];
  numbering?: { locant: number; carbon: number }[];
  substituents?: { locant: number; prefix: string }[];
  principalLocant?: number;
  notes: string[];
}

interface DirectionEntries {
  chain: number[];
  locants: number[];
  principalLocant?: number;
  entries: { locant: number; prefix: string; ascii: string }[];
  notes: string[];
}

function collectEntries(
  graph: OrganicGraph,
  adj: number[][],
  chain: number[],
  alcoholCarbon: number | undefined,
): DirectionEntries | null {
  const inChain = new Set(chain);
  const locantOf = new Map<number, number>();
  chain.forEach((carbon, index) => locantOf.set(carbon, index + 1));
  const entries: { locant: number; prefix: string; ascii: string }[] = [];
  const notes: string[] = [];
  for (const carbon of chain) {
    const locant = locantOf.get(carbon) as number;
    for (const hetero of graph.hetero) {
      if (hetero.carbon !== carbon) continue;
      if (hetero.element === 'O') continue;
      const info = SUBSTITUENTS.find((item) => item.hetero === hetero.element);
      if (!info) return null;
      entries.push({ locant, prefix: info.prefix, ascii: ascii(info.prefix) });
    }
    for (const neighbour of adj[carbon]) {
      if (inChain.has(neighbour)) continue;
      const branch = identifyBranch(adj, neighbour, carbon);
      if (!branch) {
        notes.push(
          `Une ramification complexe (au-delà de l'isopropyle) n'est pas prise en charge par ce moteur.`,
        );
        return null;
      }
      entries.push({ locant, prefix: branch.prefix, ascii: branch.ascii });
    }
  }
  for (const hetero of graph.hetero) {
    if (hetero.element !== 'O') continue;
    if (!locantOf.has(hetero.carbon)) {
      notes.push('Le groupe -OH doit se trouver sur la chaîne principale.');
      return null;
    }
  }
  const locants = entries.map((entry) => entry.locant).sort((a, b) => a - b);
  return {
    chain,
    locants,
    principalLocant: alcoholCarbon !== undefined ? locantOf.get(alcoholCarbon) : undefined,
    entries,
    notes,
  };
}

function preferred(a: DirectionEntries, b: DirectionEntries): boolean {
  const pa = a.principalLocant ?? Number.POSITIVE_INFINITY;
  const pb = b.principalLocant ?? Number.POSITIVE_INFINITY;
  if (pa !== pb) return pa < pb;
  const size = Math.max(a.locants.length, b.locants.length);
  for (let i = 0; i < size; i += 1) {
    const x = a.locants[i] ?? Number.POSITIVE_INFINITY;
    const y = b.locants[i] ?? Number.POSITIVE_INFINITY;
    if (x !== y) return x < y;
  }
  return false;
}

function multiplier(count: number): string {
  if (count === 1) return '';
  if (count === 2) return 'di';
  if (count === 3) return 'tri';
  if (count === 4) return 'tétra';
  return `${count}-`;
}

function parentWord(carbons: number, olLocant?: number): string {
  const stem = STEMS_FR[carbons - 1];
  if (!stem) return '';
  if (olLocant === undefined) return `${stem}ane`;
  if (carbons <= 2) return `${stem}anol`;
  return `${stem}an-${olLocant}-ol`;
}

/** Nom IUPAC préféré d'une structure prise en charge. */
export function nameGraph(graph: OrganicGraph): NamingResult {
  const notes: string[] = [];
  if (graph.carbons < 1) return { ok: false, message: 'Structure vide.', notes };
  if (graph.carbons > MAX_CHAIN + 8) {
    return { ok: false, message: 'Structure trop volumineuse pour ce moteur.', notes };
  }
  if (graph.bonds.length !== graph.carbons - 1) {
    return {
      ok: false,
      message:
        'La structure doit être un alcane acyclique (pas de cycle, pas de liaison multiple prise en charge).',
      notes,
    };
  }
  const adj = adjacency(graph);
  if (adj.some((list, index) => list.length === 0 && graph.carbons > 1 && index === 0 && false)) {
    return { ok: false, message: 'Structure non connexe.', notes };
  }
  const alcoholCarbon = graph.hetero.find((item) => item.element === 'O')?.carbon;
  if (graph.principal === 'ol' && alcoholCarbon === undefined) {
    return { ok: false, message: 'Groupe -OH manquant.', notes };
  }
  const chain = longestChain(adj, alcoholCarbon);
  if (chain.length === 0) {
    return { ok: false, message: 'Aucune chaîne carbonée exploitable.', notes };
  }
  if (chain.length > MAX_CHAIN) {
    return {
      ok: false,
      message: `Ce moteur couvre les chaînes jusqu'à ${MAX_CHAIN} atomes de carbone.`,
      notes,
    };
  }
  const forward = collectEntries(graph, adj, chain, alcoholCarbon);
  const backward = collectEntries(graph, adj, [...chain].reverse(), alcoholCarbon);
  if (!forward || !backward) {
    return {
      ok: false,
      message:
        'Structure hors périmètre : seules les ramifications méthyle, éthyle, propyle, butyle et isopropyle sont nommées automatiquement.',
      notes,
    };
  }
  const chosen = preferred(backward, forward) ? backward : forward;
  const groups = new Map<string, { prefix: string; locants: number[] }>();
  for (const entry of chosen.entries) {
    const current = groups.get(entry.ascii);
    if (current) current.locants.push(entry.locant);
    else groups.set(entry.ascii, { prefix: entry.prefix, locants: [entry.locant] });
  }
  const parts = [...groups.values()]
    .sort((a, b) => a.prefix.localeCompare(b.prefix, 'fr'))
    .map((group) => {
      const locants = [...group.locants].sort((a, b) => a - b).join(',');
      return `${locants}-${multiplier(group.locants.length)}${group.prefix}`;
    });
  const suffix = parentWord(chosen.chain.length, chosen.principalLocant);
  const name = parts.length > 0 ? `${parts.join('-')}${suffix}` : suffix;
  if (chosen.chain.length <= 2 && chosen.principalLocant !== undefined) {
    notes.push(
      `Forme retenue par l'IUPAC 2013 : « ${name} ». La forme « ${chosen.principalLocant}-${parentWord(chosen.chain.length)}ol » reste compréhensible mais n'est pas le nom préféré.`,
    );
  }
  return {
    ok: true,
    name,
    mainChain: chosen.chain,
    numbering: chosen.chain.map((carbon, index) => ({ locant: index + 1, carbon })),
    substituents: chosen.entries.map((entry) => ({ locant: entry.locant, prefix: entry.prefix })),
    principalLocant: chosen.principalLocant,
    notes,
  };
}

/** Construit une structure à partir d'une chaîne et de substituants (avec contrôle de valence). */
export function buildFromSpec(spec: StructureSpec): {
  ok: boolean;
  message?: string;
  graph?: OrganicGraph;
} {
  const n = Math.floor(spec.chain);
  if (!Number.isFinite(n) || n < 1 || n > MAX_CHAIN) {
    return { ok: false, message: `La chaîne principale doit contenir entre 1 et ${MAX_CHAIN} carbones.` };
  }
  const graph: OrganicGraph = {
    carbons: n,
    bonds: [],
    hetero: [],
    principal: spec.principal === 'ol' ? 'ol' : 'aucun',
  };
  for (let i = 0; i < n - 1; i += 1) graph.bonds.push([i, i + 1]);
  const attachments = new Array<number>(n).fill(0);
  const chainBonds = (index: number) => (n === 1 ? 0 : index === 0 || index === n - 1 ? 1 : 2);
  let next = n;
  for (const substituent of spec.substituents) {
    const position = Math.floor(substituent.position);
    if (!Number.isFinite(position) || position < 1 || position > n) {
      return { ok: false, message: `La position ${substituent.position} n'existe pas sur une chaîne de ${n} carbones.` };
    }
    const anchor = position - 1;
    const info = SUBSTITUENTS.find((item) => item.key === substituent.kind);
    if (!info) return { ok: false, message: 'Substituant inconnu.' };
    if (info.hetero) {
      graph.hetero.push({ carbon: anchor, element: info.hetero });
    } else if (info.branched) {
      const center = next;
      next += 1;
      const methylA = next;
      next += 1;
      const methylB = next;
      next += 1;
      graph.bonds.push([anchor, center], [center, methylA], [center, methylB]);
    } else {
      let previous = anchor;
      for (let j = 0; j < info.carbons; j += 1) {
        const carbon = next;
        next += 1;
        graph.bonds.push([previous, carbon]);
        previous = carbon;
      }
    }
    attachments[anchor] += 1;
  }
  if (graph.principal === 'ol') {
    const olPosition = Math.floor(spec.olPosition ?? 1);
    if (!Number.isFinite(olPosition) || olPosition < 1 || olPosition > n) {
      return { ok: false, message: 'Position du groupe -OH invalide.' };
    }
    const anchor = olPosition - 1;
    if (graph.hetero.some((item) => item.carbon === anchor && item.element === 'O')) {
      return { ok: false, message: 'Un seul groupe -OH est pris en charge.' };
    }
    graph.hetero.push({ carbon: anchor, element: 'O' });
    attachments[anchor] += 1;
  }
  for (let i = 0; i < n; i += 1) {
    if (chainBonds(i) + attachments[i] > 4) {
      return {
        ok: false,
        message: `Le carbone ${i + 1} de la chaîne aurait plus de quatre liaisons : structure impossible.`,
      };
    }
  }
  graph.carbons = next;
  return { ok: true, graph };
}

export function molecularFormula(graph: OrganicGraph): string {
  const adj = adjacency(graph);
  const counts: Record<string, number> = { C: graph.carbons, H: 0 };
  for (const hetero of graph.hetero) counts[hetero.element] = (counts[hetero.element] ?? 0) + 1;
  const deg = degrees(graph, adj);
  let hydrogens = 0;
  for (let i = 0; i < graph.carbons; i += 1) hydrogens += Math.max(0, 4 - deg[i]);
  counts.H = hydrogens;
  const order = ['C', 'H', 'Br', 'Cl', 'F', 'I', 'O'];
  const keys = [...order.filter((key) => counts[key]), ...Object.keys(counts).filter((key) => !order.includes(key))];
  return keys
    .map((key) => `${key}${counts[key] > 1 ? counts[key] : ''}`)
    .join('');
}

export function molarMass(graph: OrganicGraph): number {
  const formula = molecularFormula(graph);
  const tokens = formula.match(/[A-Z][a-z]?\d*/g) ?? [];
  let total = 0;
  for (const token of tokens) {
    const match = /^([A-Z][a-z]?)(\d*)$/.exec(token);
    if (!match) continue;
    const symbol = match[1];
    const amount = match[2] ? Number(match[2]) : 1;
    total += (ATOMIC_MASS[symbol] ?? 0) * amount;
  }
  return Math.round(total * 1000) / 1000;
}

function subscript(value: number): string {
  const map = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  return String(value)
    .split('')
    .map((digit) => map[Number(digit)] ?? digit)
    .join('');
}

/** Formule semi-développée de la chaîne principale, ramifications entre parenthèses. */
export function semiDeveloped(graph: OrganicGraph, chain: number[], numbering: { locant: number; carbon: number }[]): string {
  const adj = adjacency(graph);
  const deg = degrees(graph, adj);
  const inChain = new Set(chain);
  const branches = new Map<number, string[]>();
  for (const item of graph.hetero) {
    const label = item.element === 'O' ? 'OH' : item.element;
    const list = branches.get(item.carbon) ?? [];
    list.push(label);
    branches.set(item.carbon, list);
  }
  for (const carbon of chain) {
    for (const neighbour of adj[carbon]) {
      if (inChain.has(neighbour)) continue;
      const info = identifyBranch(adj, neighbour, carbon);
      const text = info ? branchFormula(info.carbons, info.kind) : 'R';
      const list = branches.get(carbon) ?? [];
      list.push(text);
      branches.set(carbon, list);
    }
  }
  const ordered = [...numbering].sort((a, b) => a.locant - b.locant).map((item) => item.carbon);
  return ordered
    .map((carbon) => {
      const hydrogens = Math.max(0, 4 - deg[carbon]);
      const base = hydrogens > 0 ? `CH${subscript(hydrogens)}` : 'C';
      const extra = branches.get(carbon) ?? [];
      if (extra.length === 0) return base;
      return `${base}(${extra.join(', ')})`;
    })
    .join('–');
}

function branchFormula(carbons: number, kind: SubstituentKey): string {
  if (kind === 'isopropyle') return 'CH(CH₃)₂';
  if (kind === 'methyle') return 'CH₃';
  if (kind === 'ethyle') return 'CH₂CH₃';
  if (kind === 'propyle') return 'CH₂CH₂CH₃';
  if (kind === 'butyle') return 'CH₂CH₂CH₂CH₃';
  return `C${subscript(carbons)}H${subscript(2 * carbons + 1)}`;
}

export interface LayoutNode {
  x: number;
  y: number;
  label: string;
  element: string;
  /** Indice du carbone dans le graphe (undefined pour un hétéroatome). */
  carbon?: number;
}

export interface LayoutBond {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface Layout {
  nodes: LayoutNode[];
  bonds: LayoutBond[];
  width: number;
  height: number;
}

/** Représentation topologique simplifiée (chaîne en zigzag, ramifications au-dessus/en dessous). */
export function layoutGraph(graph: OrganicGraph, chain?: number[]): Layout {
  const adj = adjacency(graph);
  const main = chain && chain.length > 0 ? chain : longestChain(adj);
  const inChain = new Set(main);
  const positions = new Map<number, { x: number; y: number }>();
  main.forEach((carbon, index) => {
    positions.set(carbon, { x: 60 + index * 58, y: 100 + (index % 2 === 0 ? 0 : 34) });
  });
  let direction = 1;
  for (const carbon of main) {
    const base = positions.get(carbon);
    if (!base) continue;
    const branches = adj[carbon].filter((neighbour) => !inChain.has(neighbour));
    for (const start of branches) {
      const stack: { node: number; parent: number; depth: number }[] = [{ node: start, parent: carbon, depth: 1 }];
      while (stack.length) {
        const item = stack.pop() as { node: number; parent: number; depth: number };
        if (positions.has(item.node)) continue;
        const anchor = positions.get(item.parent) ?? base;
        positions.set(item.node, {
          x: anchor.x + (item.depth % 2 === 0 ? -18 : 18),
          y: anchor.y + direction * (56 + (item.depth - 1) * 44),
        });
        for (const next of adj[item.node]) {
          if (next !== item.parent) stack.push({ node: next, parent: item.node, depth: item.depth + 1 });
        }
      }
      direction = -direction;
    }
  }
  const nodes: LayoutNode[] = [];
  const heteroPositions = new Map<number, { x: number; y: number }>();
  let heteroIndex = 0;
  for (const item of graph.hetero) {
    const base = positions.get(item.carbon);
    if (!base) continue;
    const offset = 52 + (heteroIndex % 2) * 18;
    const point = { x: base.x + offset, y: base.y + (heteroIndex % 2 === 0 ? -44 : 44) };
    heteroPositions.set(heteroIndex, point);
    nodes.push({ x: point.x, y: point.y, label: item.element === 'O' ? 'OH' : item.element, element: item.element });
    heteroIndex += 1;
  }
  const all = [...positions.values(), ...nodes.map((node) => ({ x: node.x, y: node.y }))];
  const minX = Math.min(...all.map((point) => point.x));
  const minY = Math.min(...all.map((point) => point.y));
  const shiftX = 40 - minX;
  const shiftY = 40 - minY;
  const bonds: LayoutBond[] = [];
  for (const [a, b] of graph.bonds) {
    const pa = positions.get(a);
    const pb = positions.get(b);
    if (!pa || !pb) continue;
    bonds.push({ x1: pa.x + shiftX, y1: pa.y + shiftY, x2: pb.x + shiftX, y2: pb.y + shiftY });
  }
  let index = 0;
  for (const item of graph.hetero) {
    const point = heteroPositions.get(index);
    const base = positions.get(item.carbon);
    index += 1;
    if (!point || !base) continue;
    bonds.push({ x1: base.x + shiftX, y1: base.y + shiftY, x2: point.x + shiftX, y2: point.y + shiftY });
  }
  const carbonNodes: LayoutNode[] = [...positions.entries()].map(([carbon, point]) => ({
    x: point.x + shiftX,
    y: point.y + shiftY,
    label: '',
    element: 'C',
    carbon,
  }));
  const shiftedHetero = nodes.map((node) => ({ ...node, x: node.x + shiftX, y: node.y + shiftY }));
  const width = Math.max(...all.map((point) => point.x + shiftX)) + 60;
  const height = Math.max(...all.map((point) => point.y + shiftY)) + 60;
  return { nodes: [...carbonNodes, ...shiftedHetero], bonds, width, height };
}

export interface StructureReport {
  ok: boolean;
  message?: string;
  name?: string;
  formula?: string;
  molarMass?: number;
  semiDeveloped?: string;
  groups: string[];
  notes: string[];
  graph?: OrganicGraph;
  layout?: Layout;
  mainChain?: number[];
  numbering?: { locant: number; carbon: number }[];
  substituentSummary: string[];
}

const GROUP_LABELS: Record<string, string> = {
  alcane: 'Alcane',
  'halogenoalcane': 'Halogénoalcane',
  alcohol: 'Alcool',
};

/** Analyse complète d'une structure : nom, formule, masse molaire, groupes, schéma. */
export function analyzeStructure(graph: OrganicGraph): StructureReport {
  const naming = nameGraph(graph);
  const adj = adjacency(graph);
  const deg = degrees(graph, adj);
  const groups: string[] = [];
  const halogens = graph.hetero.filter((item) => item.element !== 'O');
  const hasAlcohol = graph.hetero.some((item) => item.element === 'O');
  if (halogens.length > 0) groups.push(GROUP_LABELS['halogenoalcane']);
  if (hasAlcohol) groups.push(GROUP_LABELS.alcohol);
  if (groups.length === 0) groups.push(GROUP_LABELS.alcane);
  const formula = molecularFormula(graph);
  const notes = [...naming.notes];
  if (deg.some((value) => value > 4)) {
    notes.push('Une valence supérieure à 4 a été détectée : structure incohérente.');
  }
  if (!naming.ok) {
    return {
      ok: false,
      message: naming.message,
      formula,
      molarMass: molarMass(graph),
      groups,
      notes,
      graph,
      layout: layoutGraph(graph),
      substituentSummary: [],
    };
  }
  const numbering = naming.numbering ?? [];
  const summary = new Map<string, number[]>();
  for (const item of naming.substituents ?? []) {
    const list = summary.get(item.prefix) ?? [];
    list.push(item.locant);
    summary.set(item.prefix, list);
  }
  const substituentSummary = [...summary.entries()].map(
    ([prefix, locants]) => `${prefix} en position ${[...locants].sort((a, b) => a - b).join(', ')}`,
  );
  return {
    ok: true,
    name: naming.name,
    formula,
    molarMass: molarMass(graph),
    semiDeveloped: semiDeveloped(graph, naming.mainChain ?? [], numbering),
    groups,
    notes,
    graph,
    layout: layoutGraph(graph, naming.mainChain),
    mainChain: naming.mainChain,
    numbering,
    substituentSummary,
  };
}

/** Analyse d'une chaîne construite dans le laboratoire. */
export function analyzeSpec(spec: StructureSpec): StructureReport {
  const built = buildFromSpec(spec);
  if (!built.ok || !built.graph) {
    return {
      ok: false,
      message: built.message,
      groups: [],
      notes: [],
      substituentSummary: [],
    };
  }
  return analyzeStructure(built.graph);
}

const MULTIPLIERS: Record<string, number> = { di: 2, tri: 3, tetra: 4 };

function matchSubstituent(word: string): { kind: SubstituentKey; count: number } | null {
  for (const info of SUBSTITUENTS) {
    if (word === ascii(info.prefix)) return { kind: info.key, count: 1 };
  }
  for (const [mult, count] of Object.entries(MULTIPLIERS)) {
    for (const info of SUBSTITUENTS) {
      if (word === `${mult}${ascii(info.prefix)}`) return { kind: info.key, count };
    }
  }
  return null;
}

const PARENT_RE = /^(.*?)(undec|dodec|meth|eth|prop|but|pent|hex|hept|oct|non|dec)an(e)?$/;

function matchParent(word: string): { carbons: number; rest: string } | null {
  const match = PARENT_RE.exec(word);
  if (!match) return null;
  const stem = match[2];
  const index = STEMS_ASCII.indexOf(stem);
  if (index < 0) return null;
  return { carbons: index + 1, rest: match[1] };
}

export interface NameReport extends StructureReport {
  input?: string;
  preferredName?: string;
  normalizedInput?: string;
}

/** Lecture d'un nom IUPAC : construit la structure puis vérifie le nom préféré. */
export function analyzeName(raw: string): NameReport {
  const empty: NameReport = { ok: false, groups: [], notes: [], substituentSummary: [] };
  const cleaned = ascii(raw)
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\s+/g, '');
  if (!cleaned) return { ...empty, message: 'Saisissez un nom de composé organique.' };

  let body = cleaned;
  let olLocant: number | undefined;
  if (body.endsWith('ol')) {
    body = body.slice(0, -2);
    if (body.endsWith('-')) body = body.slice(0, -1);
    const trailing = /^(.*)-(\d+)$/.exec(body);
    if (trailing) {
      body = trailing[1];
      olLocant = Number(trailing[2]);
    } else {
      olLocant = 1;
    }
  }

  const segments = body.split('-').filter((segment) => segment.length > 0);
  if (segments.length === 0) return { ...empty, message: 'Nom incomplet.', input: raw };

  const substituents: { position: number; kind: SubstituentKey }[] = [];
  let pending: number[] | null = null;
  let parentSegment: string | null = null;

  const applySubstituent = (word: string): string | null => {
    const found = matchSubstituent(word);
    if (!found) return `Substituant inconnu : « ${word} ».`;
    if (!pending) return `Les indices des substituants sont manquants avant « ${word} ».`;
    if (pending.length !== found.count) {
      return `« ${word} » demande ${found.count} indice(s) mais ${pending.length} ont été fournis.`;
    }
    for (const locant of pending) substituents.push({ position: locant, kind: found.kind });
    pending = null;
    return null;
  };

  for (let index = 0; index < segments.length; index += 1) {
    const segment = segments[index];
    const isLast = index === segments.length - 1;
    if (/^\d+(,\d+)*$/.test(segment)) {
      pending = segment.split(',').map(Number);
      continue;
    }
    if (!isLast) {
      const error = applySubstituent(segment);
      if (error) return { ...empty, message: error, input: raw };
      continue;
    }
    parentSegment = segment;
  }

  if (!parentSegment) {
    return { ...empty, message: 'La chaîne principale n’a pas été reconnue.', input: raw };
  }

  const parent = matchParent(parentSegment);
  if (!parent) {
    return {
      ...empty,
      message: `Chaîne principale non reconnue dans « ${parentSegment} ». Exemple attendu : hexane, 2-méthylpentane.`,
      input: raw,
    };
  }
  if (parent.rest) {
    const error = applySubstituent(parent.rest);
    if (error) return { ...empty, message: error, input: raw };
  }
  if (pending) {
    return { ...empty, message: 'Des indices ne sont associés à aucun substituant.', input: raw };
  }
  if (olLocant !== undefined && (olLocant < 1 || olLocant > parent.carbons)) {
    return {
      ...empty,
      message: `L'indice ${olLocant} du groupe -OH dépasse la chaîne de ${parent.carbons} carbones.`,
      input: raw,
    };
  }
  const built = buildFromSpec({
    chain: parent.carbons,
    substituents,
    principal: olLocant !== undefined ? 'ol' : 'aucun',
    olPosition: olLocant ?? 1,
  });
  if (!built.ok || !built.graph) {
    return { ...empty, message: built.message, input: raw };
  }
  const report = analyzeStructure(built.graph);
  const notes = [...report.notes];
  const normalizedInput = cleaned;
  const preferredName = report.name;
  if (preferredName && ascii(preferredName) !== normalizedInput) {
    notes.push(
      `Le nom préféré selon les règles de la chaîne principale la plus longue est « ${preferredName} ».`,
    );
  }
  return {
    ...report,
    input: raw,
    preferredName,
    normalizedInput,
    notes,
  };
}
