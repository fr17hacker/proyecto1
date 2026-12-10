import type { Lesson } from '../lib/curriculum';

/**
 * Niveau 1 — Initiation à la chimie.
 * Niveau 2 — Structure atomique.
 *
 * Références de rédaction : OpenStax Chemistry 2e (ch. 1 et 6), IUPAC Gold Book,
 * données atomiques NIST. Les valeurs numériques sont celles admises par le SI (2019).
 */

export const LEVEL_1: Lesson[] = [
  {
    id: 'n1-objet-de-la-chimie',
    level: 1,
    domain: 'Chimie générale',
    module: 'Découvrir la chimie',
    chapter: 'La chimie et son objet',
    order: 1,
    title: 'Qu’est-ce que la chimie ?',
    summary: 'La science qui décrit la matière, ses constituants et leurs transformations.',
    duration: 12,
    prerequisites: [],
    objectives: [
      'Définir la chimie et distinguer son objet de celui de la physique',
      'Identifier les trois échelles d’étude : macroscopique, microscopique, symbolique',
      'Reconnaître une question chimique dans une situation de la vie quotidienne',
    ],
    intro:
      'La chimie étudie la composition de la matière, les propriétés des espèces qui la constituent et les transformations qui les font passer d’une espèce à une autre. Elle relie ce que l’on observe à l’échelle humaine aux atomes et aux molécules qui en sont responsables.',
    sections: [
      {
        title: 'Une science de la matière et de ses transformations',
        body: [
          'Tout objet matériel est fait d’atomes. Une espèce chimique est caractérisée par sa formule et par un ensemble de propriétés physiques et chimiques reproductibles : couleur, densité, température de fusion, réactivité. La chimie consiste à identifier ces espèces, à les doser, à en synthétiser de nouvelles et à expliquer leurs transformations.',
          'La physique et la chimie se recouvrent largement : la physique étudie les lois fondamentales, la chimie s’intéresse surtout aux édifices atomiques et moléculaires et à leurs réactions. Une même question, comme la couleur d’une solution, se traite avec les deux regards.',
        ],
        tip: 'Une transformation nucléaire modifie le noyau des atomes : elle relève de la physique nucléaire, pas de la chimie. Une réaction chimique ne conserve que les noyaux, elle réorganise les électrons.',
      },
      {
        title: 'Les trois niveaux de description',
        body: [
          'Le niveau macroscopique décrit ce que l’on voit et mesure : une masse, un volume, une couleur, une température. Le niveau microscopique décrit les entités réelles : atomes, ions, molécules, électrons. Le niveau symbolique utilise les formules et les équations pour représenter ces entités.',
          'Un cours de chimie réussi consiste à traduire en permanence entre ces trois niveaux. Écrire « 2 H₂ + O₂ → 2 H₂O » est un énoncé symbolique ; il signifie, au niveau microscopique, que deux molécules de dihydrogène réagissent avec une molécule de dioxygène pour former deux molécules d’eau.',
        ],
        formula: '2 H₂(g) + O₂(g) → 2 H₂O(ℓ)',
      },
    ],
    definitions: [
      { term: 'Espèce chimique', text: 'Ensemble d’entités de même nature, décrites par une formule et des propriétés reproductibles.' },
      { term: 'Réaction chimique', text: 'Transformation au cours de laquelle des espèces disparaissent et d’autres apparaissent, sans modification des noyaux atomiques.' },
    ],
    examples: [
      {
        title: 'Reconnaître les trois niveaux',
        statement: 'On fait brûler un morceau de charbon dans un récipient fermé rempli d’air : il devient incandescent puis laisse un résidu plus léger.',
        steps: [
          'Macroscopique : le charbon disparaît partiellement, de la chaleur est libérée, un gaz se forme.',
          'Microscopique : des atomes de carbone réagissent avec des molécules de dioxygène et forment des molécules de dioxyde de carbone qui partent avec les gaz.',
          'Symbolique : C(s) + O₂(g) → CO₂(g).',
        ],
        result: 'Une seule situation se décrit à trois niveaux complémentaires, qui doivent rester cohérents entre eux.',
      },
    ],
    keyPoints: [
      'La chimie étudie la composition de la matière et ses transformations.',
      'Les trois niveaux macroscopique, microscopique et symbolique doivent être reliés en permanence.',
      'Une réaction chimique conserve les noyaux et réorganise les électrons.',
    ],
    quiz: [
      {
        prompt: 'Parmi ces transformations, laquelle est de nature chimique ?',
        choices: ['La fusion d’un glaçon', 'La combustion du méthane', 'La dissolution du sucre dans l’eau', 'L’évaporation de l’alcool'],
        answer: 1,
        explanation:
          'La combustion du méthane produit de nouvelles espèces (CO₂ et H₂O) : c’est une réaction chimique. Les trois autres cas ne changent pas l’espèce chimique.',
      },
    ],
    tags: ['définition', 'méthode'],
  },
  {
    id: 'n1-pourquoi-etudier-la-chimie',
    level: 1,
    domain: 'Chimie générale',
    module: 'Découvrir la chimie',
    chapter: 'La chimie et son objet',
    order: 2,
    title: 'Pourquoi étudier la chimie ?',
    summary: 'Santé, énergie, environnement, matériaux : la chimie comme outil de compréhension et de décision.',
    duration: 10,
    prerequisites: ['n1-objet-de-la-chimie'],
    objectives: [
      'Citer des applications concrètes de la chimie dans quatre domaines',
      'Relier une observation quotidienne à un mécanisme chimique',
      'Adopter une attitude critique face à une affirmation de vulgarisation',
    ],
    intro:
      'Comprendre la chimie permet de décider en connaissance de cause : lire une notice de médicament, interpréter une étiquette, évaluer une pollution, choisir un matériau. C’est aussi la base de la plupart des métiers scientifiques et industriels.',
    sections: [
      {
        title: 'Des applications quotidiennes',
        body: [
          'En santé, la chimie fournit les médicaments, les vaccins et les analyses sanguines. Dans l’alimentation, elle explique la conservation, la fermentation et la cuisson. Dans l’environnement, elle mesure les polluants et modélise leur devenir. Dans l’énergie et les matériaux, elle conçoit batteries, panneaux, ciments et polymères.',
          'Ces applications ne sont pas séparées du raisonnement scientifique : elles reposent sur des mesures quantitatives, des équations de réaction et des bilans de matière rigoureux.',
        ],
      },
      {
        title: 'Un outil de jugement, pas une liste de recettes',
        body: [
          'Beaucoup d’affirmations courantes mélangent produit et risque, dose et danger. Une substance peut être toxique à forte dose et utile à faible dose ; un « produit naturel » n’est pas automatiquement inoffensif, un produit de synthèse n’est pas automatiquement dangereux.',
          'Savoir lire une concentration, une unité, un seuil réglementaire ou une demi-vie permet de discuter ces affirmations avec des arguments vérifiables.',
        ],
        tip: 'Le principe de base de la toxicologie est la dose : « c’est la dose qui fait le poison » (Paracelse). On l’évalue avec des unités comme mg·kg⁻¹ de masse corporelle.',
      },
    ],
    examples: [
      {
        title: 'Lire une étiquette d’eau minérale',
        statement: 'Une étiquette indique « calcium 486 mg·L⁻¹ ». Que signifie cette valeur et comment la vérifier ?',
        steps: [
          'mg·L⁻¹ est une concentration massique : masse de calcium contenue dans un litre de solution.',
          'Dans 1,5 L, la masse de calcium vaut 486 × 1,5 ≈ 729 mg, soit environ 0,73 g.',
          'Pour l’exprimer en quantité de matière : n = m / M = 0,486 / 40,08 ≈ 1,21 × 10⁻² mol dans 1 L, soit 12,1 mmol·L⁻¹.',
        ],
        result: '486 mg·L⁻¹ ≈ 12,1 mmol·L⁻¹ de calcium : l’unité change, pas la quantité réelle.',
      },
    ],
    keyPoints: [
      'La chimie est le langage technique de la santé, de l’énergie, des matériaux et de l’environnement.',
      'Les affirmations sur les substances se discutent avec des concentrations et des doses, pas avec des impressions.',
      'Un « naturel » n’est pas forcément sûr, un « synthétique » n’est pas forcément dangereux.',
    ],
    quiz: [
      {
        prompt: 'Une solution contient 0,90 g de chlorure de sodium dans 100 mL. Quelle est sa concentration massique ?',
        choices: ['0,90 g·L⁻¹', '9,0 g·L⁻¹', '90 g·L⁻¹', '0,0090 g·L⁻¹'],
        answer: 1,
        explanation:
          'On ramène à 1 L : 0,90 g pour 0,100 L, donc 0,90 / 0,100 = 9,0 g·L⁻¹. Ramener au litre est le réflexe de base des concentrations.',
      },
    ],
    tags: ['applications', 'société'],
  },
  {
    id: 'n1-matiere-et-energie',
    level: 1,
    domain: 'Chimie générale',
    module: 'Matière et transformations',
    chapter: 'Matière',
    order: 1,
    title: 'Matière et énergie',
    summary: 'Masse, volume, température : ce qui caractérise un échantillon et ce qui le transforme.',
    duration: 12,
    prerequisites: ['n1-objet-de-la-chimie'],
    objectives: [
      'Distinguer grandeur, unité et valeur',
      'Relier les échanges d’énergie aux transformations de la matière',
      'Reconnaître un transfert thermique et un travail dans une expérience simple',
    ],
    intro:
      'Un échantillon de matière est décrit par des grandeurs mesurables : masse, volume, température, pression. Le passage d’un état à un autre, ou une réaction chimique, s’accompagne d’échanges d’énergie avec l’extérieur.',
    sections: [
      {
        title: 'Matière : grandeur extensive et intensive',
        body: [
          'La masse et le volume sont des grandeurs extensives : elles dépendent de la quantité de matière prélevée. La masse volumique et la température sont intensives : elles ne dépendent pas de la taille de l’échantillon.',
          'Cette distinction évite beaucoup d’erreurs. On ne peut pas additionner deux températures d’échantillons pour obtenir la température du mélange, mais on peut additionner leurs masses.',
        ],
      },
      {
        title: 'Énergie échangée lors d’une transformation',
        body: [
          'Une transformation qui libère de l’énergie vers l’extérieur est exothermique ; celle qui en absorbe est endothermique. L’énergie se transfère sous forme de chaleur (transfert thermique) ou de travail (par exemple la détente d’un gaz).',
          'La loi de conservation de l’énergie impose que l’énergie cédée par un système soit intégralement reçue par l’extérieur. En chimie, ce bilan est la base de la thermodynamique et de la calorimétrie.',
        ],
        formula: 'Q = m · c · ΔT',
        variables: ['Q : énergie thermique transférée (J)', 'm : masse (kg)', 'c : capacité thermique massique (J·kg⁻¹·K⁻¹)', 'ΔT : variation de température (K ou °C)'],
      },
    ],
    examples: [
      {
        title: 'Échauffement de l’eau',
        statement: 'Quelle énergie faut-il pour chauffer 250 g d’eau de 20 °C à 80 °C ? (c(eau) = 4,18 × 10³ J·kg⁻¹·K⁻¹)',
        steps: [
          'Masse en kilogrammes : m = 0,250 kg.',
          'Variation de température : ΔT = 80 − 20 = 60 K (un écart en °C est égal à un écart en K).',
          'Q = 0,250 × 4,18 × 10³ × 60 = 6,27 × 10⁴ J.',
        ],
        result: 'Q ≈ 6,3 × 10⁴ J, soit environ 63 kJ, à fournir à l’eau.',
      },
    ],
    keyPoints: [
      'Masse et volume sont extensifs ; température et masse volumique sont intensives.',
      'Une transformation exothermique libère de l’énergie, une transformation endothermique en absorbe.',
      'Q = m·c·ΔT permet de calculer un transfert thermique sans changement d’état.',
    ],
    quiz: [
      {
        prompt: 'Laquelle de ces grandeurs est intensive ?',
        choices: ['La masse', 'Le volume', 'La masse volumique', 'La quantité de matière'],
        answer: 2,
        explanation: 'La masse volumique ne dépend pas de la quantité prélevée : elle caractérise l’espèce dans des conditions données.',
      },
    ],
    tags: ['énergie', 'grandeurs'],
  },
  {
    id: 'n1-etats-de-la-matiere',
    level: 1,
    domain: 'Chimie générale',
    module: 'Matière et transformations',
    chapter: 'États de la matière',
    order: 2,
    title: 'Les trois états de la matière',
    summary: 'Solide, liquide, gaz : organisation des particules et propriétés macroscopiques.',
    duration: 14,
    prerequisites: ['n1-matiere-et-energie'],
    objectives: [
      'Décrire l’organisation des particules dans les trois états',
      'Relier compressibilité, forme et volume aux interactions entre particules',
      'Nommer les changements d’état et indiquer s’ils sont endo- ou exothermiques',
    ],
    intro:
      'Un même corps peut exister à l’état solide, liquide ou gazeux selon la température et la pression. L’état dépend de la compétition entre l’agitation thermique, qui disperse les particules, et les interactions attractives, qui les rapprochent.',
    sections: [
      {
        title: 'Trois organisations microscopiques',
        body: [
          'Dans un solide, les particules sont très proches, ordonnées (cristal) ou désordonnées mais bloquées (verre), et vibrent autour de positions fixes : le solide a une forme et un volume propres. Dans un liquide, elles restent proches mais se déplacent : le volume est propre, la forme empruntée au récipient. Dans un gaz, elles sont éloignées et se déplacent librement : le gaz occupe tout le volume disponible.',
          'La compressibilité suit cette logique : un gaz est très compressible, un liquide presque incompressible, un solide encore moins.',
        ],
        tip: 'Les particules d’un liquide ne sont pas « plus grosses » que celles d’un gaz : seule leur distance moyenne change, ce qui explique la différence de masse volumique (facteur ≈ 1 000 entre eau liquide et vapeur à 100 °C).',
      },
      {
        title: 'Changements d’état',
        body: [
          'Fusion (solide → liquide), solidification (liquide → solide), vaporisation (liquide → gaz), liquéfaction (gaz → liquide), sublimation (solide → gaz) et condensation solide (gaz → solide) sont des changements d’état physique : l’espèce chimique ne change pas.',
          'Fusion, vaporisation et sublimation absorbent de l’énergie ; solidification, liquéfaction et condensation en libèrent. Pendant un changement d’état d’un corps pur, la température reste constante à pression fixée.',
        ],
        formula: 'H₂O(s) ⇌ H₂O(ℓ) ⇌ H₂O(g)',
      },
    ],
    examples: [
      {
        title: 'Identifier les changements d’état',
        statement: 'Un verre d’eau laissé au soleil perd son eau ; de la buée se forme sur une vitre froide ; du dioxyde de carbone solide (« glace sèche ») disparaît sans laisser de liquide.',
        steps: [
          'L’eau du verre passe de liquide à gaz : vaporisation (endothermique).',
          'La buée résulte de vapeur d’eau qui redevient liquide au contact du froid : liquéfaction (exothermique).',
          'La glace sèche passe directement de solide à gaz : sublimation (endothermique).',
        ],
        result: 'Trois changements d’état distincts, tous physiques : aucune nouvelle espèce chimique n’est formée.',
      },
    ],
    keyPoints: [
      'L’état physique résulte du bilan entre agitation thermique et interactions attractives.',
      'Gaz compressible, liquide et solide presque incompressibles.',
      'Un changement d’état ne modifie pas l’espèce chimique et se fait à température constante pour un corps pur.',
    ],
    quiz: [
      {
        prompt: 'La liquéfaction d’un gaz est-elle endothermique ou exothermique ?',
        choices: ['Endothermique', 'Exothermique', 'Athermique', 'Cela dépend de la couleur du gaz'],
        answer: 1,
        explanation: 'Le gaz libère de l’énergie en se condensant, puisque l’état liquide est plus stable énergétiquement à cette température.',
      },
    ],
    tags: ['états', 'changements d’état'],
  },
  {
    id: 'n1-transformations-physiques',
    level: 1,
    domain: 'Chimie générale',
    module: 'Matière et transformations',
    chapter: 'Transformations',
    order: 3,
    title: 'Les transformations physiques',
    summary: 'Changer d’aspect sans changer d’espèce chimique : fusion, dissolution, broyage.',
    duration: 11,
    prerequisites: ['n1-etats-de-la-matiere'],
    objectives: [
      'Reconnaître une transformation physique par conservation de l’espèce chimique',
      'Distinguer dissolution et réaction chimique',
      'Justifier un changement d’état par un apport ou un retrait d’énergie',
    ],
    intro:
      'Une transformation physique modifie l’état, la forme ou la dispersion d’une espèce sans la transformer en une autre espèce. Les molécules restent identiques avant et après.',
    sections: [
      {
        title: 'Reconnaître une transformation physique',
        body: [
          'Faire fondre du sucre, broyer un cristal, dissoudre du sel, évaporer de l’eau, étirer un métal : dans tous ces cas, la formule des espèces présentes ne change pas. Un test simple consiste à se demander si l’on pourrait récupérer l’espèce initiale par un moyen physique (évaporation, filtration, refroidissement).',
          'La dissolution est un cas important : le chlorure de sodium solide se dissocie en ions Na⁺ et Cl⁻ hydratés, mais l’espèce « chlorure de sodium » se reconstitue par évaporation de l’eau. On la classe donc comme transformation physique.',
        ],
        tip: 'Une dissolution d’un acide dans l’eau s’accompagne d’une ionisation : on la traite en chimie des solutions, car l’espèce dissoute n’existe plus sous forme moléculaire.',
      },
      {
        title: 'Énergie et transformation physique',
        body: [
          'Chaque transformation physique s’accompagne d’un échange d’énergie : la fusion de la glace absorbe de la chaleur, la condensation en libère. Ces échanges sont mis à profit dans la vie courante (glacière, sueur, pompe à chaleur).',
        ],
        formula: 'Q = m · L',
        variables: ['Q : énergie de changement d’état (J)', 'm : masse (kg)', 'L : chaleur latente massique (J·kg⁻¹) ; L(fusion de l’eau) = 3,34 × 10⁵ J·kg⁻¹'],
      },
    ],
    examples: [
      {
        title: 'Faire fondre de la glace',
        statement: 'Quelle énergie faut-il pour faire fondre 200 g de glace à 0 °C ?',
        steps: [
          'm = 0,200 kg ; L(fusion) = 3,34 × 10⁵ J·kg⁻¹.',
          'Q = m·L = 0,200 × 3,34 × 10⁵ = 6,68 × 10⁴ J.',
        ],
        result: 'Il faut environ 67 kJ, sans que la température ne change pendant la fusion.',
      },
    ],
    keyPoints: [
      'Une transformation physique conserve l’espèce chimique.',
      'Dissoudre, broyer, chauffer sans réagir : transformations physiques.',
      'Les changements d’état échangent de l’énergie sans variation de température (corps pur).',
    ],
    quiz: [
      {
        prompt: 'Laquelle de ces situations est une transformation physique ?',
        choices: ['Le fer qui rouille', 'Le sucre qui caramélise', 'L’eau qui gèle', 'Le bois qui brûle'],
        answer: 2,
        explanation: 'La solidification de l’eau conserve l’espèce H₂O. Rouille, caramélisation et combustion forment de nouvelles espèces.',
      },
    ],
    tags: ['physique', 'dissolution'],
  },
  {
    id: 'n1-transformations-chimiques',
    level: 1,
    domain: 'Chimie générale',
    module: 'Matière et transformations',
    chapter: 'Transformations',
    order: 4,
    title: 'Les transformations chimiques',
    summary: 'Apparition d’espèces nouvelles : indices observables et écriture symbolique.',
    duration: 13,
    prerequisites: ['n1-transformations-physiques'],
    objectives: [
      'Repérer les indices d’une transformation chimique',
      'Distinguer réactifs et produits dans une description',
      'Écrire l’équation d’une réaction simple avec les états physiques',
    ],
    intro:
      'Une transformation chimique fait disparaître des espèces (les réactifs) et apparaître des espèces nouvelles (les produits). Les noyaux des atomes sont conservés : seules les liaisons changent.',
    sections: [
      {
        title: 'Les indices observables',
        body: [
          'Un dégagement de gaz, un précipité, un changement de couleur durable, une variation de température, une odeur nouvelle ou une lumière émise sont des indices possibles. Aucun n’est une preuve à lui seul : il faut vérifier l’apparition d’une nouvelle espèce, par un test caractéristique par exemple.',
          'Le test de l’eau de chaux (trouble en présence de CO₂) ou du sulfate de cuivre anhydre (bleuit en présence d’eau) permet de confirmer l’identification d’un produit.',
        ],
        tip: 'Une variation de température accompagne aussi une dissolution : elle ne prouve pas une réaction. Le critère décisif est l’apparition d’une espèce chimique nouvelle.',
      },
      {
        title: 'Écrire une équation de réaction',
        body: [
          'On écrit les formules des réactifs à gauche, celles des produits à droite, séparées par une flèche. Les coefficients stœchiométriques indiquent les proportions, et les états physiques sont précisés entre parenthèses : (s), (ℓ), (g), (aq).',
          'Une équation doit être équilibrée : le nombre d’atomes de chaque élément est identique de part et d’autre, et la charge électrique globale aussi.',
        ],
        formula: 'CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g)',
      },
    ],
    examples: [
      {
        title: 'Vérifier une équation',
        statement: 'La combustion complète du méthane s’écrit CH₄ + 2 O₂ → CO₂ + 2 H₂O. L’équation est-elle équilibrée ?',
        steps: [
          'Carbone : 1 à gauche, 1 à droite.',
          'Hydrogène : 4 à gauche, 2 × 2 = 4 à droite.',
          'Oxygène : 2 × 2 = 4 à gauche, 2 + 2 × 1 = 4 à droite.',
        ],
        result: 'L’équation est équilibrée : chaque élément est conservé.',
      },
    ],
    keyPoints: [
      'Une transformation chimique produit des espèces nouvelles ; les noyaux sont conservés.',
      'Aucun indice observable n’est une preuve à lui seul.',
      'Une équation équilibrée conserve les atomes et la charge.',
    ],
    quiz: [
      {
        prompt: 'Combien de molécules de dioxygène faut-il pour équilibrer C₃H₈ + ? O₂ → 3 CO₂ + 4 H₂O ?',
        choices: ['3', '4', '5', '7'],
        answer: 2,
        explanation: 'Oxygène à droite : 3 × 2 + 4 × 1 = 10 atomes, soit 5 molécules de O₂. Le propane brûle donc selon C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.',
      },
    ],
    tags: ['réaction', 'équation'],
  },
  {
    id: 'n1-proprietes-physiques-chimiques',
    level: 1,
    domain: 'Chimie générale',
    module: 'Matière et transformations',
    chapter: 'Propriétés',
    order: 5,
    title: 'Propriétés physiques et propriétés chimiques',
    summary: 'Ce qui décrit une espèce sans la transformer, et ce qui décrit sa réactivité.',
    duration: 11,
    prerequisites: ['n1-transformations-chimiques'],
    objectives: [
      'Classer une propriété comme physique ou chimique',
      'Utiliser des propriétés physiques pour identifier une espèce',
      'Distinguer propriété et changement observé',
    ],
    intro:
      'Identifier une espèce chimique repose sur des propriétés mesurables et reproductibles. Les unes se constatent sans transformation (propriétés physiques), les autres décrivent le comportement lors d’une transformation (propriétés chimiques).',
    sections: [
      {
        title: 'Propriétés physiques',
        body: [
          'Masse volumique, températures de fusion et d’ébullition, solubilité dans un solvant donné, couleur, indice de réfraction, conductivité : ces propriétés se mesurent sans modifier l’espèce. À pression donnée, les températures de changement d’état d’un corps pur sont des constantes caractéristiques.',
          'Deux espèces peuvent partager une propriété ; l’identification exige donc plusieurs critères concordants. C’est le principe des tables de données physico-chimiques.',
        ],
      },
      {
        title: 'Propriétés chimiques',
        body: [
          'Réactivité avec l’eau, avec le dioxygène, avec un acide, combustion, action sur un indicateur coloré : ces propriétés décrivent comment l’espèce se transforme. Elles se testent par une réaction caractéristique.',
          'Une propriété chimique est toujours relative à un partenaire de réaction et à des conditions : « le fer réagit avec le dioxygène en milieu humide » est plus précis que « le fer est oxydable ».',
        ],
        tip: 'La densité (sans unité, rapportée à l’eau) et la masse volumique (en g·cm⁻³ ou kg·m⁻³) ne sont pas la même grandeur : densité = ρ(corps) / ρ(eau à 4 °C).',
      },
    ],
    examples: [
      {
        title: 'Identifier une espèce par ses propriétés',
        statement: 'Un liquide incolore bout à 78 °C sous 1 bar et bout à nouveau à 78 °C après distillation. Que peut-on conclure ?',
        steps: [
          'La température d’ébullition constante signale un corps pur (ou un azéotrope, cas particulier).',
          '78 °C est la température d’ébullition de l’éthanol sous 1 bar.',
          'Une mesure ne suffit pas : il faut confirmer par une autre propriété, comme la densité (0,789 g·cm⁻³) ou un test chimique.',
        ],
        result: 'Faisceau d’indices compatible avec l’éthanol ; l’identification définitive exige plusieurs propriétés concordantes.',
      },
    ],
    keyPoints: [
      'Une propriété physique se mesure sans transformer l’espèce.',
      'Une propriété chimique décrit une réactivité vis-à-vis d’un partenaire donné.',
      'Une identification fiable combine plusieurs propriétés.',
    ],
    quiz: [
      {
        prompt: 'Laquelle est une propriété chimique ?',
        choices: ['La masse volumique', 'La température de fusion', 'La réaction avec l’acide chlorhydrique', 'La couleur'],
        answer: 2,
        explanation: 'Réagir avec un acide suppose une transformation : c’est donc une propriété chimique.',
      },
    ],
    tags: ['propriétés', 'identification'],
  },
  {
    id: 'n1-melanges',
    level: 1,
    domain: 'Chimie générale',
    module: 'Mélanges et corps purs',
    chapter: 'Mélanges',
    order: 1,
    title: 'Mélanges homogènes et hétérogènes',
    summary: 'Une ou plusieurs phases, et comment les reconnaître.',
    duration: 12,
    prerequisites: ['n1-transformations-chimiques'],
    objectives: [
      'Distinguer mélange homogène et hétérogène',
      'Reconnaître une phase et une interface',
      'Citer une méthode de séparation adaptée à chaque type',
    ],
    intro:
      'Un mélange contient au moins deux espèces chimiques. Il est homogène si l’on ne distingue qu’une seule phase à l’œil nu, hétérogène si l’on observe plusieurs phases séparées par des interfaces.',
    sections: [
      {
        title: 'Phase et homogénéité',
        body: [
          'Une phase est une région de composition uniforme. L’eau salée est un mélange homogène : une seule phase liquide, même si elle contient de l’eau et des ions. L’eau et l’huile forment deux phases liquides : mélange hétérogène. L’air est un mélange homogène de gaz.',
          'Attention : un mélange homogène à l’œil nu peut être hétérogène à l’échelle microscopique (lait, brouillard, émulsions) : on parle alors de dispersion colloïdale.',
        ],
        tip: 'Homogène ne veut pas dire corps pur. Un mélange homogène contient plusieurs espèces, un corps pur une seule.',
      },
      {
        title: 'Conséquences pratiques',
        body: [
          'La séparation d’un mélange hétérogène solide-liquide se fait par filtration ou décantation. Celle d’un mélange homogène exige un changement d’état ou une technique de partage : distillation, évaporation, chromatographie, extraction liquide-liquide.',
        ],
      },
    ],
    definitions: [
      { term: 'Mélange hétérogène', text: 'Mélange présentant au moins deux phases distinctes visibles.' },
      { term: 'Mélange homogène', text: 'Mélange ne présentant qu’une seule phase, de composition uniforme.' },
    ],
    examples: [
      {
        title: 'Classer quatre mélanges',
        statement: 'Eau + sable, eau + sucre, eau + huile, air.',
        steps: [
          'Eau + sable : solide dispersé dans un liquide → hétérogène (deux phases).',
          'Eau + sucre : une seule phase liquide → homogène.',
          'Eau + huile : deux phases liquides non miscibles → hétérogène.',
          'Air : mélange de gaz, une seule phase → homogène.',
        ],
        result: 'Hétérogènes : eau + sable, eau + huile. Homogènes : eau + sucre, air.',
      },
    ],
    keyPoints: [
      'Homogène = une phase ; hétérogène = plusieurs phases.',
      'Un mélange homogène n’est pas un corps pur.',
      'La technique de séparation dépend du type de mélange.',
    ],
    quiz: [
      {
        prompt: 'Quel mélange est homogène ?',
        choices: ['Eau et sable', 'Eau et huile', 'Eau et sel dissous', 'Granit'],
        answer: 2,
        explanation: 'L’eau salée ne présente qu’une seule phase liquide, bien qu’elle contienne deux espèces (H₂O et ions).',
      },
    ],
    tags: ['mélanges', 'phases'],
  },
  {
    id: 'n1-corps-purs-solutions',
    level: 1,
    domain: 'Chimie générale',
    module: 'Mélanges et corps purs',
    chapter: 'Corps purs et solutions',
    order: 2,
    title: 'Corps purs et solutions',
    summary: 'Solute, solvant, solution : vocabulaire et tests de pureté.',
    duration: 13,
    prerequisites: ['n1-melanges'],
    objectives: [
      'Définir corps pur, soluté, solvant, solution',
      'Utiliser une température de changement d’état pour tester la pureté',
      'Préparer une solution par dissolution et décrire sa composition',
    ],
    intro:
      'Un corps pur ne contient qu’une seule espèce chimique. Une solution est un mélange homogène formé d’un solvant majoritaire et d’un ou plusieurs solutés dispersés à l’échelle moléculaire ou ionique.',
    sections: [
      {
        title: 'Reconnaître un corps pur',
        body: [
          'Un corps pur change d’état à température constante sous pression fixée. Un mélange, lui, change d’état sur un intervalle de température : l’eau salée commence à bouillir au-dessus de 100 °C et la température monte pendant l’ébullition.',
          'Cette propriété est utilisée en contrôle qualité et en purification : une distillation fractionnée sépare les constituants grâce à leurs températures d’ébullition différentes.',
        ],
      },
      {
        title: 'Composition d’une solution',
        body: [
          'Le solvant est l’espèce majoritaire (souvent l’eau) ; les solutés sont les espèces minoritaires. Un soluté peut être moléculaire (glucose) ou ionique (chlorure de sodium dissocié en Na⁺ et Cl⁻).',
          'Une solution aqueuse se note avec l’indice (aq). Sa composition se décrit par des concentrations, étudiées au niveau 7.',
        ],
        formula: 'NaCl(s) → Na⁺(aq) + Cl⁻(aq)',
      },
    ],
    examples: [
      {
        title: 'Tester la pureté par ébullition',
        statement: 'Deux liquides incolores bouillent sous 1 bar : le premier à 100,0 °C constant, le second entre 98 et 102 °C.',
        steps: [
          'Le premier a une température d’ébullition constante : corps pur compatible avec l’eau.',
          'Le second bout sur un intervalle : mélange.',
        ],
        result: 'Le premier est un corps pur, le second un mélange dont les constituants ont des températures d’ébullition proches.',
      },
    ],
    keyPoints: [
      'Corps pur = une seule espèce chimique, changement d’état à température constante.',
      'Solution = solvant majoritaire + solutés dispersés.',
      'Un soluté ionique se dissocie en ions en solution aqueuse.',
    ],
    quiz: [
      {
        prompt: 'Comment nomme-t-on l’espèce majoritaire d’une solution ?',
        choices: ['Le soluté', 'Le solvant', 'Le précipité', 'Le réactif limitant'],
        answer: 1,
        explanation: 'Le solvant est l’espèce en plus grande quantité ; les espèces dissoutes sont les solutés.',
      },
    ],
    tags: ['solutions', 'pureté'],
  },
  {
    id: 'n1-filtration-decantation',
    level: 1,
    domain: 'Chimie générale',
    module: 'Séparer les mélanges',
    chapter: 'Séparations mécaniques',
    order: 1,
    title: 'Filtration et décantation',
    summary: 'Séparer un solide d’un liquide par barrière ou par différence de densité.',
    duration: 12,
    prerequisites: ['n1-melanges'],
    objectives: [
      'Choisir entre filtration et décantation selon la situation',
      'Décrire le montage de filtration sur papier',
      'Expliquer le rôle d’une centrifugation',
    ],
    intro:
      'Ces deux techniques séparent les phases d’un mélange hétérogène solide-liquide. La filtration retient le solide sur un milieu poreux ; la décantation laisse les phases se séparer sous l’effet de la gravité.',
    sections: [
      {
        title: 'Filtration',
        body: [
          'On verse le mélange sur un filtre placé dans un entonnoir. Le filtrat traverse le papier, le résidu reste sur le filtre. La filtration convient aux particules assez grosses ; les colloïdes passent à travers et nécessitent une filtration fine ou une centrifugation.',
          'En chimie analytique, la filtration permet de récupérer un précipité pour le peser (gravimétrie, niveau 18).',
        ],
      },
      {
        title: 'Décantation',
        body: [
          'On laisse le mélange au repos : la phase la plus dense s’accumule au fond. On sépare ensuite par soutirage ou avec une ampoule à décanter pour deux liquides non miscibles. La centrifugation accélère la décantation en augmentant l’accélération subie par les particules.',
        ],
        tip: 'La décantation ne sépare que des phases non miscibles ou des solides insolubles ; elle ne sépare pas un soluté dissous.',
      },
    ],
    examples: [
      {
        title: 'Récupérer du sable et du sel',
        statement: 'On dispose d’un mélange d’eau, de sable et de sel. Comment récupérer les trois constituants ?',
        steps: [
          'Filtration : le sable reste sur le filtre, le filtrat est une solution d’eau salée.',
          'Évaporation ou distillation du filtrat : l’eau part, le sel cristallise.',
          'Séchage du résidu : on récupère le sable.',
        ],
        result: 'Filtration puis évaporation/distillation permettent de séparer les trois constituants.',
      },
    ],
    keyPoints: [
      'Filtration : séparation par taille de particules.',
      'Décantation : séparation par densité, phases non miscibles.',
      'La centrifugation accélère la décantation.',
    ],
    quiz: [
      {
        prompt: 'Quelle technique sépare l’eau et l’huile ?',
        choices: ['Filtration sur papier', 'Décantation dans une ampoule à décanter', 'Évaporation', 'Chromatographie'],
        answer: 1,
        explanation: 'L’eau et l’huile sont deux liquides non miscibles : ils se séparent par différence de densité dans une ampoule à décanter.',
      },
    ],
    tags: ['séparation', 'montage'],
  },
  {
    id: 'n1-distillation',
    level: 1,
    domain: 'Chimie générale',
    module: 'Séparer les mélanges',
    chapter: 'Changement d’état',
    order: 2,
    title: 'La distillation',
    summary: 'Séparer des liquides miscibles par différence de température d’ébullition.',
    duration: 14,
    prerequisites: ['n1-filtration-decantation'],
    objectives: [
      'Décrire le principe de la distillation simple et fractionnée',
      'Interpréter une courbe de distillation',
      'Justifier le choix de la distillation pour un mélange homogène',
    ],
    intro:
      'La distillation exploite la différence de volatilité des constituants : le plus volatil s’évapore en premier, puis se condense dans un réfrigérant. C’est la technique de référence pour purifier un liquide ou séparer des liquides miscibles.',
    sections: [
      {
        title: 'Principe et montage',
        body: [
          'Le mélange est chauffé dans un ballon. Les vapeurs montent dans une colonne, se condensent sur les parois et retombent : les échanges liquide-vapeur répétés enrichissent la phase vapeur en constituant le plus volatil. Les vapeurs sont ensuite condensées par un réfrigérant et recueillies.',
          'La distillation simple convient à une séparation grossière ou à l’élimination d’un solvant ; la distillation fractionnée, avec une colonne à plateaux, sépare des constituants de températures d’ébullition voisines.',
        ],
        tip: 'Sous 1 bar, un mélange eau-éthanol ne peut pas être totalement séparé par distillation simple : il forme un azéotrope à environ 78,2 °C et 95,6 % massique d’éthanol. Il faut un procédé spécial (tamis moléculaire, distillation azéotropique).',
      },
      {
        title: 'Lire une courbe de distillation',
        body: [
          'On trace la température des vapeurs en fonction du volume distillé. Un palier de température signale un corps pur qui distille ; une montée progressive indique un mélange. Les paliers correspondent aux températures d’ébullition des constituants.',
        ],
      },
    ],
    examples: [
      {
        title: 'Séparer eau et éthanol : que peut-on espérer ?',
        statement: 'On distille un mélange eau-éthanol à 20 % massique d’éthanol. Peut-on obtenir de l’éthanol pur ?',
        steps: [
          'L’éthanol est plus volatil : les premières fractions sont enrichies en éthanol.',
          'En approchant de la composition azéotropique (95,6 % massique), l’enrichissement s’arrête.',
          'Pour dépasser cette limite, on utilise un déshydratant ou une distillation azéotropique.',
        ],
        result: 'La distillation simple donne au mieux l’azéotrope à 95,6 % : l’éthanol absolu exige un procédé complémentaire.',
      },
    ],
    keyPoints: [
      'La distillation sépare des liquides miscibles par volatilité.',
      'Un palier de température signale un corps pur qui distille.',
      'Un azéotrope limite la séparation par distillation simple.',
    ],
    quiz: [
      {
        prompt: 'Quel constituant distille en premier ?',
        choices: ['Le moins volatil', 'Le plus volatil', 'Le plus dense', 'Celui de plus grande masse molaire'],
        answer: 1,
        explanation: 'Le constituant qui a la température d’ébullition la plus basse s’évapore en premier : il est le plus volatil.',
      },
    ],
    tags: ['distillation', 'azéotrope'],
  },
  {
    id: 'n1-chromatographie',
    level: 1,
    domain: 'Chimie générale',
    module: 'Séparer les mélanges',
    chapter: 'Partage',
    order: 3,
    title: 'La chromatographie',
    summary: 'Séparer grâce à deux phases : une phase fixe et un éluant.',
    duration: 13,
    prerequisites: ['n1-distillation'],
    objectives: [
      'Décrire le principe d’une chromatographie sur couche mince',
      'Calculer et interpréter un rapport frontal',
      'Expliquer le rôle de l’éluant',
    ],
    intro:
      'La chromatographie sépare les constituants d’un mélange selon leur affinité relative pour une phase stationnaire et une phase mobile. Elle est très utilisée en analyse (contrôle de pureté, identification).',
    sections: [
      {
        title: 'Chromatographie sur couche mince (CCM)',
        body: [
          'Une fine couche de silice ou d’alumine (phase stationnaire) est déposée sur une plaque. On dépose le mélange en bas, puis on fait migrer un éluant (phase mobile) par capillarité. Chaque constituant migre à une vitesse qui dépend de son partage entre les deux phases.',
          'On révèle les taches (UV, iode, réactif coloré) et on compare leur position à celle de témoins déposés sur la même plaque.',
        ],
        formula: 'Rf = d(constituant) / d(front de solvant)',
        variables: ['Rf : rapport frontal, sans unité, toujours < 1', 'd(constituant) : distance parcourue par la tache depuis le dépôt (cm)', 'd(front) : distance parcourue par le solvant (cm)'],
      },
      {
        title: 'Interpréter un chromatogramme',
        body: [
          'À conditions identiques (plaque, éluant, température), le Rf d’une espèce est une constante. Deux taches à la même hauteur peuvent être la même espèce ; un mélange donne plusieurs taches. Une tache unique pour un produit commercial ne prouve pas la pureté absolue : la CCM a une limite de détection.',
        ],
      },
    ],
    examples: [
      {
        title: 'Calculer un rapport frontal',
        statement: 'Un front de solvant a migré de 6,0 cm ; une tache de 2,4 cm. Quel est son Rf ?',
        steps: ['Rf = d(tache)/d(front).', 'Rf = 2,4 / 6,0 = 0,40.'],
        result: 'Rf = 0,40. La valeur est reproductible si les conditions sont identiques.',
      },
    ],
    keyPoints: [
      'Deux phases : stationnaire (fixe) et mobile (éluant).',
      'Le Rf caractérise une espèce dans des conditions données.',
      'La chromatographie sépare et identifie, mais ne quantifie pas seule.',
    ],
    quiz: [
      {
        prompt: 'Un composé migre de 3,0 cm pour un front de 8,0 cm. Son Rf vaut :',
        choices: ['0,27', '0,38', '2,7', '1,38'],
        answer: 1,
        explanation: 'Rf = 3,0/8,0 = 0,375 ≈ 0,38. Un Rf est toujours inférieur à 1.',
      },
    ],
    tags: ['chromatographie', 'analyse'],
  },
  {
    id: 'n1-mesures-unites',
    level: 1,
    domain: 'Chimie générale',
    module: 'Mesures et incertitudes',
    chapter: 'Grandeurs et unités',
    order: 1,
    title: 'Mesures, unités et conversions',
    summary: 'Les sept grandeurs de base, les préfixes et les conversions sans erreur.',
    duration: 15,
    prerequisites: ['n1-matiere-et-energie'],
    objectives: [
      'Utiliser les unités SI et les préfixes',
      'Convertir une valeur sans changer la quantité physique',
      'Exprimer un résultat avec une unité cohérente',
    ],
    intro:
      'Une mesure n’a de sens qu’accompagnée d’une unité. Le Système international (SI) définit sept grandeurs de base et leurs unités, à partir desquelles toutes les autres se construisent.',
    sections: [
      {
        title: 'Grandeurs de base et préfixes',
        body: [
          'Les sept grandeurs de base sont la longueur (mètre, m), la masse (kilogramme, kg), le temps (seconde, s), le courant électrique (ampère, A), la température (kelvin, K), la quantité de matière (mole, mol) et l’intensité lumineuse (candela, cd).',
          'Les préfixes multiplient par des puissances de 10 : nano (10⁻⁹), micro (10⁻⁶), milli (10⁻³), centi (10⁻²), kilo (10³), méga (10⁶). Un préfixe change l’unité, jamais la valeur mesurée.',
        ],
      },
      {
        title: 'Conversions et pièges',
        body: [
          'Pour convertir, on remplace l’unité par son équivalent en puissance de 10. Les volumes posent le plus de difficultés : 1 L = 1 dm³ = 10⁻³ m³, donc 1 mL = 1 cm³ = 10⁻⁶ m³. Un litre n’est pas un décimètre cube au sens « cube de 1 m » : c’est le cube de 10 cm.',
          'La température se convertit avec T(K) = t(°C) + 273,15 ; les écarts de température sont identiques en K et en °C.',
        ],
        formula: '1 L = 1 dm³ = 1,000 × 10⁻³ m³',
        tip: 'Écrire l’unité dans le calcul évite les erreurs d’un facteur 1 000 : 250 mL = 250 × 10⁻³ L = 0,250 L.',
      },
    ],
    examples: [
      {
        title: 'Conversion composée',
        statement: 'Convertir 2,5 g·cm⁻³ en kg·m⁻³.',
        steps: [
          '1 g = 10⁻³ kg ; 1 cm³ = 10⁻⁶ m³.',
          '2,5 g·cm⁻³ = 2,5 × 10⁻³ kg / 10⁻⁶ m³.',
          '2,5 × 10⁻³ / 10⁻⁶ = 2,5 × 10³ = 2 500 kg·m⁻³.',
        ],
        result: '2,5 g·cm⁻³ = 2,5 × 10³ kg·m⁻³ : c’est l’ordre de grandeur de l’aluminium (2,7 g·cm⁻³).',
      },
    ],
    keyPoints: [
      'Toute valeur doit porter son unité.',
      '1 L = 1 dm³ = 10⁻³ m³ ; 1 mL = 1 cm³.',
      'T(K) = t(°C) + 273,15.',
    ],
    quiz: [
      {
        prompt: 'Combien de m³ représentent 500 cm³ ?',
        choices: ['5,0 × 10⁻⁴ m³', '5,0 × 10⁻² m³', '5,0 × 10² m³', '5,0 × 10⁻⁶ m³'],
        answer: 0,
        explanation: '1 cm³ = 10⁻⁶ m³, donc 500 cm³ = 500 × 10⁻⁶ = 5,0 × 10⁻⁴ m³.',
      },
    ],
    tags: ['unités', 'conversions'],
  },
  {
    id: 'n1-masse-volume-densite',
    level: 1,
    domain: 'Chimie générale',
    module: 'Mesures et incertitudes',
    chapter: 'Grandeurs composées',
    order: 2,
    title: 'Masse, volume, masse volumique et densité',
    summary: 'Mesurer et calculer les grandeurs qui caractérisent un échantillon.',
    duration: 14,
    prerequisites: ['n1-mesures-unites'],
    objectives: [
      'Calculer une masse volumique et l’utiliser pour trouver une masse ou un volume',
      'Distinguer masse volumique et densité',
      'Expliquer la flottaison d’un corps dans un liquide',
    ],
    intro:
      'La masse volumique ρ relie masse et volume d’un échantillon. C’est une grandeur intensive, caractéristique d’une espèce dans des conditions données, et un critère d’identification courant.',
    sections: [
      {
        title: 'Masse volumique',
        body: [
          'ρ = m/V. Elle s’exprime en kg·m⁻³ (SI) ou g·cm⁻³ (usage courant) avec 1 g·cm⁻³ = 1 000 kg·m⁻³. À 20 °C, l’eau vaut 0,998 g·cm⁻³, l’aluminium 2,70 g·cm⁻³, le fer 7,87 g·cm⁻³.',
          'Pour un gaz, la masse volumique dépend fortement de la pression et de la température : on la précise toujours avec les conditions de mesure.',
        ],
        formula: 'ρ = m / V',
        variables: ['ρ : masse volumique (kg·m⁻³)', 'm : masse (kg)', 'V : volume (m³)'],
      },
      {
        title: 'Densité et flottaison',
        body: [
          'La densité d = ρ(corps)/ρ(eau à 4 °C) est un nombre sans unité. Un corps de densité inférieure à 1 flotte sur l’eau ; supérieure à 1, il coule. Un œuf coule dans l’eau douce mais flotte dans l’eau très salée, dont la masse volumique est plus élevée.',
          'La densité des gaz se rapporte souvent à l’air : le dioxyde de carbone (d ≈ 1,52 par rapport à l’air) s’accumule au fond d’un récipient.',
        ],
      },
    ],
    examples: [
      {
        title: 'Masse d’un volume donné',
        statement: 'Quelle est la masse de 250 mL d’éthanol (ρ = 0,789 g·cm⁻³) ?',
        steps: [
          'V = 250 mL = 250 cm³.',
          'm = ρ × V = 0,789 × 250 = 197,25 g.',
        ],
        result: 'm ≈ 197 g, soit environ 0,197 kg.',
      },
    ],
    keyPoints: [
      'ρ = m/V, grandeur intensive caractéristique de l’espèce.',
      'Densité = ρ(corps)/ρ(eau), sans unité.',
      'Un corps flotte si sa masse volumique est inférieure à celle du liquide.',
    ],
    quiz: [
      {
        prompt: 'Un objet de 54 g occupe 20 cm³. Sa masse volumique est :',
        choices: ['2,7 g·cm⁻³', '0,37 g·cm⁻³', '74 g·cm⁻³', '1 080 g·cm⁻³'],
        answer: 0,
        explanation: 'ρ = m/V = 54/20 = 2,7 g·cm⁻³ : valeur compatible avec l’aluminium.',
      },
    ],
    tags: ['masse volumique', 'densité'],
  },
  {
    id: 'n1-notation-chiffres-significatifs',
    level: 1,
    domain: 'Chimie générale',
    module: 'Mesures et incertitudes',
    chapter: 'Écriture des résultats',
    order: 3,
    title: 'Notation scientifique et chiffres significatifs',
    summary: 'Écrire un résultat honnête : ni trop, ni trop peu de chiffres.',
    duration: 14,
    prerequisites: ['n1-masse-volume-densite'],
    objectives: [
      'Écrire un nombre en notation scientifique',
      'Déterminer le nombre de chiffres significatifs d’une mesure',
      'Arrondir un résultat de calcul selon les règles usuelles',
    ],
    intro:
      'La précision d’une mesure limite celle du résultat. Les chiffres significatifs indiquent cette précision ; la notation scientifique sépare la valeur de son ordre de grandeur.',
    sections: [
      {
        title: 'Chiffres significatifs',
        body: [
          'Tous les chiffres d’une mesure sont significatifs, sauf les zéros de position : 0,00420 a trois chiffres significatifs (4, 2, 0), 120 peut en avoir deux ou trois selon l’écriture. Les zéros à droite après la virgule sont significatifs.',
          'Dans un produit ou un quotient, le résultat garde le nombre de chiffres significatifs du facteur le moins précis. Dans une somme, on conserve le nombre de décimales de la donnée la moins précise.',
        ],
        tip: 'Les nombres exacts (coefficients stœchiométriques, définitions) ne limitent pas la précision. Seules les données mesurées le font.',
      },
      {
        title: 'Notation scientifique',
        body: [
          'Un nombre s’écrit a × 10ⁿ avec 1 ≤ |a| < 10. Cette écriture rend l’ordre de grandeur immédiatement lisible : la constante d’Avogadro vaut 6,022 × 10²³ mol⁻¹, la charge élémentaire 1,602 × 10⁻¹⁹ C.',
          'En chimie, on arrondit seulement à la fin du calcul : arrondir à chaque étape accumule les erreurs.',
        ],
        formula: 'N = 6,022 140 76 × 10²³ mol⁻¹',
      },
    ],
    examples: [
      {
        title: 'Chiffres significatifs d’un calcul',
        statement: 'On pèse 2,50 g de sel (balance au centigramme) que l’on dissout dans une fiole de 100,0 mL. Calculer la concentration massique.',
        steps: [
          'c = m/V = 2,50/0,1000 = 25 g·L⁻¹.',
          '2,50 a trois chiffres significatifs, 100,0 en a quatre : le résultat en garde trois.',
        ],
        result: 'c = 25,0 g·L⁻¹ (et non 25,000 g·L⁻¹ : la balance ne le permet pas).',
      },
    ],
    keyPoints: [
      'Les zéros de position ne sont pas significatifs.',
      'Produit/quotient : le facteur le moins précis impose le nombre de chiffres.',
      'Arrondir uniquement à la fin du calcul.',
    ],
    quiz: [
      {
        prompt: 'Combien de chiffres significatifs dans 0,03050 ?',
        choices: ['3', '4', '5', '6'],
        answer: 1,
        explanation: 'Les zéros de tête ne comptent pas ; on garde 3, 0, 5, 0 : quatre chiffres significatifs.',
      },
    ],
    tags: ['précision', 'arrondis'],
  },
];

export const LEVEL_2: Lesson[] = [
  {
    id: 'n2-modeles-atomiques',
    level: 2,
    domain: 'Chimie générale',
    module: 'Modèles de l’atome',
    chapter: 'Histoire des modèles',
    order: 1,
    title: 'Histoire des modèles atomiques',
    summary: 'De Dalton à Bohr : comment une expérience fait évoluer un modèle.',
    duration: 16,
    prerequisites: ['n1-transformations-chimiques'],
    objectives: [
      'Situer Dalton, Thomson, Rutherford et Bohr dans l’histoire des modèles',
      'Relier chaque modèle à une observation expérimentale',
      'Expliquer pourquoi un modèle scientifique est provisoire',
    ],
    intro:
      'Le mot « atome » vient du grec atomos, « insécable ». Le modèle actuel n’a plus grand-chose à voir avec cette idée : chaque progrès est venu d’une expérience qui contredisait le modèle précédent.',
    sections: [
      {
        title: 'De la boule pleine au noyau',
        body: [
          'Dalton (1803) propose des atomes indivisibles et identiques pour un même élément, afin d’expliquer les proportions définies des combinaisons chimiques. Thomson (1897) découvre l’électron et imagine une sphère de charge positive dans laquelle les électrons sont dispersés.',
          'Rutherford (1911) envoie des particules α sur une feuille d’or : la plupart passent, une infime partie est déviée fortement. Conclusion : la charge positive et la masse sont concentrées dans un noyau minuscule, autour duquel les électrons se déplacent dans un espace essentiellement vide.',
        ],
        tip: 'Le noyau occupe environ 10⁻¹⁴ du volume de l’atome mais concentre plus de 99,9 % de sa masse : si le noyau avait la taille d’une bille de 1 cm, l’atome aurait quelques centaines de mètres.',
      },
      {
        title: 'Bohr et la quantification',
        body: [
          'Le modèle de Rutherford est instable : un électron en orbite devrait rayonner et tomber sur le noyau. Bohr (1913) postule que l’électron ne peut occuper que certaines orbites d’énergie quantifiée et qu’un photon est émis lors d’une transition entre deux niveaux.',
          'Ce modèle explique remarquablement le spectre de l’hydrogène, mais échoue pour les atomes polyélectroniques : il sera remplacé par le modèle quantique (niveau 19).',
        ],
        formula: 'ΔE = h · ν',
        variables: ['ΔE : variation d’énergie entre deux niveaux (J)', 'h : constante de Planck, 6,626 × 10⁻³⁴ J·s', 'ν : fréquence du photon (Hz)'],
      },
    ],
    examples: [
      {
        title: 'Interpréter l’expérience de Rutherford',
        statement: 'Pourquoi l’observation de particules α déviées à plus de 90° a-t-elle invalidé le modèle de Thomson ?',
        steps: [
          'Dans le modèle de Thomson, la charge positive est répartie : le champ électrique local reste faible.',
          'Une particule α rapide ne pourrait donc être que très légèrement déviée.',
          'Une forte déviation exige une concentration de charge positive massive : le noyau.',
        ],
        result: 'L’expérience impose un noyau dense et positif : c’est le modèle planétaire de Rutherford.',
      },
    ],
    keyPoints: [
      'Dalton : atomes indivisibles et proportions définies.',
      'Thomson : électron découvert, charge positive diffuse.',
      'Rutherford : noyau dense et positif ; Bohr : niveaux d’énergie quantifiés.',
    ],
    quiz: [
      {
        prompt: 'Quelle expérience a mis en évidence le noyau atomique ?',
        choices: ['La découverte de l’électron par Thomson', 'La diffusion des particules α par une feuille d’or', 'Le spectre de l’hydrogène', 'La loi de conservation de la masse'],
        answer: 1,
        explanation: 'La déviation d’une faible fraction des particules α a révélé une charge positive concentrée : le noyau (Rutherford, 1911).',
      },
    ],
    tags: ['histoire', 'modèles'],
  },
  {
    id: 'n2-modele-quantique',
    level: 2,
    domain: 'Chimie générale',
    module: 'Modèles de l’atome',
    chapter: 'Modèle actuel',
    order: 2,
    title: 'Le modèle quantique de l’atome',
    summary: 'Un électron décrit par une probabilité de présence, pas par une trajectoire.',
    duration: 15,
    prerequisites: ['n2-modeles-atomiques'],
    objectives: [
      'Définir une orbitale atomique',
      'Expliquer la notion de probabilité de présence',
      'Distinguer orbitale et orbite',
    ],
    intro:
      'Le modèle quantique abandonne la trajectoire au profit d’une fonction d’onde. On ne peut pas savoir où se trouve exactement un électron, mais on peut calculer la probabilité de le trouver dans un volume donné.',
    sections: [
      {
        title: 'Orbitale atomique',
        body: [
          'Une orbitale atomique est une région de l’espace où la probabilité de trouver l’électron est élevée (souvent définie par une surface contenant 90 % de la densité de probabilité). Elle est caractérisée par trois nombres quantiques n, ℓ et m.',
          'Les orbitales s sont sphériques ; les orbitales p ont deux lobes séparés par un plan nodal ; les orbitales d ont quatre lobes (ou un lobe et un tore).',
        ],
        tip: 'Une orbitale n’est pas un « contenant » : c’est une fonction mathématique dont le carré donne la densité de probabilité. Le signe de la fonction d’onde intervient dans les recouvrements (niveau 19).',
      },
      {
        title: 'Conséquences pour la chimie',
        body: [
          'La forme des orbitales explique la géométrie des molécules, la direction des liaisons et la réactivité. Le principe d’exclusion de Pauli impose au maximum deux électrons par orbitale, de spins opposés : c’est l’origine de la structure en couches.',
        ],
      },
    ],
    definitions: [
      { term: 'Orbitale atomique', text: 'Fonction d’onde décrivant l’état d’un électron dans un atome ; son carré donne la densité de probabilité de présence.' },
      { term: 'Nœud', text: 'Surface où la probabilité de présence de l’électron est nulle.' },
    ],
    examples: [
      {
        title: 'Orbitale ou orbite ?',
        statement: 'Un manuel ancien parle d’un « électron sur son orbite ». Que faut-il corriger ?',
        steps: [
          'Le terme « orbite » suggère une trajectoire définie, incompatible avec l’indétermination quantique.',
          'Le modèle actuel parle d’orbitale : région de probabilité de présence.',
        ],
        result: 'Il faut dire « l’électron occupe une orbitale » : la position n’est connue que statistiquement.',
      },
    ],
    keyPoints: [
      'Une orbitale décrit une probabilité de présence, pas une trajectoire.',
      'Trois nombres quantiques n, ℓ, m caractérisent une orbitale.',
      'Deux électrons maximum par orbitale, de spins opposés.',
    ],
    quiz: [
      {
        prompt: 'Que décrit une orbitale atomique ?',
        choices: ['La trajectoire exacte de l’électron', 'La probabilité de présence de l’électron', 'La masse du noyau', 'La charge du noyau'],
        answer: 1,
        explanation: 'Une orbitale est une fonction d’onde : son carré donne la densité de probabilité de présence.',
      },
    ],
    tags: ['quantique', 'orbitales'],
  },
  {
    id: 'n2-particules-subatomiques',
    level: 2,
    domain: 'Chimie générale',
    module: 'Composition de l’atome',
    chapter: 'Particules',
    order: 1,
    title: 'Protons, neutrons et électrons',
    summary: 'Charges, masses et localisation des particules constitutives de l’atome.',
    duration: 12,
    prerequisites: ['n2-modeles-atomiques'],
    objectives: [
      'Donner la charge et la masse des trois particules principales',
      'Expliquer la cohésion du noyau',
      'Justifier la neutralité électrique d’un atome',
    ],
    intro:
      'Un atome est constitué d’un noyau de protons et de neutrons, entouré d’électrons. Sa neutralité électrique découle de l’égalité entre le nombre de protons et le nombre d’électrons.',
    sections: [
      {
        title: 'Trois particules, trois rôles',
        body: [
          'Le proton porte la charge +e (e = 1,602 × 10⁻¹⁹ C) et une masse de 1,672 6 × 10⁻²⁷ kg. Le neutron, de charge nulle, a une masse très voisine (1,674 9 × 10⁻²⁷ kg). L’électron, de charge −e, est environ 1 836 fois plus léger (9,109 × 10⁻³¹ kg).',
          'Le noyau concentre la masse et la charge positive ; les électrons, très légers, occupent le volume et déterminent les propriétés chimiques.',
        ],
        formula: 'm(proton) ≈ m(neutron) ≈ 1 u avec 1 u = 1,660 54 × 10⁻²⁷ kg',
      },
      {
        title: 'Cohésion du noyau',
        body: [
          'Les protons se repoussent électriquement. La cohésion est assurée par l’interaction forte, attractive à très courte distance, qui s’exerce entre nucléons. Au-delà d’un certain nombre de protons, il faut davantage de neutrons pour stabiliser le noyau, ce qui explique la vallée de stabilité.',
        ],
        tip: 'La masse d’un noyau est inférieure à la somme des masses de ses nucléons séparés : la différence (défaut de masse) correspond à l’énergie de liaison, selon E = mc².',
      },
    ],
    examples: [
      {
        title: 'Comparer les masses',
        statement: 'Combien de fois le noyau d’hydrogène est-il plus lourd que son électron ?',
        steps: [
          'm(proton)/m(électron) = 1,672 6 × 10⁻²⁷ / 9,109 × 10⁻³¹.',
          '= 1 836 environ.',
        ],
        result: 'Le proton est environ 1 836 fois plus lourd que l’électron : la masse de l’atome est portée par le noyau.',
      },
    ],
    keyPoints: [
      'Proton : +e ; neutron : 0 ; électron : −e.',
      'Le noyau porte presque toute la masse.',
      'L’interaction forte assure la cohésion du noyau.',
    ],
    quiz: [
      {
        prompt: 'Un atome neutre de numéro atomique Z possède :',
        choices: ['Z neutrons', 'Z électrons', 'Z + 1 électrons', 'Autant de protons que de neutrons'],
        answer: 1,
        explanation: 'La neutralité impose autant d’électrons que de protons, donc Z électrons.',
      },
    ],
    tags: ['atome', 'particules'],
  },
  {
    id: 'n2-z-et-a',
    level: 2,
    domain: 'Chimie générale',
    module: 'Composition de l’atome',
    chapter: 'Écriture du noyau',
    order: 2,
    title: 'Numéro atomique et nombre de masse',
    summary: 'Z, A et N : lire la notation symbolique d’un noyau.',
    duration: 13,
    prerequisites: ['n2-particules-subatomiques'],
    objectives: [
      'Utiliser la notation ᴬZX',
      'Calculer le nombre de neutrons d’un noyau',
      'Distinguer nombre de masse et masse molaire',
    ],
    intro:
      'Le numéro atomique Z identifie l’élément ; le nombre de masse A compte les nucléons. Leur différence donne le nombre de neutrons, qui peut varier pour un même élément.',
    sections: [
      {
        title: 'Notation et calculs',
        body: [
          'On écrit ᴬZX : A en haut à gauche (nucléons), Z en bas à gauche (protons), X le symbole. Exemple : ²³₁₁Na a Z = 11 protons, A = 23 nucléons, donc N = A − Z = 12 neutrons.',
          'Z détermine l’élément et sa place dans le tableau périodique. Changer Z change d’élément ; changer N change seulement d’isotope.',
        ],
        formula: 'A = Z + N',
        variables: ['A : nombre de masse (nucléons)', 'Z : numéro atomique (protons)', 'N : nombre de neutrons'],
      },
      {
        title: 'Ne pas confondre A et masse molaire',
        body: [
          'A est un nombre entier de nucléons. La masse molaire atomique est une grandeur en g·mol⁻¹, proche de A mais non égale : elle tient compte de la composition isotopique naturelle et du défaut de masse. Pour le chlore, A vaut 35 ou 37 selon l’isotope, alors que M = 35,45 g·mol⁻¹.',
        ],
      },
    ],
    examples: [
      {
        title: 'Analyser un noyau',
        statement: 'Le noyau ⁵⁶₂₆Fe : donner Z, A, N et le nombre d’électrons de l’atome neutre.',
        steps: ['Z = 26 protons.', 'A = 56 nucléons, donc N = 56 − 26 = 30 neutrons.', 'Atome neutre : 26 électrons.'],
        result: '²⁶ protons, 30 neutrons, 26 électrons : c’est l’isotope le plus abondant du fer (91,75 %).',
      },
    ],
    keyPoints: [
      'Z = protons = identité de l’élément.',
      'A = protons + neutrons.',
      'A n’est pas la masse molaire : celle-ci est une moyenne pondérée.',
    ],
    quiz: [
      {
        prompt: 'Combien de neutrons contient ³⁷₁₇Cl ?',
        choices: ['17', '20', '37', '54'],
        answer: 1,
        explanation: 'N = A − Z = 37 − 17 = 20 neutrons.',
      },
    ],
    tags: ['noyau', 'notation'],
  },
  {
    id: 'n2-isotopes',
    level: 2,
    domain: 'Chimie générale',
    module: 'Composition de l’atome',
    chapter: 'Isotopes',
    order: 3,
    title: 'Les isotopes',
    summary: 'Même élément, nombres de neutrons différents : abondance et masse moyenne.',
    duration: 14,
    prerequisites: ['n2-z-et-a'],
    objectives: [
      'Définir un isotope et citer deux exemples',
      'Calculer une masse molaire moyenne à partir des abondances',
      'Distinguer isotopes stables et radioactifs',
    ],
    intro:
      'Deux isotopes ont le même Z mais des A différents. Leurs propriétés chimiques sont presque identiques, car elles dépendent des électrons ; leurs propriétés nucléaires, elles, diffèrent.',
    sections: [
      {
        title: 'Abondance et masse molaire',
        body: [
          'La masse molaire d’un élément est la moyenne des masses de ses isotopes pondérée par leurs abondances naturelles. Le chlore contient 75,76 % de ³⁵Cl (34,969 u) et 24,24 % de ³⁷Cl (36,966 u), d’où M ≈ 35,45 g·mol⁻¹.',
          'L’effet isotopique devient mesurable sur les propriétés physiques (densité, point d’ébullition) et, pour l’hydrogène, sur la cinétique (effet isotopique cinétique).',
        ],
        formula: 'M̄ = Σ (xᵢ · Mᵢ) avec Σ xᵢ = 1',
        variables: ['M̄ : masse molaire moyenne (g·mol⁻¹)', 'xᵢ : abondance relative de l’isotope i (fraction)', 'Mᵢ : masse molaire de l’isotope i (g·mol⁻¹)'],
      },
      {
        title: 'Stabilité et radioactivité',
        body: [
          'Certains isotopes sont stables (¹²C, ¹⁶O), d’autres radioactifs (¹⁴C, ²³⁵U, ⁶⁰Co). La demi-vie caractérise leur décroissance. La datation au carbone 14 repose sur la proportion constante de ¹⁴C dans les organismes vivants et sa diminution après la mort.',
        ],
      },
    ],
    examples: [
      {
        title: 'Masse molaire moyenne',
        statement: 'Le brome contient 50,69 % de ⁷⁹Br (78,918 u) et 49,31 % de ⁸¹Br (80,916 u). Calculer M.',
        steps: [
          'M = 0,5069 × 78,918 + 0,4931 × 80,916.',
          '= 40,00 + 39,90 = 79,90 g·mol⁻¹.',
        ],
        result: 'M(Br) ≈ 79,90 g·mol⁻¹, valeur des tables périodiques.',
      },
    ],
    keyPoints: [
      'Isotopes : même Z, A différent.',
      'La masse molaire est une moyenne pondérée par les abondances.',
      'Les isotopes radioactifs sont utilisés en datation et en médecine.',
    ],
    quiz: [
      {
        prompt: 'Deux isotopes d’un même élément diffèrent par :',
        choices: ['Le nombre de protons', 'Le nombre d’électrons', 'Le nombre de neutrons', 'La charge du noyau'],
        answer: 2,
        explanation: 'Même Z, donc même élément : seule la composition en neutrons change.',
      },
    ],
    tags: ['isotopes', 'abondance'],
  },
  {
    id: 'n2-ions',
    level: 2,
    domain: 'Chimie générale',
    module: 'Composition de l’atome',
    chapter: 'Ions',
    order: 4,
    title: 'Ions : cations et anions',
    summary: 'Un atome qui gagne ou perd des électrons devient un ion.',
    duration: 13,
    prerequisites: ['n2-z-et-a'],
    objectives: [
      'Définir cation et anion',
      'Prédire la charge d’un ion à partir de sa position dans le tableau',
      'Écrire la formule d’un composé ionique électriquement neutre',
    ],
    intro:
      'Les électrons de valence peuvent être perdus ou gagnés : l’atome devient un ion monoatomique. Les métaux forment surtout des cations, les non-métaux des anions.',
    sections: [
      {
        title: 'Cations et anions',
        body: [
          'Un cation résulte de la perte d’électrons : il est chargé positivement (Na⁺, Mg²⁺, Al³⁺, Fe²⁺, Fe³⁺). Un anion résulte d’un gain d’électrons : il est chargé négativement (Cl⁻, O²⁻, N³⁻, S²⁻).',
          'La charge se place en exposant : ion sodium Na⁺, ion sulfate SO₄²⁻. Le nombre de charges n’est pas le nombre d’électrons : Na⁺ possède 10 électrons.',
        ],
      },
      {
        title: 'Composés ioniques neutres',
        body: [
          'Un solide ionique est électriquement neutre : les charges s’équilibrent. Pour écrire sa formule, on combine les ions en respectant cette neutralité : Ca²⁺ + 2 Cl⁻ donne CaCl₂ ; Al³⁺ + 3 Cl⁻ donne AlCl₃ ; Mg²⁺ + 2 OH⁻ donne Mg(OH)₂.',
        ],
        tip: 'Na⁺ possède 11 protons et 10 électrons ; Cl⁻ possède 17 protons et 18 électrons. La charge est la différence protons − électrons.',
      },
    ],
    examples: [
      {
        title: 'Formule d’un composé ionique',
        statement: 'Quelle est la formule du sulfate d’aluminium, formé de Al³⁺ et SO₄²⁻ ?',
        steps: [
          'Plus petit multiple commun des charges : 6.',
          'Il faut 2 Al³⁺ (6+) et 3 SO₄²⁻ (6−).',
          'Formule : Al₂(SO₄)₃.',
        ],
        result: 'Al₂(SO₄)₃ : la neutralité électrique impose 2 cations pour 3 anions.',
      },
    ],
    keyPoints: [
      'Cation = perte d’électrons (charge +) ; anion = gain (charge −).',
      'La charge ne correspond pas au nombre d’électrons.',
      'Un composé ionique est globalement neutre.',
    ],
    quiz: [
      {
        prompt: 'Combien d’électrons possède l’ion Mg²⁺ (Z = 12) ?',
        choices: ['10', '12', '14', '24'],
        answer: 0,
        explanation: 'Mg²⁺ a perdu 2 électrons : 12 − 2 = 10 électrons.',
      },
    ],
    tags: ['ions', 'formules'],
  },
  {
    id: 'n2-configuration-electronique',
    level: 2,
    domain: 'Chimie générale',
    module: 'Configuration électronique',
    chapter: 'Couches et sous-couches',
    order: 1,
    title: 'Configuration électronique',
    summary: 'Remplir les couches et sous-couches dans l’ordre de l’énergie croissante.',
    duration: 18,
    prerequisites: ['n2-modele-quantique'],
    objectives: [
      'Écrire la configuration électronique d’un atome des trois premières périodes',
      'Utiliser la règle de Klechkowski',
      'Relier configuration et position dans le tableau périodique',
    ],
    intro:
      'Les électrons occupent les orbitales par énergie croissante. La configuration électronique, notée en puissances de 2, 6, 10, 14, explique la position de l’élément et ses propriétés chimiques.',
    sections: [
      {
        title: 'Ordre de remplissage',
        body: [
          'On remplit selon l’ordre 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p (règle de Klechkowski, ou ordre de Madelung). Chaque sous-couche s, p, d, f contient respectivement 1, 3, 5, 7 orbitales, soit 2, 6, 10, 14 électrons au maximum.',
          'Exemples : Na (Z = 11) : 1s² 2s² 2p⁶ 3s¹ ; Cl (Z = 17) : 1s² 2s² 2p⁶ 3s² 3p⁵ ; Fe (Z = 26) : 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶.',
        ],
        formula: '1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s',
      },
      {
        title: 'Électrons de valence et blocs',
        body: [
          'Les électrons de valence sont ceux de la couche externe (ns, np) ; les électrons d et f sont dits internes. La colonne du tableau périodique correspond au nombre d’électrons de valence : bloc s (groupes 1-2), bloc p (13-18), bloc d (3-12), bloc f (lanthanides et actinides).',
          'Le gaz noble qui précède permet une notation abrégée : Fe = [Ar] 3d⁶ 4s², où [Ar] = 1s² 2s² 2p⁶ 3s² 3p⁶.',
        ],
        tip: 'La sous-couche 4s est remplie avant 3d car son énergie est plus basse pour les atomes neutres. Pour les cations de transition, on retire d’abord les électrons 4s : Fe²⁺ = [Ar] 3d⁶.',
      },
    ],
    examples: [
      {
        title: 'Configuration du soufre',
        statement: 'Écrire la configuration électronique de S (Z = 16) et donner ses électrons de valence.',
        steps: [
          '1s² (2), 2s² (4), 2p⁶ (10), 3s² (12), 3p⁴ (16).',
          'Configuration : 1s² 2s² 2p⁶ 3s² 3p⁴.',
          'Électrons de valence : 3s² 3p⁴, soit 6 électrons : groupe 16, période 3.',
        ],
        result: 'S = [Ne] 3s² 3p⁴, six électrons de valence, deux électrons manquent pour l’octet.',
      },
    ],
    keyPoints: [
      'Ordre de Klechkowski : 1s 2s 2p 3s 3p 4s 3d 4p…',
      'Capacités maximales : s², p⁶, d¹⁰, f¹⁴.',
      'Le nombre d’électrons de valence donne la colonne.',
    ],
    quiz: [
      {
        prompt: 'Quelle est la configuration électronique de l’ion Cl⁻ (Z = 17) ?',
        choices: ['1s² 2s² 2p⁶ 3s² 3p⁴', '1s² 2s² 2p⁶ 3s² 3p⁶', '1s² 2s² 2p⁶ 3s² 3p⁵ 4s¹', '1s² 2s² 2p⁶ 3s¹'],
        answer: 1,
        explanation: 'Cl⁻ a 18 électrons : la sous-couche 3p est complète, configuration identique à celle de l’argon.',
      },
    ],
    tags: ['configuration', 'valence'],
  },
  {
    id: 'n2-orbitales-nombres-quantiques',
    level: 2,
    domain: 'Chimie générale',
    module: 'Configuration électronique',
    chapter: 'Nombres quantiques',
    order: 2,
    title: 'Orbitales et nombres quantiques',
    summary: 'n, ℓ, mℓ et ms : les quatre nombres qui décrivent un électron.',
    duration: 17,
    prerequisites: ['n2-configuration-electronique'],
    objectives: [
      'Attribuer les nombres quantiques autorisés à une orbitale',
      'Relier ℓ au type d’orbitale (s, p, d, f)',
      'Expliquer le rôle du spin',
    ],
    intro:
      'Quatre nombres quantiques suffisent à décrire l’état d’un électron dans un atome. Trois définissent l’orbitale, le quatrième son spin.',
    sections: [
      {
        title: 'Les trois nombres de l’orbitale',
        body: [
          'n est le nombre quantique principal (n ≥ 1) : il fixe la couche et l’énergie. ℓ, de 0 à n − 1, fixe la sous-couche : 0 = s, 1 = p, 2 = d, 3 = f. mℓ, entier de −ℓ à +ℓ, distingue les orbitales d’une même sous-couche : 1 pour s, 3 pour p, 5 pour d, 7 pour f.',
          'Une orbitale est donc désignée par n et ℓ, par exemple 3p : n = 3, ℓ = 1, mℓ ∈ {−1, 0, +1}.',
        ],
        formula: 'ℓ = 0, 1, …, n − 1 ; mℓ = −ℓ, …, 0, …, +ℓ',
      },
      {
        title: 'Le spin',
        body: [
          'ms vaut +1/2 ou −1/2. Le principe d’exclusion de Pauli interdit à deux électrons d’un même atome d’avoir les quatre nombres quantiques identiques : une orbitale contient au plus deux électrons, de spins opposés.',
          'Le spin explique le magnétisme : une sous-couche à moitié remplie avec des spins parallèles donne un atome paramagnétique.',
        ],
      },
    ],
    examples: [
      {
        title: 'Nombres quantiques de 2p',
        statement: 'Quelles orbitales composent la sous-couche 2p et combien d’électrons peut-elle contenir ?',
        steps: [
          'n = 2, ℓ = 1.',
          'mℓ = −1, 0, +1 : trois orbitales.',
          'Deux électrons par orbitale : six électrons maximum.',
        ],
        result: '2p comporte trois orbitales et contient jusqu’à six électrons.',
      },
    ],
    keyPoints: [
      'n : couche ; ℓ : sous-couche ; mℓ : orbitale ; ms : spin.',
      'Nombre d’orbitales d’une sous-couche : 2ℓ + 1.',
      'Deux électrons maximum par orbitale (Pauli).',
    ],
    quiz: [
      {
        prompt: 'Combien d’orbitales compte une sous-couche d (ℓ = 2) ?',
        choices: ['1', '3', '5', '7'],
        answer: 2,
        explanation: '2ℓ + 1 = 5 orbitales, contenant jusqu’à 10 électrons.',
      },
    ],
    tags: ['quantique', 'orbitales'],
  },
  {
    id: 'n2-regles-de-remplissage',
    level: 2,
    domain: 'Chimie générale',
    module: 'Configuration électronique',
    chapter: 'Règles et exceptions',
    order: 3,
    title: 'Aufbau, Pauli, Hund et les exceptions',
    summary: 'Trois règles de remplissage et les cas particuliers du chrome et du cuivre.',
    duration: 16,
    prerequisites: ['n2-orbitales-nombres-quantiques'],
    objectives: [
      'Appliquer les règles d’Aufbau, de Pauli et de Hund',
      'Justifier la stabilité des sous-couches à moitié remplies ou pleines',
      'Écrire la configuration de Cr et Cu',
    ],
    intro:
      'Remplir une configuration électronique suit trois règles simples. Les exceptions observées pour le chrome et le cuivre montrent que la stabilité d’une sous-couche complète ou à moitié complète peut l’emporter sur l’ordre strict des énergies.',
    sections: [
      {
        title: 'Les trois règles',
        body: [
          'Aufbau : on remplit les orbitales par énergie croissante. Pauli : au plus deux électrons par orbitale, de spins opposés. Hund : dans une même sous-couche, on place d’abord un électron par orbitale avec des spins parallèles, ce qui minimise la répulsion électrostatique.',
          'D’où l’écriture du carbone (2p²) : trois orbitales 2p, deux électrons célibataires parallèles, et non une paire dans une seule orbitale.',
        ],
        formula: 'C : 1s² 2s² 2p² — 2p : ↑ ↑ _',
      },
      {
        title: 'Les exceptions',
        body: [
          'Pour le chrome (Z = 24), la configuration attendue 3d⁴ 4s² est remplacée par 3d⁵ 4s¹ : la sous-couche 3d à moitié pleine et la 4s à moitié pleine confèrent une stabilité supplémentaire. Pour le cuivre (Z = 29), on obtient 3d¹⁰ 4s¹ (sous-couche d pleine).',
          'Ces exceptions ne sont pas des règles générales : elles concernent surtout Cr, Cu, Nb, Mo, Ru, Rh, Pd, Ag, Pt, Au et quelques lanthanides.',
        ],
        tip: 'Écrire « 3d⁵ 4s¹ » et non « 4s¹ 3d⁵ » : on range par n croissant après avoir rempli dans l’ordre énergétique.',
      },
    ],
    examples: [
      {
        title: 'Configuration du cuivre',
        statement: 'Écrire la configuration électronique de Cu (Z = 29).',
        steps: [
          'Ordre théorique : [Ar] 4s² 3d⁹.',
          'Exception : [Ar] 3d¹⁰ 4s¹, sous-couche d pleine.',
        ],
        result: 'Cu = [Ar] 3d¹⁰ 4s¹ : un électron célibataire en 4s, d’où la conductivité et la chimie du cuivre(I) et (II).',
      },
    ],
    keyPoints: [
      'Aufbau : énergie croissante ; Pauli : 2 e⁻ max par orbitale ; Hund : spins parallèles d’abord.',
      'Les sous-couches pleines ou à moitié pleines sont plus stables.',
      'Cr et Cu sont les exceptions classiques.',
    ],
    quiz: [
      {
        prompt: 'Que dit la règle de Hund ?',
        choices: [
          'On remplit d’abord les orbitales de plus basse énergie',
          'On place un électron par orbitale avant d’apparier',
          'Deux électrons par orbitale maximum',
          'Les électrons occupent toujours l’orbitale 1s',
        ],
        answer: 1,
        explanation: 'Hund maximise le nombre d’électrons célibataires de spins parallèles dans une sous-couche.',
      },
    ],
    tags: ['règles', 'exceptions'],
  },
];
