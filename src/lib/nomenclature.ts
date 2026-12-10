/**
 * Nomenclature chimique française.
 *
 * Deux niveaux :
 *  1. Un dictionnaire de référence pour les espèces courantes du programme du secondaire
 *     (nom scientifique + nom usuel).
 *  2. Des règles de construction pour les composés binaires, les hydroxydes et les acides
 *     lorsque la formule n'est pas dans le dictionnaire.
 *
 * Les noms renvoyés sont des propositions : l'application affiche toujours la formule exacte
 * à côté du nom, et signale explicitement les cas où la nomenclature automatique est approchée.
 */

export interface SpeciesInfo {
  /** Nom scientifique (nomenclature IUPAC francisée). */
  name: string;
  /** Nom usuel ou commercial, s'il existe. */
  common?: string;
  /** État physique à 25 °C et 1 bar, lorsqu'il est connu. */
  state?: 'solide' | 'liquide' | 'gazeux' | 'aqueux';
  /** Remarque pédagogique courte. */
  note?: string;
  /** Vrai si le nom provient des règles automatiques (et non du dictionnaire). */
  generated?: boolean;
}

const KNOWN: Record<string, SpeciesInfo> = {
  H2: { name: 'dihydrogène', common: 'hydrogène', state: 'gazeux', note: 'Gaz le plus léger, très inflammable.' },
  O2: { name: 'dioxygène', common: 'oxygène', state: 'gazeux', note: 'Environ 21 % de l’air.' },
  O3: { name: 'trioxygène', common: 'ozone', state: 'gazeux' },
  N2: { name: 'diazote', common: 'azote', state: 'gazeux', note: 'Environ 78 % de l’air.' },
  Cl2: { name: 'dichlore', common: 'chlore', state: 'gazeux' },
  F2: { name: 'difluor', common: 'fluor', state: 'gazeux' },
  Br2: { name: 'dibrome', common: 'brome', state: 'liquide' },
  I2: { name: 'diiode', common: 'iode', state: 'solide' },
  H2O: { name: 'eau', common: 'oxyde de dihydrogène', state: 'liquide', note: 'Solvant de référence.' },
  H2O2: { name: 'peroxyde d’hydrogène', common: 'eau oxygénée', state: 'liquide' },
  CO2: { name: 'dioxyde de carbone', common: 'gaz carbonique', state: 'gazeux' },
  CO: { name: 'monoxyde de carbone', state: 'gazeux', note: 'Gaz toxique inodore.' },
  CH4: { name: 'méthane', common: 'gaz naturel', state: 'gazeux' },
  C2H6: { name: 'éthane', state: 'gazeux' },
  C3H8: { name: 'propane', state: 'gazeux' },
  C4H10: { name: 'butane', state: 'gazeux' },
  C2H4: { name: 'éthène', common: 'éthylène', state: 'gazeux' },
  C2H2: { name: 'éthyne', common: 'acétylène', state: 'gazeux' },
  C6H6: { name: 'benzène', state: 'liquide' },
  C2H6O: { name: 'éthanol', common: 'alcool éthylique', state: 'liquide' },
  CH4O: { name: 'méthanol', common: 'alcool méthylique', state: 'liquide' },
  C6H12O6: { name: 'glucose', common: 'sucre de raisin', state: 'solide' },
  C12H22O11: { name: 'saccharose', common: 'sucre de table', state: 'solide' },
  C2H4O2: { name: 'acide éthanoïque', common: 'acide acétique', state: 'liquide' },
  NH3: { name: 'ammoniac', state: 'gazeux' },
  HNO3: { name: 'acide nitrique', state: 'aqueux' },
  H2SO4: { name: 'acide sulfurique', state: 'liquide' },
  H2SO3: { name: 'acide sulfureux', state: 'aqueux' },
  H2CO3: { name: 'acide carbonique', state: 'aqueux' },
  H3PO4: { name: 'acide phosphorique', state: 'aqueux' },
  HCl: { name: 'chlorure d’hydrogène', common: 'acide chlorhydrique en solution', state: 'gazeux' },
  HBr: { name: 'bromure d’hydrogène', state: 'gazeux' },
  HI: { name: 'iodure d’hydrogène', state: 'gazeux' },
  HF: { name: 'fluorure d’hydrogène', state: 'gazeux' },
  H2S: { name: 'sulfure d’hydrogène', common: 'hydrogène sulfuré', state: 'gazeux' },
  NaCl: { name: 'chlorure de sodium', common: 'sel de table', state: 'solide' },
  KCl: { name: 'chlorure de potassium', state: 'solide' },
  CaCl2: { name: 'chlorure de calcium', state: 'solide' },
  NaOH: { name: 'hydroxyde de sodium', common: 'soude', state: 'solide' },
  KOH: { name: 'hydroxyde de potassium', common: 'potasse', state: 'solide' },
  'Ca(OH)2': { name: 'hydroxyde de calcium', common: 'chaux éteinte', state: 'solide' },
  'Mg(OH)2': { name: 'hydroxyde de magnésium', common: 'lait de magnésie', state: 'solide' },
  'Al(OH)3': { name: 'hydroxyde d’aluminium', state: 'solide' },
  CaCO3: { name: 'carbonate de calcium', common: 'calcaire, craie, marbre', state: 'solide' },
  Na2CO3: { name: 'carbonate de sodium', common: 'cristaux de soude', state: 'solide' },
  NaHCO3: { name: 'hydrogénocarbonate de sodium', common: 'bicarbonate de soude', state: 'solide' },
  CuSO4: { name: 'sulfate de cuivre(II)', state: 'solide' },
  'CuSO4·5H2O': { name: 'sulfate de cuivre(II) pentahydraté', common: 'vitriol bleu', state: 'solide' },
  FeSO4: { name: 'sulfate de fer(II)', state: 'solide' },
  ZnSO4: { name: 'sulfate de zinc', state: 'solide' },
  Na2SO4: { name: 'sulfate de sodium', state: 'solide' },
  BaSO4: { name: 'sulfate de baryum', state: 'solide' },
  MgSO4: { name: 'sulfate de magnésium', common: 'sel d’Epsom', state: 'solide' },
  CaSO4: { name: 'sulfate de calcium', common: 'gypse', state: 'solide' },
  AgNO3: { name: 'nitrate d’argent', state: 'solide' },
  KNO3: { name: 'nitrate de potassium', common: 'salpêtre', state: 'solide' },
  NaNO3: { name: 'nitrate de sodium', state: 'solide' },
  'Cu(NO3)2': { name: 'nitrate de cuivre(II)', state: 'solide' },
  KMnO4: { name: 'permanganate de potassium', state: 'solide' },
  K2Cr2O7: { name: 'dichromate de potassium', state: 'solide' },
  MnO2: { name: 'dioxyde de manganèse', state: 'solide' },
  Fe2O3: { name: 'oxyde de fer(III)', common: 'rouille', state: 'solide' },
  Fe3O4: { name: 'oxyde de fer(II,III)', common: 'magnétite', state: 'solide' },
  FeO: { name: 'oxyde de fer(II)', state: 'solide' },
  Al2O3: { name: 'oxyde d’aluminium', common: 'alumine', state: 'solide' },
  SiO2: { name: 'dioxyde de silicium', common: 'silice, quartz, sable', state: 'solide' },
  CaO: { name: 'oxyde de calcium', common: 'chaux vive', state: 'solide' },
  MgO: { name: 'oxyde de magnésium', common: 'magnésie', state: 'solide' },
  ZnO: { name: 'oxyde de zinc', state: 'solide' },
  CuO: { name: 'oxyde de cuivre(II)', state: 'solide' },
  Cu2O: { name: 'oxyde de cuivre(I)', state: 'solide' },
  SO2: { name: 'dioxyde de soufre', state: 'gazeux' },
  SO3: { name: 'trioxyde de soufre', state: 'gazeux' },
  NO: { name: 'monoxyde d’azote', state: 'gazeux' },
  NO2: { name: 'dioxyde d’azote', state: 'gazeux' },
  N2O: { name: 'protoxyde d’azote', common: 'gaz hilarant', state: 'gazeux' },
  NH4Cl: { name: 'chlorure d’ammonium', state: 'solide' },
  '(NH4)2SO4': { name: 'sulfate d’ammonium', state: 'solide' },
  NH4NO3: { name: 'nitrate d’ammonium', state: 'solide' },
  'Ca3(PO4)2': { name: 'phosphate de calcium', state: 'solide' },
  Na3PO4: { name: 'phosphate de sodium', state: 'solide' },
  AgCl: { name: 'chlorure d’argent', state: 'solide' },
  PbI2: { name: 'iodure de plomb(II)', state: 'solide' },
  KI: { name: 'iodure de potassium', state: 'solide' },
  NaI: { name: 'iodure de sodium', state: 'solide' },
  FeCl3: { name: 'chlorure de fer(III)', state: 'solide' },
  FeCl2: { name: 'chlorure de fer(II)', state: 'solide' },
  CuCl2: { name: 'chlorure de cuivre(II)', state: 'solide' },
  HgO: { name: 'oxyde de mercure(II)', state: 'solide' },
  K2SO4: { name: 'sulfate de potassium', state: 'solide' },
  'Al2(SO4)3': { name: 'sulfate d’aluminium', state: 'solide' },
  CaC2: { name: 'carbure de calcium', state: 'solide' },
  FeS: { name: 'sulfure de fer(II)', state: 'solide' },
  ZnS: { name: 'sulfure de zinc', common: 'blende', state: 'solide' },
  PbS: { name: 'sulfure de plomb(II)', common: 'galène', state: 'solide' },
  Na: { name: 'sodium', state: 'solide' },
  K: { name: 'potassium', state: 'solide' },
  Fe: { name: 'fer', state: 'solide' },
  Cu: { name: 'cuivre', state: 'solide' },
  Zn: { name: 'zinc', state: 'solide' },
  Al: { name: 'aluminium', state: 'solide' },
  Mg: { name: 'magnésium', state: 'solide' },
  Ca: { name: 'calcium', state: 'solide' },
  Ag: { name: 'argent', state: 'solide' },
  Au: { name: 'or', state: 'solide' },
  Pb: { name: 'plomb', state: 'solide' },
  Hg: { name: 'mercure', state: 'liquide' },
  S: { name: 'soufre', state: 'solide' },
  C: { name: 'carbone', common: 'graphite, diamant', state: 'solide' },
  P: { name: 'phosphore', state: 'solide' },
};

const ANION_ROOTS: Record<string, string> = {
  F: 'fluorure',
  Cl: 'chlorure',
  Br: 'bromure',
  I: 'iodure',
  O: 'oxyde',
  S: 'sulfure',
  Se: 'séléniture',
  N: 'nitrure',
  P: 'phosphure',
  C: 'carbure',
  H: 'hydrure',
  Si: 'siliciure',
};

const METALS = new Set([
  'Li', 'Na', 'K', 'Rb', 'Cs', 'Fr', 'Be', 'Mg', 'Ca', 'Sr', 'Ba', 'Ra',
  'Al', 'Ga', 'In', 'Sn', 'Tl', 'Pb', 'Bi', 'Zn', 'Cd', 'Hg', 'Fe', 'Co',
  'Ni', 'Cu', 'Ag', 'Au', 'Mn', 'Cr', 'Ti', 'Zr', 'Mo', 'W', 'Pt', 'Pd',
]);

/**
 * Nom français d'une espèce chimique à partir de sa formule.
 * Renvoie toujours un objet : le nom est soit celui du dictionnaire, soit construit par règles.
 */
export function describeSpecies(formula: string, counts?: Record<string, number>): SpeciesInfo {
  const direct = KNOWN[formula];
  if (direct) return direct;

  const symbols = Object.keys(counts ?? {});
  if (symbols.length === 0) {
    return { name: `composé de formule ${formula}`, generated: true };
  }

  // Corps simple : un seul élément.
  if (symbols.length === 1) {
    const sym = symbols[0];
    const n = counts?.[sym] ?? 1;
    if (n === 1) {
      return { name: KNOWN[sym]?.name ?? sym, generated: true };
    }
    return { name: `${KNOWN[sym]?.name ?? sym} (${formula})`, generated: true };
  }

  // Hydroxyde : M(OH)n
  const hydroxide = /^([A-Z][a-z]?)\(OH\)(\d*)$/.exec(formula);
  if (hydroxide) {
    const metal = KNOWN[hydroxide[1]]?.name ?? hydroxide[1];
    return { name: `hydroxyde de ${metal.toLowerCase()}`, generated: true };
  }

  // Composé binaire métal + non-métal : chlorure de sodium, oxyde de calcium…
  if (symbols.length === 2) {
    const [a, b] = symbols;
    const metal = METALS.has(a) ? a : METALS.has(b) ? b : null;
    const nonMetal = metal === a ? b : a;
    if (metal && ANION_ROOTS[nonMetal]) {
      const metalName = KNOWN[metal]?.name ?? metal;
      return {
        name: `${ANION_ROOTS[nonMetal]} de ${metalName.toLowerCase()}`,
        generated: true,
        note: 'Nom construit par les règles de nomenclature binaire : la valence du métal n’est pas déterminée automatiquement.',
      };
    }
  }

  // Acide ternaire H–non-métal–O : nom approché.
  if (symbols.includes('H') && symbols.includes('O') && symbols.length >= 3) {
    return {
      name: `acide de formule ${formula}`,
      generated: true,
      note: 'Oxiacide non répertorié dans la base locale : le nom exact dépend du degré d’oxydation.',
    };
  }

  const names = symbols.map((s) => KNOWN[s]?.name ?? s).join(', ');
  return {
    name: `composé contenant ${names}`,
    generated: true,
    note: 'Espèce non répertoriée : la formule est affichée telle quelle pour éviter toute erreur de nomenclature.',
  };
}

/** État physique affiché en français, avec abréviation entre parenthèses. */
export function stateLabel(state?: SpeciesInfo['state']): string {
  switch (state) {
    case 'solide':
      return 'Solide (s)';
    case 'liquide':
      return 'Liquide (ℓ)';
    case 'gazeux':
      return 'Gaz (g)';
    case 'aqueux':
      return 'Aqueux (aq)';
    default:
      return 'Non déterminé';
  }
}
