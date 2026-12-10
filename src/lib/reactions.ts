/**
 * Bibliothèque de réactions chimiques d'exemple.
 * Chaque entrée est une équation vérifiée qui peut être chargée en un clic dans les modules
 * d'analyse, d'équilibrage et de stœchiométrie.
 */

export type ReactionCategory =
  | 'synthese'
  | 'combustion'
  | 'decomposition'
  | 'acide-base'
  | 'oxydoreduction'
  | 'precipitation'
  | 'organique';

export const CATEGORY_LABELS: Record<ReactionCategory, string> = {
  synthese: 'Synthèse',
  combustion: 'Combustion',
  decomposition: 'Décomposition',
  'acide-base': 'Acide–base',
  oxydoreduction: 'Oxydoréduction',
  precipitation: 'Précipitation',
  organique: 'Chimie organique',
};

export interface ReactionExample {
  id: string;
  title: string;
  equation: string;
  category: ReactionCategory;
  level: 'Collège' | 'Lycée';
  description: string;
  /** Équation équilibrée fournie à titre de comparaison pédagogique. */
  balanced: string;
}

export const REACTION_EXAMPLES: ReactionExample[] = [
  {
    id: 'water-synthesis',
    title: 'Synthèse de l’eau',
    equation: 'H2 + O2 → H2O',
    category: 'synthese',
    level: 'Collège',
    description: 'Réaction entre le dihydrogène et le dioxygène : elle libère beaucoup d’énergie.',
    balanced: '2 H2 + O2 → 2 H2O',
  },
  {
    id: 'methane-combustion',
    title: 'Combustion complète du méthane',
    equation: 'CH4 + O2 → CO2 + H2O',
    category: 'combustion',
    level: 'Collège',
    description: 'Combustion du gaz naturel : elle produit du dioxyde de carbone et de l’eau.',
    balanced: 'CH4 + 2 O2 → CO2 + 2 H2O',
  },
  {
    id: 'propane-combustion',
    title: 'Combustion du propane',
    equation: 'C3H8 + O2 → CO2 + H2O',
    category: 'combustion',
    level: 'Lycée',
    description: 'Combustion d’un alcane à trois carbones, utilisée dans les bouteilles de gaz.',
    balanced: 'C3H8 + 5 O2 → 3 CO2 + 4 H2O',
  },
  {
    id: 'butane-combustion',
    title: 'Combustion du butane',
    equation: 'C4H10 + O2 → CO2 + H2O',
    category: 'combustion',
    level: 'Lycée',
    description: 'Les briquets utilisent du butane ; la combustion est très exothermique.',
    balanced: '2 C4H10 + 13 O2 → 8 CO2 + 10 H2O',
  },
  {
    id: 'carbon-monoxide',
    title: 'Oxydation du carbone (combustion incomplète)',
    equation: 'C + O2 → CO',
    category: 'combustion',
    level: 'Collège',
    description: 'Combustion incomplète du carbone, productrice de monoxyde de carbone toxique.',
    balanced: '2 C + O2 → 2 CO',
  },
  {
    id: 'iron-rust',
    title: 'Formation de la rouille',
    equation: 'Fe + O2 → Fe2O3',
    category: 'oxydoreduction',
    level: 'Lycée',
    description: 'Oxydation du fer par le dioxygène de l’air en présence d’humidité.',
    balanced: '4 Fe + 3 O2 → 2 Fe2O3',
  },
  {
    id: 'aluminium-oxide',
    title: 'Oxydation de l’aluminium',
    equation: 'Al + O2 → Al2O3',
    category: 'oxydoreduction',
    level: 'Collège',
    description: 'Couche protectrice d’alumine qui rend l’aluminium résistant à la corrosion.',
    balanced: '4 Al + 3 O2 → 2 Al2O3',
  },
  {
    id: 'hydrogen-chloride',
    title: 'Synthèse du chlorure d’hydrogène',
    equation: 'H2 + Cl2 → HCl',
    category: 'synthese',
    level: 'Collège',
    description: 'Réaction photochimique entre dihydrogène et dichlore.',
    balanced: 'H2 + Cl2 → 2 HCl',
  },
  {
    id: 'ammonia-synthesis',
    title: 'Synthèse de l’ammoniac (procédé Haber)',
    equation: 'N2 + H2 → NH3',
    category: 'synthese',
    level: 'Lycée',
    description: 'Procédé industriel majeur pour les engrais, sous haute pression et catalyseur.',
    balanced: 'N2 + 3 H2 → 2 NH3',
  },
  {
    id: 'water-electrolysis',
    title: 'Électrolyse de l’eau',
    equation: 'H2O → H2 + O2',
    category: 'decomposition',
    level: 'Lycée',
    description: 'Décomposition de l’eau par le courant électrique : deux volumes de dihydrogène pour un volume de dioxygène.',
    balanced: '2 H2O → 2 H2 + O2',
  },
  {
    id: 'limestone-decomposition',
    title: 'Décomposition du calcaire',
    equation: 'CaCO3 → CaO + CO2',
    category: 'decomposition',
    level: 'Lycée',
    description: 'Calcination du calcaire dans les fours à chaux (environ 900 °C).',
    balanced: 'CaCO3 → CaO + CO2',
  },
  {
    id: 'hydrogen-peroxide',
    title: 'Dismutation de l’eau oxygénée',
    equation: 'H2O2 → H2O + O2',
    category: 'decomposition',
    level: 'Lycée',
    description: 'Décomposition catalysée par le dioxyde de manganèse, utilisée pour produire du dioxygène.',
    balanced: '2 H2O2 → 2 H2O + O2',
  },
  {
    id: 'acid-carbonate',
    title: 'Acide chlorhydrique et calcaire',
    equation: 'HCl + CaCO3 → CaCl2 + H2O + CO2',
    category: 'acide-base',
    level: 'Lycée',
    description: 'Test caractéristique du dioxyde de carbone : il trouble l’eau de chaux.',
    balanced: '2 HCl + CaCO3 → CaCl2 + H2O + CO2',
  },
  {
    id: 'neutralisation',
    title: 'Neutralisation acide–base',
    equation: 'HCl + NaOH → NaCl + H2O',
    category: 'acide-base',
    level: 'Lycée',
    description: 'Réaction entre un acide fort et une base forte : le pH final est proche de 7.',
    balanced: 'HCl + NaOH → NaCl + H2O',
  },
  {
    id: 'sulfuric-neutralisation',
    title: 'Acide sulfurique et soude',
    equation: 'H2SO4 + NaOH → Na2SO4 + H2O',
    category: 'acide-base',
    level: 'Lycée',
    description: 'Neutralisation d’un diacide : il faut deux équivalents de base.',
    balanced: 'H2SO4 + 2 NaOH → Na2SO4 + 2 H2O',
  },
  {
    id: 'ammonia-acid',
    title: 'Ammoniac et acide chlorhydrique',
    equation: 'NH3 + HCl → NH4Cl',
    category: 'acide-base',
    level: 'Lycée',
    description: 'Formation d’un sel d’ammonium, visible sous forme de fumée blanche.',
    balanced: 'NH3 + HCl → NH4Cl',
  },
  {
    id: 'silver-chloride',
    title: 'Précipitation du chlorure d’argent',
    equation: 'AgNO3 + NaCl → AgCl + NaNO3',
    category: 'precipitation',
    level: 'Lycée',
    description: 'Test caractéristique des ions chlorure : précipité blanc qui noircit à la lumière.',
    balanced: 'AgNO3 + NaCl → AgCl + NaNO3',
  },
  {
    id: 'barium-sulfate',
    title: 'Précipitation du sulfate de baryum',
    equation: 'BaCl2 + Na2SO4 → BaSO4 + NaCl',
    category: 'precipitation',
    level: 'Lycée',
    description: 'Test caractéristique des ions sulfate : précipité blanc.',
    balanced: 'BaCl2 + Na2SO4 → BaSO4 + 2 NaCl',
  },
  {
    id: 'lead-iodide',
    title: 'Précipité jaune d’iodure de plomb',
    equation: 'Pb(NO3)2 + KI → PbI2 + KNO3',
    category: 'precipitation',
    level: 'Lycée',
    description: 'Précipité jaune caractéristique des ions iodure.',
    balanced: 'Pb(NO3)2 + 2 KI → PbI2 + 2 KNO3',
  },
  {
    id: 'copper-sulfate-iron',
    title: 'Le fer déplace le cuivre',
    equation: 'Fe + CuSO4 → FeSO4 + Cu',
    category: 'oxydoreduction',
    level: 'Lycée',
    description: 'Le fer, plus réducteur, réduit les ions cuivre(II) : dépôt rouge de cuivre.',
    balanced: 'Fe + CuSO4 → FeSO4 + Cu',
  },
  {
    id: 'aluminium-copper',
    title: 'L’aluminium déplace le cuivre',
    equation: 'Al + CuSO4 → Al2(SO4)3 + Cu',
    category: 'oxydoreduction',
    level: 'Lycée',
    description: 'Illustration de la classification électrochimique des métaux.',
    balanced: '2 Al + 3 CuSO4 → Al2(SO4)3 + 3 Cu',
  },
  {
    id: 'zinc-acid',
    title: 'Zinc et acide chlorhydrique',
    equation: 'Zn + HCl → ZnCl2 + H2',
    category: 'oxydoreduction',
    level: 'Lycée',
    description: 'Dégagement de dihydrogène : test de reconnaissance avec une flamme.',
    balanced: 'Zn + 2 HCl → ZnCl2 + H2',
  },
  {
    id: 'magnesium-oxygen',
    title: 'Combustion du magnésium',
    equation: 'Mg + O2 → MgO',
    category: 'oxydoreduction',
    level: 'Collège',
    description: 'Lumière blanche éblouissante : réaction très exothermique.',
    balanced: '2 Mg + O2 → 2 MgO',
  },
  {
    id: 'ethanol-combustion',
    title: 'Combustion de l’éthanol',
    equation: 'C2H6O + O2 → CO2 + H2O',
    category: 'organique',
    level: 'Lycée',
    description: 'Biocarburant : la combustion produit du CO2 et de l’eau.',
    balanced: 'C2H6O + 3 O2 → 2 CO2 + 3 H2O',
  },
  {
    id: 'glucose-respiration',
    title: 'Respiration cellulaire du glucose',
    equation: 'C6H12O6 + O2 → CO2 + H2O',
    category: 'organique',
    level: 'Lycée',
    description: 'Oxydation complète du glucose, source d’énergie des cellules vivantes.',
    balanced: 'C6H12O6 + 6 O2 → 6 CO2 + 6 H2O',
  },
  {
    id: 'photosynthesis',
    title: 'Photosynthèse',
    equation: 'CO2 + H2O → C6H12O6 + O2',
    category: 'organique',
    level: 'Lycée',
    description: 'Synthèse du glucose par les végétaux chlorophylliens en présence de lumière.',
    balanced: '6 CO2 + 6 H2O → C6H12O6 + 6 O2',
  },
  {
    id: 'potassium-permanganate',
    title: 'Permanganate et ions fer(II)',
    equation: 'KMnO4 + FeSO4 + H2SO4 → MnSO4 + Fe2(SO4)3 + K2SO4 + H2O',
    category: 'oxydoreduction',
    level: 'Lycée',
    description: 'Réaction complexe de titrage : la solution violette se décolore.',
    balanced: '2 KMnO4 + 10 FeSO4 + 8 H2SO4 → 2 MnSO4 + 5 Fe2(SO4)3 + K2SO4 + 8 H2O',
  },
  {
    id: 'dichromate',
    title: 'Dichromate et éthanol',
    equation: 'K2Cr2O7 + C2H6O + H2SO4 → Cr2(SO4)3 + C2H4O2 + K2SO4 + H2O',
    category: 'oxydoreduction',
    level: 'Lycée',
    description: 'Oxydation de l’éthanol en acide éthanoïque (alcootest).',
    balanced: '2 K2Cr2O7 + 3 C2H6O + 8 H2SO4 → 2 Cr2(SO4)3 + 3 C2H4O2 + 2 K2SO4 + 11 H2O',
  },
];

export function reactionsByCategory(category: ReactionCategory | 'toutes'): ReactionExample[] {
  if (category === 'toutes') return REACTION_EXAMPLES;
  return REACTION_EXAMPLES.filter((r) => r.category === category);
}
