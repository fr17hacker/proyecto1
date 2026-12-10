import type { Lesson } from '../lib/curriculum';

/**
 * Niveaux 14 à 20 : thermodynamique, cinétique, électrochimie, chimie inorganique
 * avancée, chimie analytique, chimie physique/quantique et parcours spécialisés.
 * Références : OpenStax Chemistry 2e (ch. 5, 12, 17, 19, 21), Atkins & de Paula,
 * Physical Chemistry ; Skoog et al. (analytique) ; Housecroft & Sharpe (inorganique).
 */

export const LEVEL_14: Lesson[] = [
  {
    id: 'n14-enthalpie',
    level: 14,
    domain: 'Chimie physique',
    module: 'Thermodynamique',
    chapter: 'Enthalpie',
    order: 1,
    title: 'Enthalpie et calorimétrie',
    summary: 'Chaleur échangée à pression constante, loi de Hess.',
    duration: 18,
    prerequisites: ['n6-conversions'],
    objectives: [
      'Distinguer exothermique et endothermique',
      'Calculer une enthalpie de réaction',
      'Appliquer la loi de Hess',
    ],
    intro:
      'L’enthalpie H mesure la chaleur échangée à pression constante. Une réaction qui libère de la chaleur a ΔH < 0 : elle est exothermique.',
    sections: [
      {
        title: 'Définitions et signes',
        body: [
          'ΔH = H(produits) − H(réactifs). ΔH < 0 : exothermique (combustion). ΔH > 0 : endothermique (dissolution du nitrate d’ammonium). La chaleur mesurée par calorimétrie vaut q = m·c·ΔT, avec c la capacité thermique massique.',
          'L’enthalpie standard de formation ΔHf° est l’enthalpie de formation d’une mole de composé à partir des corps simples dans leur état standard. Par convention, ΔHf° d’un corps simple stable est nulle (O₂(g), C(graphite)).',
        ],
        formula: 'ΔH°réaction = Σ n·ΔHf°(produits) − Σ m·ΔHf°(réactifs)',
        variables: ['n, m : coefficients stœchiométriques', 'ΔHf° : enthalpie standard de formation (kJ/mol)'],
      },
      {
        title: 'Loi de Hess',
        body: [
          'L’enthalpie est une fonction d’état : le chemin suivi n’importe pas. On peut donc additionner des réactions intermédiaires pour obtenir la réaction cible, en additionnant leurs ΔH.',
          'Exemple : C + O₂ → CO₂ (ΔH₁ = −393,5 kJ) et CO + ½O₂ → CO₂ (ΔH₂ = −283,0 kJ) donnent par soustraction C + ½O₂ → CO avec ΔH = −110,5 kJ/mol.',
        ],
        tip: 'Inverser une réaction change le signe de ΔH ; multiplier les coefficients multiplie ΔH. Ces deux règles suffisent pour tous les calculs de loi de Hess.',
      },
    ],
    examples: [
      {
        title: 'Calorimétrie',
        statement: '500 g d’eau voient leur température passer de 20,0 °C à 26,5 °C. Quelle chaleur a été absorbée ? (c = 4,18 J·g⁻¹·K⁻¹)',
        steps: [
          'ΔT = 26,5 − 20,0 = 6,5 K.',
          'q = m·c·ΔT = 500 × 4,18 × 6,5.',
        ],
        result: 'q ≈ 13 585 J ≈ 13,6 kJ absorbés par l’eau (donc libérés par la réaction).',
      },
    ],
    keyPoints: [
      'ΔH < 0 : exothermique ; ΔH > 0 : endothermique.',
      'ΔHf° d’un corps simple stable = 0.',
      'Loi de Hess : addition des réactions et de leurs ΔH.',
    ],
    quiz: [
      {
        prompt: 'Une réaction exothermique a :',
        choices: ['ΔH > 0', 'ΔH < 0', 'ΔH = 0', 'ΔS < 0 obligatoirement'],
        answer: 1,
        explanation: 'Elle libère de la chaleur : l’enthalpie des produits est inférieure à celle des réactifs.',
      },
    ],
    tags: ['enthalpie', 'Hess'],
  },
  {
    id: 'n14-entropie-gibbs',
    level: 14,
    domain: 'Chimie physique',
    module: 'Thermodynamique',
    chapter: 'Spontanéité',
    order: 2,
    title: 'Entropie et énergie libre de Gibbs',
    summary: 'Prévoir si une réaction est spontanée.',
    duration: 20,
    prerequisites: ['n14-enthalpie'],
    objectives: [
      'Interpréter l’entropie',
      'Calculer ΔG°',
      'Prévoir la spontanéité et la température d’inversion',
    ],
    intro:
      'Une réaction est spontanée si l’énergie libre de Gibbs diminue. ΔG combine enthalpie et entropie : ΔG = ΔH − TΔS.',
    sections: [
      {
        title: 'Entropie',
        body: [
          'L’entropie mesure le désordre (nombre de micro-états). ΔS > 0 lorsque le désordre augmente : solide → liquide → gaz, augmentation du nombre de moles gazeuses, mélange.',
          'Le deuxième principe impose que ΔS_total = ΔS_système + ΔS_environnement ≥ 0 pour un processus spontané.',
        ],
        formula: 'ΔG = ΔH − TΔS',
        variables: ['ΔG : énergie libre (kJ)', 'ΔH : enthalpie (kJ)', 'T : température (K)', 'ΔS : entropie (J/K)'],
      },
      {
        title: 'Quatre cas',
        body: [
          'ΔH < 0 et ΔS > 0 : spontanée à toute température. ΔH > 0 et ΔS < 0 : jamais spontanée. ΔH < 0 et ΔS < 0 : spontanée à basse température. ΔH > 0 et ΔS > 0 : spontanée à haute température.',
          'La température d’inversion est T = ΔH/ΔS. ΔG = 0 correspond à l’équilibre, et ΔG° = −RT ln K relie énergie libre et constante d’équilibre.',
        ],
        tip: 'Attention aux unités : ΔH est en kJ/mol et ΔS en J·K⁻¹·mol⁻¹. Il faut convertir ΔS en kJ avant de calculer ΔG.',
      },
    ],
    examples: [
      {
        title: 'Température d’inversion',
        statement: 'ΔH° = +178 kJ/mol et ΔS° = +160 J/K pour la décomposition du carbonate de calcium. À partir de quelle température la réaction est-elle spontanée ?',
        steps: [
          'Convertir : ΔS = 0,160 kJ/K.',
          'T = ΔH/ΔS = 178 / 0,160.',
        ],
        result: 'T ≈ 1112 K (≈ 839 °C) : la calcination n’est spontanée qu’au-dessus de cette température.',
      },
    ],
    keyPoints: [
      'ΔG < 0 : spontané.',
      'T = ΔH/ΔS à l’inversion.',
      'ΔG° = −RT ln K.',
    ],
    quiz: [
      {
        prompt: 'Une réaction avec ΔH > 0 et ΔS > 0 est spontanée :',
        choices: ['À toute température', 'Jamais', 'À haute température', 'À basse température'],
        answer: 2,
        explanation: 'Le terme −TΔS devient favorable quand T augmente : la réaction devient spontanée à haute température.',
      },
    ],
    tags: ['Gibbs', 'entropie'],
  },
  {
    id: 'n14-equilibre',
    level: 14,
    domain: 'Chimie physique',
    module: 'Thermodynamique',
    chapter: 'Équilibres',
    order: 3,
    title: 'Équilibre chimique et principe de Le Chatelier',
    summary: 'Constante d’équilibre et déplacement des équilibres.',
    duration: 18,
    prerequisites: ['n14-entropie-gibbs'],
    objectives: [
      'Écrire une constante d’équilibre',
      'Prévoir le sens de déplacement',
      'Relier K et ΔG°',
    ],
    intro:
      'À l’équilibre, les vitesses directe et inverse sont égales et les concentrations n’évoluent plus. Le quotient réactionnel Q permet de savoir de quel côté le système doit évoluer.',
    sections: [
      {
        title: 'Constante et quotient',
        body: [
          'Pour aA + bB ⇌ cC + dD, K = [C]^c[D]^d / ([A]^a[B]^b), les solides et liquides purs n’apparaissant pas. Si Q < K, la réaction avance vers les produits ; si Q > K, elle recule ; si Q = K, le système est à l’équilibre.',
          'ΔG° = −RT ln K : un K très grand correspond à un ΔG° très négatif, donc à une réaction très favorable dans le sens direct.',
        ],
        formula: 'K = [C]^c[D]^d / ([A]^a[B]^b) ; ΔG° = −RT ln K',
      },
      {
        title: 'Le Chatelier',
        body: [
          'Une perturbation (ajout de réactif, variation de pression, de volume ou de température) déplace l’équilibre dans le sens qui s’y oppose. Ajouter un réactif déplace vers les produits ; augmenter la pression déplace vers le côté qui compte le moins de moles gazeuses.',
          'La température est le seul facteur qui modifie la valeur de K : pour une réaction exothermique, chauffer diminue K. Un catalyseur ne modifie jamais K, il accélère seulement l’atteinte de l’équilibre.',
        ],
        tip: 'L’ajout d’un catalyseur ne déplace pas l’équilibre : il ne change ni K, ni les concentrations finales, seulement la durée nécessaire pour les atteindre.',
      },
    ],
    examples: [
      {
        title: 'Prévoir un déplacement',
        statement: 'Pour N₂ + 3H₂ ⇌ 2NH₃ (exothermique), quel effet a une augmentation de pression ?',
        steps: [
          'Côté réactifs : 4 moles gazeuses ; côté produits : 2 moles.',
          'Augmenter la pression favorise le côté au plus petit nombre de moles gazeuses.',
        ],
        result: 'Déplacement vers NH₃ : le procédé Haber travaille à haute pression.',
      },
    ],
    keyPoints: [
      'Q < K : sens direct ; Q > K : sens inverse.',
      'La température modifie K ; le catalyseur non.',
      'Pression : vers le moins de moles gazeuses.',
    ],
    quiz: [
      {
        prompt: 'L’ajout d’un catalyseur modifie :',
        choices: ['La valeur de K', 'La vitesse d’atteinte de l’équilibre', 'Le rendement final', 'Le signe de ΔH'],
        answer: 1,
        explanation: 'Le catalyseur accélère les deux sens sans changer K ni la composition finale.',
      },
    ],
    tags: ['équilibre', 'Le Chatelier'],
  },
];

export const LEVEL_15: Lesson[] = [
  {
    id: 'n15-vitesse',
    level: 15,
    domain: 'Chimie physique',
    module: 'Cinétique',
    chapter: 'Lois de vitesse',
    order: 1,
    title: 'Vitesse de réaction et loi de vitesse',
    summary: 'Ordres de réaction, détermination expérimentale.',
    duration: 18,
    prerequisites: ['n14-equilibre'],
    objectives: [
      'Définir la vitesse de réaction',
      'Déterminer les ordres partiels',
      'Distinguer ordre et stœchiométrie',
    ],
    intro:
      'La cinétique étudie la vitesse des réactions. La loi de vitesse relie la vitesse aux concentrations, avec des ordres déterminés expérimentalement.',
    sections: [
      {
        title: 'Loi de vitesse',
        body: [
          'Pour aA + bB → produits, v = k[A]^m[B]^n : m et n sont les ordres partiels, m+n l’ordre global. Ils ne sont pas nécessairement égaux aux coefficients stœchiométriques.',
          'La méthode des vitesses initiales compare des expériences où une seule concentration varie : si doubler [A] quadruple la vitesse, l’ordre en A est 2.',
        ],
        formula: 'v = k[A]^m[B]^n ; unité de k : mol^(1−(m+n))·L^(m+n−1)·s⁻¹',
      },
      {
        title: 'Ordres et unités',
        body: [
          'Ordre 0 : v = k (unité mol·L⁻¹·s⁻¹). Ordre 1 : v = k[A] (s⁻¹). Ordre 2 : v = k[A]² (L·mol⁻¹·s⁻¹). L’unité de k renseigne directement sur l’ordre global.',
        ],
        tip: 'Un ordre peut être fractionnaire ou négatif : la loi de vitesse est empirique. Seul un mécanisme permet de la justifier.',
      },
    ],
    examples: [
      {
        title: 'Déterminer un ordre',
        statement: 'Doubler [A] multiplie la vitesse par 4 ; doubler [B] ne change rien. Quelle est la loi ?',
        steps: [
          'Ordre en A : 2 (2² = 4).',
          'Ordre en B : 0.',
        ],
        result: 'v = k[A]² ; ordre global 2 ; k en L·mol⁻¹·s⁻¹.',
      },
    ],
    keyPoints: [
      'Ordres déterminés expérimentalement.',
      'Ordre global = somme des ordres partiels.',
      'Unité de k indique l’ordre.',
    ],
    quiz: [
      {
        prompt: 'Si v = k[A]², l’unité de k est :',
        choices: ['s⁻¹', 'L·mol⁻¹·s⁻¹', 'mol·L⁻¹·s⁻¹', 'sans unité'],
        answer: 1,
        explanation: 'Ordre 2 : k s’exprime en L·mol⁻¹·s⁻¹.',
      },
    ],
    tags: ['cinétique', 'loi de vitesse'],
  },
  {
    id: 'n15-arrhenius',
    level: 15,
    domain: 'Chimie physique',
    module: 'Cinétique',
    chapter: 'Énergie d’activation',
    order: 2,
    title: 'Énergie d’activation et équation d’Arrhenius',
    summary: 'Pourquoi chauffer accélère une réaction.',
    duration: 16,
    prerequisites: ['n15-vitesse'],
    objectives: [
      'Interpréter l’énergie d’activation',
      'Utiliser l’équation d’Arrhenius',
      'Expliquer l’effet d’un catalyseur',
    ],
    intro:
      'Les molécules ne réagissent que si elles possèdent assez d’énergie pour franchir la barrière d’activation. L’équation d’Arrhenius relie k à la température.',
    sections: [
      {
        title: 'Équation d’Arrhenius',
        body: [
          'k = A·exp(−Ea/RT), avec A le facteur pré-exponentiel et Ea l’énergie d’activation en J/mol. Sous forme logarithmique : ln(k₂/k₁) = −(Ea/R)(1/T₂ − 1/T₁).',
          'Augmenter la température accroît la fraction de molécules possédant Ea ; une règle empirique indique qu’un gain de 10 °C multiplie souvent la vitesse par 2 à 3.',
        ],
        formula: 'k = A·e^(−Ea/RT) ; ln(k₂/k₁) = −(Ea/R)(1/T₂ − 1/T₁)',
        variables: ['Ea : énergie d’activation (J/mol)', 'R = 8,314 J·mol⁻¹·K⁻¹', 'T : température (K)'],
      },
      {
        title: 'Catalyse',
        body: [
          'Un catalyseur abaisse Ea en ouvrant un chemin réactionnel différent ; il ne modifie ni ΔH ni K. La catalyse peut être homogène (même phase), hétérogène (surface) ou enzymatique.',
        ],
        tip: 'Une réaction très exothermique peut être très lente : la thermodynamique dit si elle est possible, la cinétique dit à quelle vitesse. Les deux notions sont indépendantes.',
      },
    ],
    examples: [
      {
        title: 'Effet de la température',
        statement: 'Ea = 50 kJ/mol. Par combien la constante est-elle multipliée entre 300 K et 310 K ?',
        steps: [
          'ln(k₂/k₁) = −(50000/8,314)(1/310 − 1/300).',
          '1/310 − 1/300 = −1,0753×10⁻⁴ ; ln(k₂/k₁) = 0,6467.',
        ],
        result: 'k₂/k₁ ≈ 1,91 : la vitesse est presque doublée pour 10 K.',
      },
    ],
    keyPoints: [
      'Ea : barrière d’énergie à franchir.',
      'Arrhenius : k croît exponentiellement avec T.',
      'Un catalyseur abaisse Ea sans changer ΔH.',
    ],
    quiz: [
      {
        prompt: 'Un catalyseur agit en :',
        choices: ['Augmentant ΔH', 'Abaissant l’énergie d’activation', 'Modifiant K', 'Consommant les réactifs'],
        answer: 1,
        explanation: 'Il fournit un chemin réactionnel de plus faible Ea, sans être consommé.',
      },
    ],
    tags: ['Arrhenius', 'catalyse'],
  },
  {
    id: 'n15-demi-vie',
    level: 15,
    domain: 'Chimie physique',
    module: 'Cinétique',
    chapter: 'Ordres et temps',
    order: 3,
    title: 'Ordre 1, ordre 2 et demi-vie',
    summary: 'Équations intégrées et temps caractéristiques.',
    duration: 18,
    prerequisites: ['n15-arrhenius'],
    objectives: [
      'Utiliser les lois intégrées d’ordre 1 et 2',
      'Calculer une demi-vie',
      'Déterminer graphiquement un ordre',
    ],
    intro:
      'L’intégration de la loi de vitesse donne l’évolution de la concentration dans le temps. La représentation graphique adaptée permet d’identifier l’ordre.',
    sections: [
      {
        title: 'Lois intégrées',
        body: [
          'Ordre 0 : [A] = [A]₀ − kt (droite [A] vs t). Ordre 1 : ln[A] = ln[A]₀ − kt (droite ln[A] vs t), demi-vie t½ = ln2/k indépendante de [A]₀. Ordre 2 : 1/[A] = 1/[A]₀ + kt (droite 1/[A] vs t), t½ = 1/(k[A]₀).',
          'La radioactivité suit une loi d’ordre 1 : le carbone-14 a une demi-vie de 5 730 ans, ce qui fonde la datation.',
        ],
        formula: 'Ordre 1 : t½ = ln2/k ; ordre 2 : t½ = 1/(k[A]₀)',
      },
      {
        title: 'Détermination graphique',
        body: [
          'On trace [A], ln[A] et 1/[A] en fonction du temps : la représentation qui donne une droite indique l’ordre (0, 1 ou 2). La pente fournit k.',
        ],
        tip: 'La demi-vie d’ordre 1 ne dépend pas de la concentration initiale : c’est le critère le plus rapide pour reconnaître un ordre 1.',
      },
    ],
    examples: [
      {
        title: 'Demi-vie d’ordre 1',
        statement: 'k = 0,0231 min⁻¹. Quelle est la demi-vie ?',
        steps: [
          't½ = ln2 / k = 0,6931 / 0,0231.',
        ],
        result: 't½ ≈ 30 min : au bout de 30 min, la moitié du réactif a disparu.',
      },
    ],
    keyPoints: [
      'Ordre 1 : ln[A] linéaire, t½ constant.',
      'Ordre 2 : 1/[A] linéaire.',
      'La pente donne k.',
    ],
    quiz: [
      {
        prompt: 'Pour une réaction d’ordre 1, la demi-vie :',
        choices: ['Double quand [A]₀ double', 'Est indépendante de [A]₀', 'Est divisée par 2', 'N’existe pas'],
        answer: 1,
        explanation: 't½ = ln2/k ne contient pas [A]₀.',
      },
    ],
    tags: ['demi-vie', 'ordres'],
  },
];

export const LEVEL_16: Lesson[] = [
  {
    id: 'n16-nombre-oxydation',
    level: 16,
    domain: 'Chimie générale',
    module: 'Oxydoréduction',
    chapter: 'Degrés d’oxydation',
    order: 1,
    title: 'Nombre d’oxydation et équilibrage redox',
    summary: 'Attribuer les électrons, équilibrer en milieu acide.',
    duration: 20,
    prerequisites: ['n5-equations'],
    objectives: [
      'Attribuer un nombre d’oxydation',
      'Équilibrer une demi-équation',
      'Identifier oxydant et réducteur',
    ],
    intro:
      'Le nombre d’oxydation (n.o.) compte les électrons cédés ou gagnés par un atome. Il permet d’identifier les transferts d’électrons et d’équilibrer les réactions redox.',
    sections: [
      {
        title: 'Règles d’attribution',
        body: [
          'Corps simple : 0. Ion monoatomique : charge de l’ion. Oxygène : −2 (sauf peroxydes −1, OF₂ +2). Hydrogène : +1 (sauf hydrures −1). Somme des n.o. = charge de l’édifice.',
          'Exemple : dans MnO₄⁻, 4×(−2) + n.o.(Mn) = −1 → n.o.(Mn) = +7. Dans Cr₂O₇²⁻ : n.o.(Cr) = +6.',
        ],
        formula: 'MnO₄⁻ : Mn(+VII) ; Cr₂O₇²⁻ : Cr(+VI)',
      },
      {
        title: 'Équilibrage en milieu acide',
        body: [
          '1) Équilibrer les éléments autres que O et H. 2) Équilibrer O avec H₂O. 3) Équilibrer H avec H⁺. 4) Équilibrer les charges avec des électrons. 5) Égaliser le nombre d’électrons et additionner les demi-équations.',
          'Exemple : MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O et Fe²⁺ → Fe³⁺ + e⁻ donnent MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.',
        ],
        tip: 'En milieu basique, on équilibre comme en milieu acide puis on ajoute autant de HO⁻ qu’il y a de H⁺ de chaque côté, pour former de l’eau.',
      },
    ],
    examples: [
      {
        title: 'Attribuer un n.o.',
        statement: 'Quel est le nombre d’oxydation du soufre dans H₂SO₄ ?',
        steps: [
          '2×(+1) + n.o.(S) + 4×(−2) = 0.',
          'n.o.(S) = 0 − 2 + 8 = +6.',
        ],
        result: 'Le soufre est au degré +VI, son degré maximal : H₂SO₄ est un oxydant fort.',
      },
    ],
    keyPoints: [
      'O = −2, H = +1 (sauf exceptions).',
      'Somme des n.o. = charge.',
      'Équilibrage : atomes, O avec H₂O, H avec H⁺, charges avec e⁻.',
    ],
    quiz: [
      {
        prompt: 'Le nombre d’oxydation du manganèse dans MnO₄⁻ est :',
        choices: ['+2', '+4', '+6', '+7'],
        answer: 3,
        explanation: 'x + 4×(−2) = −1 → x = +7.',
      },
    ],
    tags: ['redox', 'n.o.'],
  },
  {
    id: 'n16-piles-nernst',
    level: 16,
    domain: 'Chimie générale',
    module: 'Oxydoréduction',
    chapter: 'Électrochimie',
    order: 2,
    title: 'Piles et équation de Nernst',
    summary: 'Force électromotrice et influence des concentrations.',
    duration: 20,
    prerequisites: ['n16-nombre-oxydation'],
    objectives: [
      'Calculer une fem de pile',
      'Appliquer l’équation de Nernst',
      'Prévoir le sens d’évolution',
    ],
    intro:
      'Une pile convertit une énergie chimique en énergie électrique : l’oxydation a lieu à l’anode, la réduction à la cathode. La fem vaut E°cathode − E°anode.',
    sections: [
      {
        title: 'Potentiels standard',
        body: [
          'Le potentiel standard est mesuré par rapport à l’électrode standard à hydrogène (E° = 0,00 V). Plus E° est grand, plus le couple est oxydant. Pour la pile Daniell : E°(Cu²⁺/Cu) = +0,34 V et E°(Zn²⁺/Zn) = −0,76 V, donc fem = 0,34 − (−0,76) = 1,10 V.',
          'ΔG° = −nFE° relie énergie libre, nombre d’électrons échangés et fem (F = 96 485 C/mol).',
        ],
        formula: 'E°pile = E°cathode − E°anode ; ΔG° = −nFE°',
      },
      {
        title: 'Nernst',
        body: [
          'E = E° − (RT/nF)·ln Q, soit à 25 °C E = E° − (0,0592/n)·log Q. Lorsque les concentrations s’écartent des conditions standard, la fem varie : une pile s’use parce que Q augmente jusqu’à E = 0 (équilibre).',
        ],
        tip: 'À l’équilibre, E = 0 et ΔG = 0 : la pile est déchargée. La fem n’est pas une réserve d’énergie infinie, elle tend vers zéro.',
      },
    ],
    examples: [
      {
        title: 'Fem d’une pile',
        statement: 'Calculer la fem standard de la pile Zn/Cu.',
        steps: [
          'Cathode (réduction) : Cu²⁺/Cu, E° = +0,34 V.',
          'Anode (oxydation) : Zn²⁺/Zn, E° = −0,76 V.',
        ],
        result: 'E° = 0,34 − (−0,76) = 1,10 V ; ΔG° = −2 × 96485 × 1,10 ≈ −212 kJ/mol.',
      },
    ],
    keyPoints: [
      'Anode : oxydation ; cathode : réduction.',
      'E°pile = E°cathode − E°anode.',
      'Nernst : E = E° − (0,0592/n)log Q à 25 °C.',
    ],
    quiz: [
      {
        prompt: 'Dans une pile, l’oxydation se produit :',
        choices: ['À la cathode', 'À l’anode', 'Dans le pont salin', 'Nulle part'],
        answer: 1,
        explanation: 'L’anode est le siège de l’oxydation (perte d’électrons).',
      },
    ],
    tags: ['pile', 'Nernst'],
  },
  {
    id: 'n16-electrolyse',
    level: 16,
    domain: 'Chimie générale',
    module: 'Oxydoréduction',
    chapter: 'Électrolyse',
    order: 3,
    title: 'Électrolyse et lois de Faraday',
    summary: 'Forcer une réaction, calculer les quantités déposées.',
    duration: 18,
    prerequisites: ['n16-piles-nernst'],
    objectives: [
      'Distinguer pile et électrolyse',
      'Appliquer les lois de Faraday',
      'Calculer une masse déposée',
    ],
    intro:
      'L’électrolyse utilise un courant imposé pour réaliser une réaction non spontanée. Les quantités transformées sont reliées à la charge par les lois de Faraday.',
    sections: [
      {
        title: 'Lois de Faraday',
        body: [
          'La charge Q = I·t (coulombs). La quantité de matière d’électrons vaut n(e⁻) = Q/F. Pour un dépôt métallique Mⁿ⁺ + ne⁻ → M, la masse déposée est m = (M·Q)/(n·F).',
          'Exemple : déposer du cuivre (M = 63,5 g/mol, n = 2) avec 1,00 A pendant 1,00 h donne Q = 3600 C, soit 0,0373 mol d’électrons et 1,18 g de cuivre.',
        ],
        formula: 'm = (M·I·t)/(n·F) ; F = 96 485 C/mol',
      },
      {
        title: 'Applications',
        body: [
          'Électrolyse de l’eau : 2H₂O → 2H₂ + O₂ (à la cathode et à l’anode respectivement). Affinage des métaux, galvanoplastie, production d’aluminium par le procédé Hall-Héroult, batteries en charge.',
        ],
        tip: 'Pour une batterie, la décharge est une pile (spontanée) et la charge une électrolyse (forcée). Les rôles anode/cathode restent définis par la nature de la réaction, pas par le signe du générateur.',
      },
    ],
    examples: [
      {
        title: 'Masse déposée',
        statement: 'Quelle masse d’argent (M = 107,9 g/mol) dépose un courant de 2,00 A pendant 30,0 min dans Ag⁺ ?',
        steps: [
          't = 1800 s → Q = 3600 C.',
          'n(e⁻) = 3600/96485 = 0,0373 mol ; n(Ag) = 0,0373 mol (n = 1).',
        ],
        result: 'm = 0,0373 × 107,9 ≈ 4,03 g d’argent.',
      },
    ],
    keyPoints: [
      'Électrolyse : réaction forcée par un générateur.',
      'Q = I·t ; n(e⁻) = Q/F.',
      'm = M·Q/(n·F).',
    ],
    quiz: [
      {
        prompt: 'La constante de Faraday vaut environ :',
        choices: ['8,314 C/mol', '96 485 C/mol', '6,022×10²³ C/mol', '1,602×10⁻¹⁹ C/mol'],
        answer: 1,
        explanation: 'F = N_A × e ≈ 96 485 C/mol.',
      },
    ],
    tags: ['électrolyse', 'Faraday'],
  },
];

export const LEVEL_17: Lesson[] = [
  {
    id: 'n17-complexes',
    level: 17,
    domain: 'Chimie inorganique',
    module: 'Coordination',
    chapter: 'Complexes',
    order: 1,
    title: 'Complexes de coordination',
    summary: 'Ligands, nombre de coordination, géométrie.',
    duration: 18,
    prerequisites: ['n16-piles-nernst'],
    objectives: [
      'Identifier ligand et centre métallique',
      'Prévoir une géométrie',
      'Nommer un complexe simple',
    ],
    intro:
      'Un complexe associe un cation métallique central et des ligands qui lui apportent des doublets. Le nombre de coordination détermine la géométrie.',
    sections: [
      {
        title: 'Vocabulaire',
        body: [
          'Ligand monodenté : un seul site de coordination (H₂O, NH₃, Cl⁻, CN⁻). Polydenté : plusieurs sites (EDTA hexadenté, oxalate bidenté). Nombre de coordination : 2 (linéaire), 4 (tétraédrique ou carré plan), 6 (octaédrique).',
          'Exemples : [Cu(NH₃)₄]²⁺ (carré plan), [Fe(CN)₆]⁴⁻ (octaédrique), [Ag(NH₃)₂]⁺ (linéaire).',
        ],
        formula: '[Fe(CN)₆]⁴⁻ : Fe²⁺, 6 ligands CN⁻',
      },
      {
        title: 'Nomenclature',
        body: [
          'Les ligands sont cités par ordre alphabétique avec leur préfixe (aqua, ammine, chloro, cyano), puis le métal avec son degré d’oxydation en chiffres romains entre parenthèses. Un complexe anionique reçoit le suffixe -ate : [Fe(CN)₆]⁴⁻ est l’hexacyanoferrate(II).',
        ],
        tip: 'Dans un ligand, le préfixe multiplicateur reste di-, tri-… alors que pour les ligands complexes on utilise bis-, tris- pour éviter l’ambiguïté.',
      },
    ],
    examples: [
      {
        title: 'Compter les ligands',
        statement: 'Quel est le nombre de coordination du fer dans [Fe(CN)₆]⁴⁻ ?',
        steps: [
          'Six ligands CN⁻, chacun monodenté.',
          'Chaque ligand occupe un site.',
        ],
        result: 'Nombre de coordination 6, géométrie octaédrique.',
      },
    ],
    keyPoints: [
      'Ligand : donneur de doublet.',
      'Nombre de coordination 2, 4 ou 6 le plus souvent.',
      'Anion complexe : suffixe -ate.',
    ],
    quiz: [
      {
        prompt: 'L’EDTA est un ligand :',
        choices: ['Monodenté', 'Bidenté', 'Hexadenté', 'Aucun'],
        answer: 2,
        explanation: 'L’EDTA possède six sites donneurs : il est hexadenté.',
      },
    ],
    tags: ['complexes', 'ligands'],
  },
  {
    id: 'n17-champ-cristallin',
    level: 17,
    domain: 'Chimie inorganique',
    module: 'Coordination',
    chapter: 'Couleur et magnétisme',
    order: 2,
    title: 'Théorie du champ cristallin',
    summary: 'Pourquoi les complexes sont colorés et parfois magnétiques.',
    duration: 18,
    prerequisites: ['n17-complexes'],
    objectives: [
      'Décrire l’éclatement des orbitales d',
      'Expliquer une couleur par absorption',
      'Distinguer haut spin et bas spin',
    ],
    intro:
      'Dans un complexe octaédrique, les ligands repoussent différemment les cinq orbitales d : trois sont stabilisées (t2g) et deux déstabilisées (eg). L’écart Δo explique couleur et magnétisme.',
    sections: [
      {
        title: 'Éclatement et couleur',
        body: [
          'L’énergie d’éclatement Δo dépend du métal et des ligands (série spectrochimique : I⁻ < Br⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < CN⁻ < CO). L’absorption d’un photon d’énergie Δo dans le visible produit la couleur complémentaire : [Cu(H₂O)₆]²⁺ absorbe dans le rouge-orangé et paraît bleu.',
          'Champ fort (CN⁻, CO) : grand Δo, bas spin. Champ faible (H₂O, Cl⁻) : petit Δo, haut spin.',
        ],
        formula: 'Δo = h·ν = hc/λ',
      },
      {
        title: 'Magnétisme',
        body: [
          'Les électrons se placent d’abord seuls (règle de Hund) ; si Δo est faible, des électrons s’apparient difficilement et le complexe est paramagnétique (spins non appariés). Si Δo est grand, les électrons s’apparient : le complexe peut être diamagnétique.',
        ],
        tip: 'La couleur n’est pas due à une émission mais à une absorption : un complexe qui paraît vert absorbe le rouge. La couleur observée est complémentaire de la longueur d’onde absorbée.',
      },
    ],
    examples: [
      {
        title: 'Interpréter une couleur',
        statement: 'Pourquoi [Cu(H₂O)₆]²⁺ est-il bleu ?',
        steps: [
          'Configuration d⁹ : une transition d-d possible.',
          'La bande d’absorption se situe dans le rouge-orangé (~600-700 nm).',
        ],
        result: 'La lumière transmise est bleue : couleur complémentaire de l’absorbée.',
      },
    ],
    keyPoints: [
      'Δo sépare t2g et eg.',
      'Champ fort → bas spin ; champ faible → haut spin.',
      'Couleur observée = complémentaire de l’absorbée.',
    ],
    quiz: [
      {
        prompt: 'Un complexe qui absorbe le rouge paraît :',
        choices: ['Rouge', 'Bleu-vert', 'Noir', 'Incolore'],
        answer: 1,
        explanation: 'La couleur perçue est complémentaire de la longueur d’onde absorbée.',
      },
    ],
    tags: ['champ cristallin', 'couleur'],
  },
];

export const LEVEL_18: Lesson[] = [
  {
    id: 'n18-analyse-qualitative',
    level: 18,
    domain: 'Chimie analytique',
    module: 'Analyse',
    chapter: 'Qualitatif',
    order: 1,
    title: 'Analyse qualitative et tests caractéristiques',
    summary: 'Identifier un ion ou une espèce par une réaction sélective.',
    duration: 16,
    prerequisites: ['n7-concentration'],
    objectives: [
      'Choisir un test caractéristique',
      'Interpréter un précipité',
      'Distinguer sensibilité et sélectivité',
    ],
    intro:
      'L’analyse qualitative identifie la nature d’une espèce. Elle repose sur des réactions sélectives produisant un effet observable : précipité, couleur, dégagement gazeux.',
    sections: [
      {
        title: 'Tests classiques',
        body: [
          'Cl⁻ : précipité blanc de AgCl, soluble dans NH₃. SO₄²⁻ : précipité blanc de BaSO₄, insoluble en milieu acide. CO₃²⁻ : effervescence avec un acide (CO₂ trouble l’eau de chaux). Fe³⁺ : coloration rouge sang avec SCN⁻. Cu²⁺ : précipité bleu avec HO⁻, solution bleue avec NH₃.',
          'Test de flamme : Li (rouge carmin), Na (jaune), K (violet), Ca (orange), Cu (vert-bleu).',
        ],
        formula: 'Ag⁺ + Cl⁻ → AgCl(s) (blanc)',
      },
      {
        title: 'Sélectivité',
        body: [
          'Un réactif est sélectif s’il ne réagit qu’avec un petit nombre d’espèces ; il est sensible s’il décèle de faibles quantités. Les deux propriétés sont distinctes : un test très sensible peut être peu sélectif et donner des faux positifs.',
        ],
        tip: 'Un test négatif ne prouve jamais l’absence totale d’une espèce : il prouve seulement qu’elle est sous la limite de détection du test.',
      },
    ],
    examples: [
      {
        title: 'Identifier un ion',
        statement: 'Une solution donne un précipité blanc avec AgNO₃, soluble dans l’ammoniaque. Quel ion ?',
        steps: [
          'Précipité blanc avec Ag⁺ : halogénure possible.',
          'Solubilité dans NH₃ : caractéristique de AgCl.',
        ],
        result: 'Ion chlorure Cl⁻ présent.',
      },
    ],
    keyPoints: [
      'Tests sélectifs et sensibles.',
      'Précipités caractéristiques (AgCl, BaSO₄).',
      'Un test négatif a une limite de détection.',
    ],
    quiz: [
      {
        prompt: 'Le précipité blanc de AgCl est soluble dans :',
        choices: ['L’eau', 'L’ammoniaque', 'L’acide nitrique', 'L’éthanol'],
        answer: 1,
        explanation: 'AgCl se dissout dans NH₃ par formation du complexe [Ag(NH₃)₂]⁺.',
      },
    ],
    tags: ['qualitatif', 'tests'],
  },
  {
    id: 'n18-titrages',
    level: 18,
    domain: 'Chimie analytique',
    module: 'Analyse',
    chapter: 'Volumétrie',
    order: 2,
    title: 'Titrages et calculs volumétriques',
    summary: 'Déterminer une concentration par une réaction quantitative.',
    duration: 20,
    prerequisites: ['n8-ph'],
    objectives: [
      'Choisir un indicateur coloré',
      'Calculer une concentration inconnue',
      'Lire une courbe de titrage',
    ],
    intro:
      'Un titrage met en jeu une réaction totale et rapide. À l’équivalence, les quantités de matière des réactifs sont dans les proportions stœchiométriques.',
    sections: [
      {
        title: 'Principe',
        body: [
          'Pour un acide fort titré par une base forte, le pH à l’équivalence vaut 7. Pour un acide faible titré par une base forte, il est basique (> 7) : l’indicateur doit virer dans cette zone (phénolphtaléine, zone 8,2-10,0).',
          'Le calcul utilise c₁V₁/ν₁ = c₂V₂/ν₂ où ν sont les coefficients stœchiométriques. Pour H₂SO₄ + 2NaOH, une mole d’acide réagit avec deux moles de base.',
        ],
        formula: 'c_A·V_A/ν_A = c_B·V_B/ν_B',
      },
      {
        title: 'Courbe de titrage',
        body: [
          'La courbe pH = f(V) présente un saut de pH à l’équivalence. Le point de demi-équivalence d’un acide faible donne pH = pKa, ce qui permet de déterminer le pKa.',
        ],
        tip: 'L’indicateur ne se choisit pas au hasard : sa zone de virage doit encadrer le pH à l’équivalence, pas le pH initial.',
      },
    ],
    examples: [
      {
        title: 'Titrage acide-base',
        statement: '20,0 mL de HCl sont dosés par 15,0 mL de NaOH à 0,100 mol/L. Quelle est la concentration de HCl ?',
        steps: [
          'n(NaOH) = 0,100 × 0,0150 = 1,50×10⁻³ mol.',
          'Réaction 1:1 → n(HCl) = 1,50×10⁻³ mol.',
          'c = 1,50×10⁻³ / 0,0200.',
        ],
        result: 'c(HCl) = 0,0750 mol/L.',
      },
    ],
    keyPoints: [
      'Équivalence : proportions stœchiométriques.',
      'L’indicateur doit encadrer le pH à l’équivalence.',
      'Demi-équivalence d’un acide faible : pH = pKa.',
    ],
    quiz: [
      {
        prompt: 'Lors du titrage d’un acide faible par une base forte, le pH à l’équivalence est :',
        choices: ['= 7', '> 7', '< 7', 'indéterminé'],
        answer: 1,
        explanation: 'La base conjuguée formée est basique : le pH à l’équivalence est supérieur à 7.',
      },
    ],
    tags: ['titrage', 'volumétrie'],
  },
  {
    id: 'n18-spectro',
    level: 18,
    domain: 'Chimie analytique',
    module: 'Analyse',
    chapter: 'Spectrophotométrie',
    order: 3,
    title: 'Spectrophotométrie et loi de Beer-Lambert',
    summary: 'Doser une espèce colorée par absorption.',
    duration: 16,
    prerequisites: ['n18-titrages'],
    objectives: [
      'Appliquer la loi de Beer-Lambert',
      'Construire une gamme d’étalonnage',
      'Identifier les limites de la loi',
    ],
    intro:
      'Une solution colorée absorbe la lumière selon sa concentration. La loi de Beer-Lambert relie absorbance, concentration et longueur du trajet optique.',
    sections: [
      {
        title: 'Loi de Beer-Lambert',
        body: [
          'A = ε·l·c, avec ε le coefficient d’absorption molaire (L·mol⁻¹·cm⁻¹), l la longueur de la cuve (cm) et c la concentration (mol/L). L’absorbance est sans unité et se mesure à λmax.',
          'La gamme d’étalonnage (solutions de concentrations connues) donne une droite A = f(c) dont la pente vaut ε·l ; on en déduit la concentration inconnue.',
        ],
        formula: 'A = ε·l·c',
        variables: ['ε : L·mol⁻¹·cm⁻¹', 'l : cm', 'c : mol/L'],
      },
      {
        title: 'Limites',
        body: [
          'La loi n’est valable que pour des solutions diluées (A < 1 environ), à une longueur d’onde fixe, sans réactions (dissociation, agrégation) ni espèces interférentes absorbant à la même longueur d’onde.',
        ],
        tip: 'Le blanc (cuve avec solvant seul) doit être mesuré et soustrait : il corrige l’absorption du solvant et de la cuve.',
      },
    ],
    examples: [
      {
        title: 'Déterminer une concentration',
        statement: 'A = 0,450, ε = 1,50×10⁴ L·mol⁻¹·cm⁻¹, l = 1,00 cm. Quelle est la concentration ?',
        steps: [
          'c = A/(ε·l).',
          'c = 0,450 / (1,50×10⁴ × 1,00).',
        ],
        result: 'c = 3,00×10⁻⁵ mol/L.',
      },
    ],
    keyPoints: [
      'A = ε·l·c, sans unité.',
      'Mesurer à λmax.',
      'Valable en solution diluée (A < 1).',
    ],
    quiz: [
      {
        prompt: 'L’absorbance est :',
        choices: ['En mol/L', 'Sans unité', 'En cm', 'En nm'],
        answer: 1,
        explanation: 'L’absorbance est un rapport logarithmique d’intensités : elle n’a pas d’unité.',
      },
    ],
    tags: ['spectro', 'Beer-Lambert'],
  },
];

export const LEVEL_19: Lesson[] = [
  {
    id: 'n19-quantique',
    level: 19,
    domain: 'Chimie physique',
    module: 'Chimie quantique',
    chapter: 'Fondements',
    order: 1,
    title: 'Fondements quantiques de l’atome',
    summary: 'Quantification, fonction d’onde, orbitales.',
    duration: 20,
    prerequisites: ['n2-configuration-electronique'],
    objectives: [
      'Interpréter la fonction d’onde',
      'Relier nombres quantiques et orbitales',
      'Expliquer la quantification de l’énergie',
    ],
    intro:
      'La mécanique quantique remplace l’électron sur une orbite par une fonction d’onde qui donne la probabilité de présence. L’énergie est quantifiée.',
    sections: [
      {
        title: 'Fonction d’onde',
        body: [
          'La fonction d’onde ψ décrit l’état de l’électron ; |ψ|² donne la densité de probabilité de présence. Une orbitale atomique est une fonction d’onde monoélectronique caractérisée par n, l, m.',
          'n détermine l’énergie et la taille, l la forme (s, p, d, f), m l’orientation. Le spin ms vaut ±½ (principe d’exclusion de Pauli : pas deux électrons avec les quatre mêmes nombres quantiques).',
        ],
        formula: 'E_n = −13,6 eV × Z²/n² (hydrogénoïdes)',
        variables: ['Z : numéro atomique', 'n : nombre quantique principal'],
      },
      {
        title: 'Dualité et quantification',
        body: [
          'La lumière a un double aspect onde/corpuscule (E = hν, p = h/λ). De Broglie étend cette dualité à la matière : λ = h/(mv). La quantification de l’énergie explique les spectres de raies, impossible à justifier avec le modèle planétaire classique.',
        ],
        tip: 'Une orbitale n’est pas une trajectoire : on ne peut pas attribuer simultanément une position et une quantité de mouvement précises (Heisenberg).',
      },
    ],
    examples: [
      {
        title: 'Énergie d’un photon',
        statement: 'Quelle est l’énergie d’un photon de longueur d’onde 500 nm ?',
        steps: [
          'E = hc/λ = (6,626×10⁻³⁴ × 2,998×10⁸)/500×10⁻⁹.',
          'E ≈ 3,97×10⁻¹⁹ J.',
        ],
        result: '≈ 3,97×10⁻¹⁹ J par photon, soit ≈ 239 kJ/mol.',
      },
    ],
    keyPoints: [
      '|ψ|² : probabilité de présence.',
      'n, l, m, ms définissent un électron.',
      'Pauli : quatre nombres quantiques jamais identiques.',
    ],
    quiz: [
      {
        prompt: 'Le nombre quantique secondaire l = 1 correspond à une orbitale :',
        choices: ['s', 'p', 'd', 'f'],
        answer: 1,
        explanation: 'l = 0 (s), 1 (p), 2 (d), 3 (f).',
      },
    ],
    tags: ['quantique', 'orbitales'],
  },
  {
    id: 'n19-spectroscopie',
    level: 19,
    domain: 'Chimie physique',
    module: 'Chimie quantique',
    chapter: 'Spectroscopie',
    order: 2,
    title: 'Interactions lumière-matière et spectroscopie',
    summary: 'Absorption, émission et transitions électroniques.',
    duration: 18,
    prerequisites: ['n19-quantique'],
    objectives: [
      'Relier transition et longueur d’onde',
      'Distinguer absorption et émission',
      'Interpréter un spectre de raies',
    ],
    intro:
      'Un atome ou une molécule absorbe un photon seulement si son énergie correspond exactement à l’écart entre deux niveaux : c’est la condition de résonance.',
    sections: [
      {
        title: 'Transitions',
        body: [
          'ΔE = hν = hc/λ. Les transitions électroniques se situent dans l’UV-visible ; les vibrations dans l’infrarouge ; les rotations dans les micro-ondes. Un spectre d’émission présente des raies aux mêmes longueurs d’onde que les absorptions correspondantes.',
          'Le spectre de l’atome d’hydrogène (série de Balmer, visible) a servi de preuve à la quantification : les raies suivent la formule de Rydberg 1/λ = R(1/n₁² − 1/n₂²).',
        ],
        formula: '1/λ = R_H(1/n₁² − 1/n₂²) ; R_H = 1,097×10⁷ m⁻¹',
      },
      {
        title: 'Applications',
        body: [
          'Identification de groupes fonctionnels en IR, détermination de structures en RMN, dosage en UV-visible, analyse élémentaire par absorption atomique. Chaque technique sonde un type de transition.',
        ],
        tip: 'Une molécule ne peut pas absorber n’importe quelle énergie : le spectre est discontinu. C’est pourquoi les spectres servent à identifier des espèces.',
      },
    ],
    examples: [
      {
        title: 'Transition de Balmer',
        statement: 'Calculer la longueur d’onde de la transition n = 3 → n = 2 de l’hydrogène.',
        steps: [
          '1/λ = 1,097×10⁷ × (1/4 − 1/9) = 1,097×10⁷ × 0,1389.',
          '1/λ = 1,523×10⁶ m⁻¹ → λ ≈ 656 nm.',
        ],
        result: '656 nm : la raie rouge Hα de la série de Balmer.',
      },
    ],
    keyPoints: [
      'Absorption seulement si ΔE = hν.',
      'UV-visible : électronique ; IR : vibrationnel.',
      'Spectres de raies = preuve de la quantification.',
    ],
    quiz: [
      {
        prompt: 'Une transition électronique correspond à un rayonnement :',
        choices: ['Infrarouge', 'Micro-ondes', 'UV-visible', 'Radio'],
        answer: 2,
        explanation: 'Les écarts d’énergie électroniques correspondent à l’UV et au visible.',
      },
    ],
    tags: ['spectroscopie', 'transitions'],
  },
];

export const LEVEL_20: Lesson[] = [
  {
    id: 'n20-biochimie',
    level: 20,
    domain: 'Chimie spécialisée',
    module: 'Parcours spécialisés',
    chapter: 'Biochimie',
    order: 1,
    title: 'Introduction à la biochimie',
    summary: 'Glucides, lipides, protéines, acides nucléiques.',
    duration: 20,
    prerequisites: ['n11-carbonyles'],
    objectives: [
      'Reconnaître les quatre grandes familles de biomolécules',
      'Relier structure et fonction',
      'Comprendre le rôle de l’ATP',
    ],
    intro:
      'La biochimie étudie les molécules du vivant. Quatre familles structurent la matière vivante, et toutes obéissent aux mêmes lois chimiques que les composés de synthèse.',
    sections: [
      {
        title: 'Les quatre familles',
        body: [
          'Glucides (oses et polysaccharides) : source d’énergie et structure (cellulose). Lipides : réserve énergétique, membranes (phospholipides), signalisation (stéroïdes). Protéines : catalyse (enzymes), structure, transport. Acides nucléiques (ADN, ARN) : stockage et transmission de l’information.',
          'Les polymères biologiques sont construits par condensation et hydrolysés par voie enzymatique : la liaison peptidique relie les acides aminés, la liaison phosphodiester relie les nucléotides.',
        ],
        formula: 'Liaison peptidique : –CO–NH– (condensation avec perte d’H₂O)',
      },
      {
        title: 'Énergie cellulaire',
        body: [
          'L’ATP est le transporteur universel d’énergie : son hydrolyse (ATP + H₂O → ADP + Pi) libère environ 30,5 kJ/mol dans les conditions cellulaires. Les enzymes abaissent l’énergie d’activation sans modifier la constante d’équilibre.',
        ],
        tip: 'Une enzyme ne rend pas une réaction impossible possible : elle accélère une réaction déjà thermodynamiquement favorable.',
      },
    ],
    examples: [
      {
        title: 'Formation d’un dipeptide',
        statement: 'Comment se forme la liaison peptidique entre glycine et alanine ?',
        steps: [
          'Le groupe amine de l’un réagit avec le groupe carboxyle de l’autre.',
          'Une molécule d’eau est éliminée.',
        ],
        result: 'Formation de glycylalanine (ou alanylglycine selon l’ordre) par condensation.',
      },
    ],
    keyPoints: [
      'Quatre familles : glucides, lipides, protéines, acides nucléiques.',
      'Condensation pour polymériser, hydrolyse pour dégrader.',
      'ATP : monnaie énergétique de la cellule.',
    ],
    quiz: [
      {
        prompt: 'La liaison peptidique relie :',
        choices: ['Deux oses', 'Deux acides aminés', 'Deux nucléotides', 'Deux acides gras'],
        answer: 1,
        explanation: 'Elle unit le carboxyle d’un acide aminé à l’amine du suivant.',
      },
    ],
    tags: ['biochimie', 'biomolécules'],
  },
  {
    id: 'n20-environnement',
    level: 20,
    domain: 'Chimie spécialisée',
    module: 'Parcours spécialisés',
    chapter: 'Environnement',
    order: 2,
    title: 'Chimie de l’environnement',
    summary: 'Acidification, effet de serre, cycle du carbone.',
    duration: 18,
    prerequisites: ['n8-ph'],
    objectives: [
      'Expliquer l’acidification des océans',
      'Relier structure et effet de serre',
      'Interpréter un cycle biogéochimique',
    ],
    intro:
      'La chimie de l’environnement décrit les transformations des espèces dans l’air, l’eau et les sols, souvent couplées à des cycles biogéochimiques.',
    sections: [
      {
        title: 'Acidification des océans',
        body: [
          'Le CO₂ atmosphérique se dissout puis réagit : CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ ⇌ 2H⁺ + CO₃²⁻. L’augmentation du CO₂ dissous déplace ces équilibres, fait baisser le pH et diminue la disponibilité des carbonates, nécessaire aux coquilles calcaires.',
          'Le pH moyen des eaux de surface a diminué d’environ 0,1 unité depuis l’ère préindustrielle, soit une augmentation d’environ 30 % de la concentration en H⁺.',
        ],
        formula: 'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻',
      },
      {
        title: 'Effet de serre',
        body: [
          'Un gaz à effet de serre absorbe dans l’infrarouge grâce à des modes de vibration qui modifient son moment dipolaire. CO₂, H₂O, CH₄ et N₂O sont concernés ; O₂ et N₂, homonucléaires, ne le sont pas.',
        ],
        tip: 'Le potentiel de réchauffement global compare l’effet d’un gaz à celui du CO₂ sur une durée donnée ; il dépend de la durée de vie atmosphérique du gaz.',
      },
    ],
    examples: [
      {
        title: 'Effet d’une hausse de CO₂',
        statement: 'Pourquoi l’augmentation du CO₂ dissous diminue-t-elle la concentration en CO₃²⁻ ?',
        steps: [
          'L’équilibre HCO₃⁻ ⇌ H⁺ + CO₃²⁻ est déplacé par l’ajout de H⁺.',
          'Les H⁺ proviennent de la dissociation supplémentaire de H₂CO₃.',
        ],
        result: 'L’équilibre recule : [CO₃²⁻] diminue, ce qui gêne la calcification.',
      },
    ],
    keyPoints: [
      'Le CO₂ acidifie l’eau par formation d’acide carbonique.',
      'Un gaz à effet de serre absorbe l’IR (vibrations polaires).',
      'Les cycles biogéochimiques couplent air, eau et sol.',
    ],
    quiz: [
      {
        prompt: 'Lequel n’est pas un gaz à effet de serre ?',
        choices: ['CO₂', 'CH₄', 'N₂', 'N₂O'],
        answer: 2,
        explanation: 'N₂ est homonucléaire : ses vibrations ne modifient pas le moment dipolaire, il n’absorbe pas l’IR.',
      },
    ],
    tags: ['environnement', 'climat'],
  },
  {
    id: 'n20-polymères',
    level: 20,
    domain: 'Chimie spécialisée',
    module: 'Parcours spécialisés',
    chapter: 'Polymères et matériaux',
    order: 3,
    title: 'Polymères et matériaux',
    summary: 'Degré de polymérisation, thermoplastiques, réticulation.',
    duration: 18,
    prerequisites: ['n13-redox-polymerisation'],
    objectives: [
      'Calculer un degré de polymérisation',
      'Distinguer thermoplastique et thermodurcissable',
      'Relier structure et propriétés',
    ],
    intro:
      'Un polymère est une macromolécule formée de motifs répétés. Ses propriétés dépendent de la longueur de chaîne, des ramifications et des interactions entre chaînes.',
    sections: [
      {
        title: 'Caractéristiques',
        body: [
          'Degré de polymérisation DP = M_polymère / M_motif. Une masse molaire de 280 000 g/mol pour le polyéthylène (motif C₂H₄, 28 g/mol) correspond à DP = 10 000.',
          'Thermoplastique : chaînes linéaires ou ramifiées, fusibles et recyclables (PE, PP, PET). Thermodurcissable : réseau réticulé covalent, infusible (bakélite, résines époxy). Élastomère : réseau légèrement réticulé, déformable et réversible (caoutchouc vulcanisé).',
        ],
        formula: 'DP = M_polymère / M_motif',
      },
      {
        title: 'Structure et propriétés',
        body: [
          'Cristallinité, masse molaire et ramification contrôlent rigidité, transparence et température de transition vitreuse. Un polymère très cristallin est plus rigide et plus opaque ; un polymère ramifié est plus souple.',
        ],
        tip: 'La masse molaire d’un polymère est une moyenne (en nombre ou en masse) : un échantillon contient une distribution de chaînes de longueurs différentes, ce qui explique un intervalle de fusion plutôt qu’une température nette.',
      },
    ],
    examples: [
      {
        title: 'Calculer un DP',
        statement: 'Un PVC a une masse molaire moyenne de 62 500 g/mol. Motif C₂H₃Cl = 62,5 g/mol. Quel est le DP ?',
        steps: [
          'DP = 62 500 / 62,5.',
        ],
        result: 'DP = 1 000 motifs par chaîne en moyenne.',
      },
    ],
    keyPoints: [
      'DP = M / M_motif.',
      'Thermoplastique : fusible ; thermodurcissable : réticulé.',
      'La distribution des masses est une moyenne.',
    ],
    quiz: [
      {
        prompt: 'Un polymère thermodurcissable est :',
        choices: ['Fusible', 'Réticulé et infusible', 'Toujours linéaire', 'Soluble dans l’eau'],
        answer: 1,
        explanation: 'Les liaisons covalentes entre chaînes forment un réseau qui ne fond pas.',
      },
    ],
    tags: ['polymères', 'matériaux'],
  },
];
