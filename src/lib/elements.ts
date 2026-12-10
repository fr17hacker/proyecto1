/**
 * Base de données des 118 éléments chimiques.
 *
 * Sources :
 *  - Masses atomiques : masses atomiques relatives standard (IUPAC, tableau périodique 2021).
 *    Pour les éléments sans isotope stable, la masse du radio-isotope le plus stable est indiquée
 *    entre parenthèses dans la nomenclature officielle ; elle est stockée ici comme valeur numérique.
 *  - Familles chimiques : classification périodique usuelle (blocs s, p, d, f).
 *  - Configurations électroniques : état fondamental de l'atome neutre, calculées par règle de
 *    Klechkowski (ordre de remplissage) puis corrigées par la liste des exceptions connues.
 *
 * Les données sont embarquées dans l'application : le tableau périodique fonctionne hors ligne.
 */

export type FamilyKey =
  | 'alcalin'
  | 'alcalino-terreux'
  | 'transition'
  | 'post-transition'
  | 'metalloide'
  | 'non-metal'
  | 'halogene'
  | 'gaz-noble'
  | 'lanthanide'
  | 'actinide';

export const FAMILIES: Record<FamilyKey, { label: string; color: string }> = {
  alcalin: { label: 'Métal alcalin', color: '#f97362' },
  'alcalino-terreux': { label: 'Métal alcalino-terreux', color: '#f59e0b' },
  transition: { label: 'Métal de transition', color: '#f7c948' },
  'post-transition': { label: 'Métal pauvre', color: '#8fbf6a' },
  metalloide: { label: 'Métalloïde', color: '#3fbfa0' },
  'non-metal': { label: 'Non-métal', color: '#4aa8e0' },
  halogene: { label: 'Halogène', color: '#7b8cf5' },
  'gaz-noble': { label: 'Gaz noble', color: '#b076e8' },
  lanthanide: { label: 'Lanthanide', color: '#e07fb8' },
  actinide: { label: 'Actinide', color: '#d9648c' },
};

export interface ChemicalElement {
  z: number;
  symbol: string;
  name: string;
  mass: number;
  group: number;
  period: number;
  family: FamilyKey;
  familyLabel: string;
  color: string;
  electronConfig: string;
  electronConfigShort: string;
  shellElectrons: number[];
  neutrons: number;
  state: 'solide' | 'liquide' | 'gazeux' | 'inconnu';
  block: 's' | 'p' | 'd' | 'f';
  /** Ligne de la grille du tableau périodique (les lanthanides/actinides sont détachés). */
  gridRow: number;
  gridColumn: number;
  synthetic: boolean;
}

/** z|symbole|nom français|masse atomique|groupe|période|famille */
const RAW = `1|H|Hydrogène|1.008|1|1|non-metal
2|He|Hélium|4.0026|18|1|gaz-noble
3|Li|Lithium|6.94|1|2|alcalin
4|Be|Béryllium|9.0122|2|2|alcalino-terreux
5|B|Bore|10.81|13|2|metalloide
6|C|Carbone|12.011|14|2|non-metal
7|N|Azote|14.007|15|2|non-metal
8|O|Oxygène|15.999|16|2|non-metal
9|F|Fluor|18.998|17|2|halogene
10|Ne|Néon|20.18|18|2|gaz-noble
11|Na|Sodium|22.99|1|3|alcalin
12|Mg|Magnésium|24.305|2|3|alcalino-terreux
13|Al|Aluminium|26.982|13|3|post-transition
14|Si|Silicium|28.085|14|3|metalloide
15|P|Phosphore|30.974|15|3|non-metal
16|S|Soufre|32.06|16|3|non-metal
17|Cl|Chlore|35.45|17|3|halogene
18|Ar|Argon|39.948|18|3|gaz-noble
19|K|Potassium|39.098|1|4|alcalin
20|Ca|Calcium|40.078|2|4|alcalino-terreux
21|Sc|Scandium|44.956|3|4|transition
22|Ti|Titane|47.867|4|4|transition
23|V|Vanadium|50.942|5|4|transition
24|Cr|Chrome|51.996|6|4|transition
25|Mn|Manganèse|54.938|7|4|transition
26|Fe|Fer|55.845|8|4|transition
27|Co|Cobalt|58.933|9|4|transition
28|Ni|Nickel|58.693|10|4|transition
29|Cu|Cuivre|63.546|11|4|transition
30|Zn|Zinc|65.38|12|4|transition
31|Ga|Gallium|69.723|13|4|post-transition
32|Ge|Germanium|72.63|14|4|metalloide
33|As|Arsenic|74.922|15|4|metalloide
34|Se|Sélénium|78.971|16|4|non-metal
35|Br|Brome|79.904|17|4|halogene
36|Kr|Krypton|83.798|18|4|gaz-noble
37|Rb|Rubidium|85.468|1|5|alcalin
38|Sr|Strontium|87.62|2|5|alcalino-terreux
39|Y|Yttrium|88.906|3|5|transition
40|Zr|Zirconium|91.224|4|5|transition
41|Nb|Niobium|92.906|5|5|transition
42|Mo|Molybdène|95.95|6|5|transition
43|Tc|Technétium|98|7|5|transition
44|Ru|Ruthénium|101.07|8|5|transition
45|Rh|Rhodium|102.91|9|5|transition
46|Pd|Palladium|106.42|10|5|transition
47|Ag|Argent|107.87|11|5|transition
48|Cd|Cadmium|112.41|12|5|transition
49|In|Indium|114.82|13|5|post-transition
50|Sn|Étain|118.71|14|5|post-transition
51|Sb|Antimoine|121.76|15|5|metalloide
52|Te|Tellure|127.6|16|5|metalloide
53|I|Iode|126.9|17|5|halogene
54|Xe|Xénon|131.29|18|5|gaz-noble
55|Cs|Césium|132.91|1|6|alcalin
56|Ba|Baryum|137.33|2|6|alcalino-terreux
57|La|Lanthane|138.91|3|6|lanthanide
58|Ce|Cérium|140.12|3|6|lanthanide
59|Pr|Praséodyme|140.91|3|6|lanthanide
60|Nd|Néodyme|144.24|3|6|lanthanide
61|Pm|Prométhium|145|3|6|lanthanide
62|Sm|Samarium|150.36|3|6|lanthanide
63|Eu|Europium|151.96|3|6|lanthanide
64|Gd|Gadolinium|157.25|3|6|lanthanide
65|Tb|Terbium|158.93|3|6|lanthanide
66|Dy|Dysprosium|162.5|3|6|lanthanide
67|Ho|Holmium|164.93|3|6|lanthanide
68|Er|Erbium|167.26|3|6|lanthanide
69|Tm|Thulium|168.93|3|6|lanthanide
70|Yb|Ytterbium|173.05|3|6|lanthanide
71|Lu|Lutécium|174.97|3|6|lanthanide
72|Hf|Hafnium|178.49|4|6|transition
73|Ta|Tantale|180.95|5|6|transition
74|W|Tungstène|183.84|6|6|transition
75|Re|Rhénium|186.21|7|6|transition
76|Os|Osmium|190.23|8|6|transition
77|Ir|Iridium|192.22|9|6|transition
78|Pt|Platine|195.08|10|6|transition
79|Au|Or|196.97|11|6|transition
80|Hg|Mercure|200.59|12|6|transition
81|Tl|Thallium|204.38|13|6|post-transition
82|Pb|Plomb|207.2|14|6|post-transition
83|Bi|Bismuth|208.98|15|6|post-transition
84|Po|Polonium|209|16|6|metalloide
85|At|Astate|210|17|6|halogene
86|Rn|Radon|222|18|6|gaz-noble
87|Fr|Francium|223|1|7|alcalin
88|Ra|Radium|226|2|7|alcalino-terreux
89|Ac|Actinium|227|3|7|actinide
90|Th|Thorium|232.04|3|7|actinide
91|Pa|Protactinium|231.04|3|7|actinide
92|U|Uranium|238.03|3|7|actinide
93|Np|Neptunium|237|3|7|actinide
94|Pu|Plutonium|244|3|7|actinide
95|Am|Américium|243|3|7|actinide
96|Cm|Curium|247|3|7|actinide
97|Bk|Berkélium|247|3|7|actinide
98|Cf|Californium|251|3|7|actinide
99|Es|Einsteinium|252|3|7|actinide
100|Fm|Fermium|257|3|7|actinide
101|Md|Mendélévium|258|3|7|actinide
102|No|Nobélium|259|3|7|actinide
103|Lr|Lawrencium|266|3|7|actinide
104|Rf|Rutherfordium|267|4|7|transition
105|Db|Dubnium|268|5|7|transition
106|Sg|Seaborgium|269|6|7|transition
107|Bh|Bohrium|270|7|7|transition
108|Hs|Hassium|269|8|7|transition
109|Mt|Meitnerium|278|9|7|transition
110|Ds|Darmstadtium|281|10|7|transition
111|Rg|Roentgenium|282|11|7|transition
112|Cn|Copernicium|285|12|7|transition
113|Nh|Nihonium|286|13|7|post-transition
114|Fl|Flérovium|289|14|7|post-transition
115|Mc|Moscovium|290|15|7|post-transition
116|Lv|Livermorium|293|16|7|post-transition
117|Ts|Tennesse|294|17|7|halogene
118|Og|Oganesson|294|18|7|gaz-noble`;

/** Ordre de remplissage de Klechkowski : sous-couche -> nombre maximal d'électrons. */
const AUFBAU: Array<[string, number, number, number]> = [
  // [sous-couche, n, l, capacité]
  ['1s', 1, 0, 2],
  ['2s', 2, 0, 2],
  ['2p', 2, 1, 6],
  ['3s', 3, 0, 2],
  ['3p', 3, 1, 6],
  ['4s', 4, 0, 2],
  ['3d', 3, 2, 10],
  ['4p', 4, 1, 6],
  ['5s', 5, 0, 2],
  ['4d', 4, 2, 10],
  ['5p', 5, 1, 6],
  ['6s', 6, 0, 2],
  ['4f', 4, 3, 14],
  ['5d', 5, 2, 10],
  ['6p', 6, 1, 6],
  ['7s', 7, 0, 2],
  ['5f', 5, 3, 14],
  ['6d', 6, 2, 10],
  ['7p', 7, 1, 6],
];

/** Exceptions à la règle de Klechkowski (configurations expérimentales de l'état fondamental). */
const CONFIG_EXCEPTIONS: Record<string, Record<string, number>> = {
  Cr: { '3d': 5, '4s': 1 },
  Cu: { '3d': 10, '4s': 1 },
  Nb: { '4d': 4, '5s': 1 },
  Mo: { '4d': 5, '5s': 1 },
  Ru: { '4d': 7, '5s': 1 },
  Rh: { '4d': 8, '5s': 1 },
  Pd: { '4d': 10, '5s': 0 },
  Ag: { '4d': 10, '5s': 1 },
  La: { '4f': 0, '5d': 1 },
  Ce: { '4f': 1, '5d': 1 },
  Gd: { '4f': 7, '5d': 1 },
  Pt: { '5d': 9, '6s': 1 },
  Au: { '5d': 10, '6s': 1 },
  Ac: { '5f': 0, '6d': 1 },
  Th: { '5f': 0, '6d': 2 },
  Pa: { '5f': 2, '6d': 1 },
  U: { '5f': 3, '6d': 1 },
  Np: { '5f': 4, '6d': 1 },
  Cm: { '5f': 7, '6d': 1 },
  Lr: { '5f': 14, '6d': 0, '7p': 1 },
};

const NOBLE_GASES = [2, 10, 18, 36, 54, 86, 118];
const GASEOUS = new Set([1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86, 118]);
const LIQUID = new Set([35, 80]);

interface Subshell {
  label: string;
  n: number;
  l: number;
  electrons: number;
}

function fillSubshells(z: number): Subshell[] {
  let remaining = z;
  const subs: Subshell[] = [];
  for (const [label, n, l, cap] of AUFBAU) {
    if (remaining <= 0) break;
    const electrons = Math.min(cap, remaining);
    subs.push({ label, n, l, electrons });
    remaining -= electrons;
  }
  return subs;
}

function applyException(symbol: string, subs: Subshell[]): Subshell[] {
  const override = CONFIG_EXCEPTIONS[symbol];
  if (!override) return subs;
  const map = new Map(subs.map((s) => [s.label, s]));
  for (const [label, electrons] of Object.entries(override)) {
    const existing = map.get(label);
    if (existing) {
      existing.electrons = electrons;
    } else {
      const n = Number(label[0]);
      const l = { s: 0, p: 1, d: 2, f: 3 }[label[1] as 's' | 'p' | 'd' | 'f'];
      map.set(label, { label, n, l, electrons });
    }
  }
  return [...map.values()];
}

function sortSubshells(subs: Subshell[]): Subshell[] {
  return subs
    .filter((s) => s.electrons > 0)
    .sort((a, b) => a.n - b.n || a.l - b.l);
}

function configToString(subs: Subshell[]): string {
  return subs.map((s) => `${s.label}${s.electrons}`).join(' ');
}

function shortConfig(_symbol: string, z: number, subs: Subshell[]): string {
  const core = [...NOBLE_GASES].reverse().find((n) => n < z);
  if (!core) return configToString(subs);
  const coreElement = ELEMENTS_RAW.find((e) => e.z === core);
  const coreSubs = sortSubshells(applyException(coreElement?.symbol ?? '', fillSubshells(core)));
  const remaining = subs.map((s) => ({ ...s }));
  for (const cs of coreSubs) {
    const target = remaining.find((s) => s.label === cs.label);
    if (target) target.electrons -= cs.electrons;
  }
  const rest = sortSubshells(remaining);
  const prefix = `[${coreElement?.symbol ?? '?'}]`;
  return rest.length ? `${prefix} ${configToString(rest)}` : prefix;
}

function shellDistribution(subs: Subshell[]): number[] {
  const shells: number[] = [];
  for (const s of subs) {
    shells[s.n - 1] = (shells[s.n - 1] ?? 0) + s.electrons;
  }
  return shells.map((v) => v ?? 0);
}

function blockOf(group: number, _period: number, z: number): 's' | 'p' | 'd' | 'f' {
  if ((z >= 57 && z <= 71) || (z >= 89 && z <= 103)) return 'f';
  if (group <= 2) return 's';
  if (group >= 13) return 'p';
  return 'd';
}

interface RawRow {
  z: number;
  symbol: string;
  name: string;
  mass: number;
  group: number;
  period: number;
  family: FamilyKey;
}

const ELEMENTS_RAW: RawRow[] = RAW.split('\n').map((line) => {
  const [z, symbol, name, mass, group, period, family] = line.split('|');
  return {
    z: Number(z),
    symbol,
    name,
    mass: Number(mass),
    group: Number(group),
    period: Number(period),
    family: family as FamilyKey,
  };
});

function gridPosition(row: RawRow): { gridRow: number; gridColumn: number } {
  if (row.family === 'lanthanide') return { gridRow: 9, gridColumn: row.z - 57 + 3 };
  if (row.family === 'actinide') return { gridRow: 10, gridColumn: row.z - 89 + 3 };
  return { gridRow: row.period, gridColumn: row.group };
}

export const ELEMENTS: ChemicalElement[] = ELEMENTS_RAW.map((row) => {
  const subs = sortSubshells(applyException(row.symbol, fillSubshells(row.z)));
  const { gridRow, gridColumn } = gridPosition(row);
  return {
    ...row,
    familyLabel: FAMILIES[row.family].label,
    color: FAMILIES[row.family].color,
    electronConfig: configToString(subs),
    electronConfigShort: shortConfig(row.symbol, row.z, subs),
    shellElectrons: shellDistribution(subs),
    neutrons: Math.round(row.mass) - row.z,
    state: GASEOUS.has(row.z) ? 'gazeux' : LIQUID.has(row.z) ? 'liquide' : row.z >= 104 ? 'inconnu' : 'solide',
    block: blockOf(row.group, row.period, row.z),
    gridRow,
    gridColumn,
    synthetic: row.z >= 95 || [43, 61, 87, 88, 89, 90, 91, 92, 93, 94].includes(row.z),
  };
});

const BY_SYMBOL = new Map(ELEMENTS.map((e) => [e.symbol, e]));
const BY_Z = new Map(ELEMENTS.map((e) => [e.z, e]));

export function getElement(symbol: string): ChemicalElement | undefined {
  return BY_SYMBOL.get(symbol);
}

export function getElementByZ(z: number): ChemicalElement | undefined {
  return BY_Z.get(z);
}

/** Masse atomique relative standard, ou `undefined` si le symbole est inconnu. */
export function atomicMass(symbol: string): number | undefined {
  return BY_SYMBOL.get(symbol)?.mass;
}

/** Nom français d'un élément à partir de son symbole. */
export function elementName(symbol: string): string {
  return BY_SYMBOL.get(symbol)?.name ?? symbol;
}

export function isElementSymbol(symbol: string): boolean {
  return BY_SYMBOL.has(symbol);
}

/** Couleur conventionnelle (type CPK) utilisée par les visualisations moléculaires. */
export const ATOM_COLORS: Record<string, string> = {
  H: '#f4f4f5',
  He: '#d9f2ec',
  Li: '#c8a2f0',
  B: '#f6a97a',
  C: '#3f4653',
  N: '#4a7df5',
  O: '#ef4444',
  F: '#7ad17a',
  Na: '#a855f7',
  Mg: '#7dd3a0',
  Al: '#b9c2cf',
  Si: '#e0b080',
  P: '#f28b30',
  S: '#e8c33c',
  Cl: '#4ade80',
  K: '#8b5cf6',
  Ca: '#9ae6b4',
  Fe: '#e07b39',
  Cu: '#c2703a',
  Zn: '#a0aec0',
  Br: '#a0522d',
  Ag: '#c0c7d1',
  I: '#8b5cf6',
  Ba: '#86efac',
  Pb: '#7c8798',
};

export function atomColor(symbol: string): string {
  return ATOM_COLORS[symbol] ?? '#94a3b8';
}

/** Rayon de van der Waals approché (Å) pour l'affichage 3D. */
export const ATOM_RADII: Record<string, number> = {
  H: 0.31, He: 0.28, Li: 1.28, Be: 0.96, B: 0.84, C: 0.76, N: 0.71, O: 0.66, F: 0.57,
  Na: 1.66, Mg: 1.41, Al: 1.21, Si: 1.11, P: 1.07, S: 1.05, Cl: 1.02, K: 2.03, Ca: 1.76,
  Fe: 1.32, Cu: 1.32, Zn: 1.22, Br: 1.2, Ag: 1.45, I: 1.39, Ba: 2.15, Pb: 1.46, Mn: 1.39,
  Cr: 1.39, Ni: 1.24, Co: 1.26, Ti: 1.6, Sn: 1.39, N2: 0.71,
};

export function atomRadius(symbol: string): number {
  return ATOM_RADII[symbol] ?? 1.1;
}
