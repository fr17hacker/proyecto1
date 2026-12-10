import type { Lesson } from '../lib/curriculum';

/**
 * Niveaux 3 à 6 : tableau périodique, liaisons et structures, formules et équations,
 * stœchiométrie. Références : IUPAC (nomenclature, Gold Book), NIST (données atomiques),
 * OpenStax Chemistry 2e (ch. 6 à 9), Housecroft & Sharpe (Inorganic Chemistry).
 */

export const LEVEL_3: Lesson[] = [
  {
    id: 'n3-organisation',
    level: 3,
    domain: 'Chimie générale',
    module: 'Organisation du tableau',
    chapter: 'Périodes, groupes, blocs',
    order: 1,
    title: 'Organisation du tableau périodique',
    summary: 'Périodes, groupes et blocs : lire une position et en déduire une configuration.',
    duration: 15,
    prerequisites: ['n2-configuration-electronique'],
    objectives: [
      'Situer un élément à partir de sa configuration électronique',
      'Distinguer période, groupe et bloc',
      'Écrire la configuration de valence d’un élément du bloc p',
    ],
    intro:
      'Le tableau périodique classe les éléments par numéro atomique croissant et par configuration électronique de valence. Sa forme actuelle découle directement de l’ordre de remplissage des orbitales.',
    sections: [
      {
        title: 'Périodes et groupes',
        body: [
          'Une période est une ligne : son numéro est celui de la couche externe occupée. Les périodes 1, 2 et 3 comptent 2, 8 et 8 éléments ; les périodes 4 et 5 en comptent 18 ; les périodes 6 et 7 en comptent 32 (14 éléments de la série f sont présentés séparément).',
          'Les 18 colonnes sont les groupes. Le groupe 1 (alcalins) correspond à ns¹, le groupe 2 à ns², les groupes 13 à 18 à ns² np¹ à ns² np⁶, et les groupes 3 à 12 (métaux de transition) au remplissage des sous-couches d.',
        ],
        formula: 'Groupe 17 : ns² np⁵ — Groupe 18 : ns² np⁶ (couche saturée)',
      },
      {
        title: 'Les blocs s, p, d, f',
        body: [
          'Le bloc indique la sous-couche en cours de remplissage : bloc s (groupes 1-2 et He), bloc p (13-18), bloc d (3-12), bloc f (lanthanides et actinides). Cette organisation explique les analogies verticales : les éléments d’un même groupe ont le même nombre d’électrons de valence.',
        ],
        tip: 'L’hydrogène est placé dans le groupe 1 mais n’est pas un métal alcalin : il a un comportement de non-métal et forme H⁺ ou H⁻. L’hélium est en groupe 18 car 1s² est saturée.',
      },
    ],
    examples: [
      {
        title: 'Situer un élément',
        statement: 'Où se trouve l’élément de Z = 34 ?',
        steps: [
          'Configuration : [Ar] 3d¹⁰ 4s² 4p⁴ (34 électrons).',
          'Couche externe n = 4 : 4ᵉ période.',
          '4s² 4p⁴ : 6 électrons de valence → groupe 16, bloc p.',
        ],
        result: 'Z = 34 est le sélénium, période 4, groupe 16, sous la famille de l’oxygène et du soufre.',
      },
    ],
    keyPoints: [
      'Période = numéro de la couche de valence.',
      'Groupe = nombre d’électrons de valence.',
      'Bloc = sous-couche en cours de remplissage.',
    ],
    quiz: [
      {
        prompt: 'Un élément de configuration [Ne] 3s² 3p³ appartient au groupe :',
        choices: ['3', '13', '15', '17'],
        answer: 2,
        explanation: '5 électrons de valence (3s² 3p³) : groupe 15, colonne de l’azote et du phosphore.',
      },
    ],
    tags: ['tableau périodique', 'configuration'],
  },
  {
    id: 'n3-familles',
    level: 3,
    domain: 'Chimie générale',
    module: 'Organisation du tableau',
    chapter: 'Familles chimiques',
    order: 2,
    title: 'Les familles chimiques',
    summary: 'Alcalins, alcalino-terreux, halogènes, gaz nobles, transition, lanthanides, actinides.',
    duration: 16,
    prerequisites: ['n3-organisation'],
    objectives: [
      'Nommer les principales familles et leur configuration de valence',
      'Prédire l’ion le plus courant d’un élément d’une famille',
      'Expliquer la faible réactivité des gaz nobles',
    ],
    intro:
      'Une famille rassemble des éléments de même configuration de valence, donc de propriétés chimiques voisines. Le degré d’oxydation typique et la réactivité découlent de la proximité de la couche saturée.',
    sections: [
      {
        title: 'Familles principales',
        body: [
          'Les alcalins (groupe 1, sauf H) ont un électron de valence : ils perdent facilement un électron et forment des cations M⁺ ; leur réactivité croît du lithium au francium. Les alcalino-terreux (groupe 2) forment M²⁺.',
          'Les halogènes (groupe 17) ont sept électrons de valence : ils gagnent un électron et forment X⁻ ; le fluor est le plus réactif et le plus électronégatif des éléments. Les gaz nobles (groupe 18) ont une couche saturée : leur réactivité est très faible, ce qui a permis de les utiliser comme atmosphères inertes.',
        ],
        tip: 'Les gaz nobles ne sont pas totalement inertes : XeF₂, XeF₄, XeO₃ et KrF₂ existent. La première synthèse (Bartlett, 1962) a montré que le xénon réagit avec des oxydants très puissants.',
      },
      {
        title: 'Métaux de transition, lanthanides, actinides',
        body: [
          'Les métaux de transition (groupes 3-12) ont une sous-couche d partiellement remplie : ils présentent plusieurs degrés d’oxydation, forment des complexes colorés et catalysent de nombreuses réactions (fer, cuivre, manganèse).',
          'Les lanthanides (4f) et les actinides (5f) sont regroupés à part ; tous les actinides sont radioactifs. Ces éléments ont des propriétés très voisines au sein d’une même série, car les électrons f sont internes.',
        ],
      },
    ],
    examples: [
      {
        title: 'Prédire un ion',
        statement: 'Quel ion forme le calcium (Z = 20) et pourquoi ?',
        steps: [
          'Ca : [Ar] 4s².',
          'La perte de deux électrons 4s conduit à la configuration [Ar], celle de l’argon.',
        ],
        result: 'Ca²⁺ : configuration de gaz noble, très stable, d’où la prédominance de l’état +II.',
      },
    ],
    keyPoints: [
      'Même groupe = même nombre d’électrons de valence = propriétés voisines.',
      'Alcalins → M⁺ ; alcalino-terreux → M²⁺ ; halogènes → X⁻.',
      'Les métaux de transition ont plusieurs degrés d’oxydation.',
    ],
    quiz: [
      {
        prompt: 'Quel ion est le plus attendu pour le brome ?',
        choices: ['Br⁺', 'Br²⁺', 'Br⁻', 'Br²⁻'],
        answer: 2,
        explanation: 'Brome : [Ar] 3d¹⁰ 4s² 4p⁵ ; le gain d’un électron complète 4p⁶ (configuration du krypton) : Br⁻.',
      },
    ],
    tags: ['familles', 'ions'],
  },
  {
    id: 'n3-tendances',
    level: 3,
    domain: 'Chimie générale',
    module: 'Organisation du tableau',
    chapter: 'Tendances périodiques',
    order: 3,
    title: 'Tendances périodiques',
    summary: 'Rayon atomique, énergie d’ionisation, affinité électronique, électronégativité.',
    duration: 18,
    prerequisites: ['n3-familles'],
    objectives: [
      'Expliquer l’évolution du rayon atomique dans une période et dans un groupe',
      'Relier charge nucléaire effective et énergie d’ionisation',
      'Comparer l’électronégativité de quelques éléments',
    ],
    intro:
      'Les propriétés atomiques varient de façon régulière dans le tableau. Elles s’expliquent par deux effets concurrents : l’attraction du noyau, qui augmente avec Z, et l’écrantage par les électrons internes, qui augmente avec le nombre de couches.',
    sections: [
      {
        title: 'Rayon atomique',
        body: [
          'De gauche à droite dans une période, Z augmente mais les électrons sont ajoutés dans la même couche : la charge nucléaire effective croît, le nuage électronique se contracte, le rayon diminue. De haut en bas dans un groupe, une nouvelle couche s’ajoute : le rayon augmente nettement.',
          'Le rayon ionique suit une logique simple : un cation est plus petit que son atome (perte d’électrons), un anion plus grand (répulsion accrue). Na⁺ (102 pm) < Na (186 pm) < Cl⁻ (181 pm) < Cl (99 pm) pour les rayons ioniques/atomiques usuels.',
        ],
        formula: 'r(Na) = 186 pm ; r(Na⁺) = 102 pm ; r(Cl) = 99 pm ; r(Cl⁻) = 181 pm',
      },
      {
        title: 'Énergie d’ionisation, affinité, électronégativité',
        body: [
          'L’énergie de première ionisation est l’énergie nécessaire pour arracher un électron à un atome isolé. Elle augmente globalement de gauche à droite et diminue vers le bas ; les gaz nobles ont les valeurs les plus élevées, les alcalins les plus faibles.',
          'L’affinité électronique mesure l’énergie libérée lors du gain d’un électron : elle est particulièrement favorable pour les halogènes. L’électronégativité (échelle de Pauling) combine ionisation et affinité : elle augmente vers la droite et vers le haut, le fluor étant le maximum (3,98).',
        ],
        tip: 'Il existe des irrégularités : l’énergie d’ionisation de O est inférieure à celle de N, car arracher un électron à la configuration 2p³ (à moitié pleine, stable) est plus facile qu’à 2p⁴.',
      },
    ],
    examples: [
      {
        title: 'Comparer trois éléments',
        statement: 'Classer Na, Mg et Cl par rayon atomique décroissant et par électronégativité croissante.',
        steps: [
          'Même période 3 : le rayon diminue de gauche à droite → Na > Mg > Cl.',
          'L’électronégativité augmente de gauche à droite → Na < Mg < Cl.',
        ],
        result: 'Rayon : Na > Mg > Cl ; électronégativité : Na < Mg < Cl. Les deux tendances sont opposées dans une période.',
      },
    ],
    keyPoints: [
      'Rayon : diminue vers la droite, augmente vers le bas.',
      'Énergie d’ionisation et électronégativité : augmentent vers la droite et vers le haut.',
      'Cation plus petit, anion plus grand que l’atome neutre.',
    ],
    quiz: [
      {
        prompt: 'Quel élément possède le plus grand rayon atomique ?',
        choices: ['Li', 'Na', 'K', 'Cl'],
        answer: 2,
        explanation: 'Le potassium est le plus bas dans le groupe 1 : quatre couches occupées, donc le plus grand rayon.',
      },
    ],
    tags: ['tendances', 'périodicité'],
  },
  {
    id: 'n3-metaux-non-metaux',
    level: 3,
    domain: 'Chimie générale',
    module: 'Organisation du tableau',
    chapter: 'Catégories d’éléments',
    order: 4,
    title: 'Métaux, non-métaux et métalloïdes',
    summary: 'Propriétés physiques et chimiques qui distinguent les trois catégories.',
    duration: 12,
    prerequisites: ['n3-familles'],
    objectives: [
      'Citer trois propriétés caractéristiques d’un métal',
      'Localiser la diagonale des métalloïdes',
      'Relier structure électronique et conduction électrique',
    ],
    intro:
      'Les métaux forment la majorité des éléments ; les non-métaux occupent le haut à droite du tableau ; les métalloïdes forment une bande diagonale entre les deux et partagent des propriétés intermédiaires.',
    sections: [
      {
        title: 'Métaux et non-métaux',
        body: [
          'Les métaux sont brillants, ductiles, malléables et bons conducteurs de la chaleur et de l’électricité. Leur structure est un réseau de cations baignant dans une mer d’électrons délocalisés, ce qui explique la conduction et la déformation plastique.',
          'Les non-métaux sont généralement isolants ou semi-conducteurs, cassants à l’état solide, et forment des anions ou des liaisons covalentes. Le carbone (graphite), le soufre, le phosphore, les halogènes et les gaz nobles en font partie.',
        ],
        tip: 'Le graphite est un non-métal conducteur : sa structure en feuillets d’électrons π délocalisés conduit le courant dans le plan. La catégorie « métal » décrit une tendance, pas une règle absolue.',
      },
      {
        title: 'Métalloïdes',
        body: [
          'Bore, silicium, germanium, arsenic, antimoine, tellure et parfois polonium et astate : ces éléments ont des propriétés intermédiaires et sont largement utilisés en électronique. Le silicium, semi-conducteur, est la base des circuits intégrés ; son dopage par le phosphore (type n) ou le bore (type p) modifie sa conductivité.',
        ],
      },
    ],
    examples: [
      {
        title: 'Choisir un conducteur',
        statement: 'Pourquoi utilise-t-on le cuivre plutôt que le silicium dans les câbles électriques ?',
        steps: [
          'Cuivre : métal, électrons délocalisés en bande de conduction partiellement remplie → conductivité élevée.',
          'Silicium : semi-conducteur, gap d’environ 1,1 eV, conductivité faible à température ambiante.',
        ],
        result: 'Le cuivre conduit beaucoup mieux ; le silicium est réservé aux composants où l’on veut contrôler la conduction.',
      },
    ],
    keyPoints: [
      'Métal : brillant, ductile, conducteur.',
      'Non-métal : isolant ou semi-conducteur, cassant.',
      'Métalloïdes : bande diagonale B–Si–Ge–As–Sb–Te.',
    ],
    quiz: [
      {
        prompt: 'Quel élément est un métalloïde ?',
        choices: ['Aluminium', 'Silicium', 'Soufre', 'Sodium'],
        answer: 1,
        explanation: 'Le silicium se situe sur la diagonale des métalloïdes, entre métaux et non-métaux.',
      },
    ],
    tags: ['métaux', 'matériaux'],
  },
];

export const LEVEL_4: Lesson[] = [
  {
    id: 'n4-liaison-covalente',
    level: 4,
    domain: 'Chimie générale',
    module: 'Types de liaisons',
    chapter: 'Covalence',
    order: 1,
    title: 'La liaison covalente',
    summary: 'Partage de deux électrons, ordre de liaison et longueur de liaison.',
    duration: 15,
    prerequisites: ['n3-organisation'],
    objectives: [
      'Décrire la formation d’une liaison covalente',
      'Distinguer liaison simple, double et triple',
      'Relier ordre de liaison et longueur',
    ],
    intro:
      'Une liaison covalente résulte de la mise en commun d’un doublet d’électrons entre deux atomes. Elle est d’autant plus forte que le recouvrement des orbitales est important.',
    sections: [
      {
        title: 'Formation et ordre de liaison',
        body: [
          'Deux atomes se rapprochent : les forces attractives (noyau–électrons de l’autre atome) l’emportent jusqu’à une distance d’équilibre, où la répulsion des noyaux compense l’attraction. L’énergie du système passe par un minimum : c’est l’énergie de liaison.',
          'L’ordre de liaison est le nombre de doublets partagés : 1 (simple), 2 (double), 3 (triple). Plus l’ordre est élevé, plus la liaison est courte et forte : C–C 154 pm, C=C 134 pm, C≡C 120 pm ; énergies 348, 614 et 839 kJ·mol⁻¹.',
        ],
        formula: 'Ordre de liaison = (électrons liants − électrons antiliants) / 2',
      },
      {
        title: 'Liaison polarisée',
        body: [
          'Si les deux atomes ont des électronégativités différentes, le doublet se déplace vers le plus électronégatif : la liaison devient polaire, avec des charges partielles δ⁺ et δ⁻. La différence d’électronégativité permet de classer les liaisons : covalente non polaire (< 0,4), covalente polarisée (0,4 à 1,7), à caractère ionique marqué (> 1,7).',
        ],
        tip: 'Ces seuils sont indicatifs : la nature d’une liaison est un continuum, pas une frontière nette. HF (Δχ = 1,78) est une liaison covalente très polarisée, pas un composé purement ionique.',
      },
    ],
    examples: [
      {
        title: 'Comparer des longueurs de liaison',
        statement: 'Classer les liaisons C–C, C=C et C≡C par longueur croissante.',
        steps: [
          'L’ordre de liaison augmente : 1, 2, 3.',
          'Une liaison plus forte est plus courte : 154 > 134 > 120 pm.',
        ],
        result: 'Longueur croissante : C≡C (120 pm) < C=C (134 pm) < C–C (154 pm).',
      },
    ],
    keyPoints: [
      'Liaison covalente = doublet partagé.',
      'Ordre élevé → liaison courte et forte.',
      'Une différence d’électronégativité polarise la liaison.',
    ],
    quiz: [
      {
        prompt: 'Quelle liaison est la plus courte ?',
        choices: ['C–C', 'C=C', 'C≡C', 'Toutes égales'],
        answer: 2,
        explanation: 'La liaison triple a l’ordre le plus élevé : elle est la plus courte et la plus forte.',
      },
    ],
    tags: ['liaison', 'covalence'],
  },
  {
    id: 'n4-ionique-metallique',
    level: 4,
    domain: 'Chimie générale',
    module: 'Types de liaisons',
    chapter: 'Ionique et métallique',
    order: 2,
    title: 'Liaison ionique et liaison métallique',
    summary: 'Deux modèles de cohésion : attraction d’ions et électrons délocalisés.',
    duration: 15,
    prerequisites: ['n4-liaison-covalente'],
    objectives: [
      'Décrire la structure d’un cristal ionique',
      'Expliquer la conduction des métaux',
      'Relier les propriétés macroscopiques au type de liaison',
    ],
    intro:
      'Dans un solide ionique, la cohésion vient de l’attraction électrostatique entre cations et anions. Dans un métal, elle vient de l’attraction entre les cations du réseau et les électrons de conduction délocalisés.',
    sections: [
      {
        title: 'Le cristal ionique',
        body: [
          'Les ions s’empilent de manière à maximiser les attractions et minimiser les répulsions. NaCl adopte une structure cubique à faces centrées où chaque ion Na⁺ est entouré de six Cl⁻ (coordination 6-6) ; CsCl a une coordination 8-8.',
          'Les solides ioniques ont des températures de fusion élevées, sont durs et cassants, et conduisent l’électricité à l’état fondu ou en solution, mais pas à l’état solide (les ions sont bloqués dans le réseau).',
        ],
      },
      {
        title: 'Le métal',
        body: [
          'Le modèle de la « mer d’électrons » décrit des cations fixes et des électrons délocalisés sur tout le cristal. La bande de conduction partiellement remplie explique la conductivité électrique et thermique, l’éclat métallique (réflexion des photons) et la malléabilité (les plans d’atomes glissent sans rompre la cohésion).',
        ],
        tip: 'Un solide covalent (diamant, quartz) est isolant et très dur : sa cohésion vient d’un réseau tridimensionnel de liaisons covalentes, sans électrons libres.',
      },
    ],
    examples: [
      {
        title: 'Expliquer une propriété',
        statement: 'Pourquoi le sel ne conduit-il pas le courant à l’état solide alors qu’il le conduit fondu ?',
        steps: [
          'À l’état solide, les ions sont prisonniers du réseau : aucune migration possible.',
          'À l’état fondu, les ions deviennent mobiles et peuvent transporter la charge.',
        ],
        result: 'La conductivité ionique exige la mobilité des porteurs de charge.',
      },
    ],
    keyPoints: [
      'Solide ionique : attraction électrostatique, haut point de fusion, cassant.',
      'Métal : électrons délocalisés, conducteur, malléable.',
      'Solide covalent : réseau de liaisons, isolant, très dur.',
    ],
    quiz: [
      {
        prompt: 'Quel solide conduit l’électricité à l’état solide ?',
        choices: ['NaCl solide', 'Cu métallique', 'Quartz', 'Sucre'],
        answer: 1,
        explanation: 'Les électrons délocalisés du cuivre se déplacent librement, contrairement aux ions bloqués de NaCl solide.',
      },
    ],
    tags: ['ionique', 'métallique'],
  },
  {
    id: 'n4-lewis',
    level: 4,
    domain: 'Chimie générale',
    module: 'Structures de Lewis',
    chapter: 'Règle de l’octet',
    order: 1,
    title: 'Schémas de Lewis et règle de l’octet',
    summary: 'Construire un schéma de Lewis et reconnaître les exceptions à l’octet.',
    duration: 20,
    prerequisites: ['n4-liaison-covalente'],
    objectives: [
      'Construire le schéma de Lewis d’une molécule simple',
      'Calculer le nombre d’électrons de valence disponibles',
      'Identifier les exceptions à la règle de l’octet',
    ],
    intro:
      'Le schéma de Lewis représente tous les électrons de valence : doublets liants et doublets non liants. Il permet de prévoir la géométrie et la réactivité d’une molécule.',
    sections: [
      {
        title: 'Méthode en cinq étapes',
        body: [
          'On compte les électrons de valence de tous les atomes, en tenant compte des charges. On relie les atomes par des liaisons simples, on complète les octets des atomes terminaux, puis on place les électrons restants sur l’atome central. Si l’octet du central n’est pas satisfait, on convertit des doublets non liants en liaisons multiples.',
          'Exemple de CO₂ : 4 + 2×6 = 16 électrons. O=C=O utilise 4 doublets liants et 4 doublets non liants (2 par oxygène), soit 16 électrons.',
        ],
        formula: 'CO₂ : O=C=O (chaque O porte 2 doublets non liants)',
      },
      {
        title: 'Exceptions à l’octet',
        body: [
          'Octet incomplet : BeCl₂ (4 électrons autour de Be), BF₃ (6 autour de B). Octet étendu : PCl₅ (10), SF₆ (12), XeF₄ (12), possible à partir de la période 3 car les orbitales d sont accessibles énergétiquement. Électrons impairs : NO (11 électrons de valence), NO₂ (radical).',
          'L’hydrogène et l’hélium suivent le duet, pas l’octet. Les ions doivent être traités avec leur charge : NH₄⁺ a 8 électrons de valence totaux (5 + 4×1 − 1).',
        ],
        tip: 'Le soufre et le phosphore peuvent dépasser l’octet, mais ce n’est pas obligatoire : dans SF₆, la description moderne fait intervenir des orbitales moléculaires plutôt qu’un simple élargissement de l’octet.',
      },
    ],
    examples: [
      {
        title: 'Lewis de NH₃',
        statement: 'Construire le schéma de Lewis de l’ammoniac.',
        steps: [
          'Électrons de valence : N (5) + 3 H (1 chacun) = 8.',
          'Trois liaisons N–H consomment 6 électrons.',
          'Il reste 2 électrons, placés en doublet non liant sur N.',
        ],
        result: 'H₃N avec un doublet non liant sur l’azote : molécule pyramidale, base de Brønsted.',
      },
    ],
    keyPoints: [
      'Le schéma de Lewis représente tous les électrons de valence.',
      'On complète les octets en convertissant des doublets en liaisons multiples.',
      'Exceptions : octet incomplet (B, Be), étendu (P, S, Xe), électrons impairs.',
    ],
    quiz: [
      {
        prompt: 'Combien de doublets non liants porte l’oxygène dans H₂O ?',
        choices: ['0', '1', '2', '3'],
        answer: 2,
        explanation: 'Oxygène : 6 électrons de valence, 2 engagés dans les liaisons O–H, reste 4 électrons = 2 doublets non liants.',
      },
    ],
    tags: ['Lewis', 'octet'],
  },
  {
    id: 'n4-vsepr',
    level: 4,
    domain: 'Chimie générale',
    module: 'Structures de Lewis',
    chapter: 'Géométrie',
    order: 2,
    title: 'Géométrie moléculaire (VSEPR)',
    summary: 'Prévoir la forme d’une molécule à partir de la répulsion des doublets.',
    duration: 18,
    prerequisites: ['n4-lewis'],
    objectives: [
      'Déterminer le nombre stérique d’un atome central',
      'Prévoir la géométrie et l’angle de liaison',
      'Justifier la déformation des angles par les doublets non liants',
    ],
    intro:
      'Le modèle VSEPR (répulsion des paires électroniques de valence) postule que les doublets autour d’un atome central s’écartent le plus possible. La géométrie des atomes en découle.',
    sections: [
      {
        title: 'Nombre stérique et géométries',
        body: [
          'Le nombre stérique est la somme des doublets liants et non liants autour de l’atome central. À 2 correspond une géométrie linéaire (180°), à 3 une géométrie triangulaire plane (120°), à 4 une géométrie tétraédrique (109,5°).',
          'Les doublets non liants occupent plus de place que les doublets liants : ils compriment les angles. CH₄ (4 liants) : 109,5° ; NH₃ (3 liants + 1 non liant) : 107° ; H₂O (2 liants + 2 non liants) : 104,5°.',
        ],
        formula: 'CH₄ 109,5° > NH₃ 107° > H₂O 104,5°',
      },
      {
        title: 'Dérivés de la bipyramide et de l’octaèdre',
        body: [
          'Pour 5 doublets, la géométrie de base est la bipyramide trigonale : les doublets non liants se placent en position équatoriale (SF₄ : « balançoire » ; ClF₃ : en T ; XeF₂ : linéaire). Pour 6 doublets, l’octaèdre : les doublets non liants se placent à l’opposé l’un de l’autre (BrF₅ : pyramide à base carrée ; XeF₄ : carré plan).',
        ],
        tip: 'VSEPR ne donne pas la longueur des liaisons ni l’énergie : c’est un modèle qualitatif, très fiable pour la forme, insuffisant pour la réactivité.',
      },
    ],
    examples: [
      {
        title: 'Forme de SO₂',
        statement: 'Quelle est la géométrie de SO₂ ?',
        steps: [
          'S : 6 électrons de valence ; 2 O à 6 ; total 18.',
          'Structure : O=S=O avec un doublet non liant sur S → 3 doublets autour de S.',
          'Nombre stérique 3, dont un non liant : géométrie coudée.',
        ],
        result: 'SO₂ est coudée, angle d’environ 119° : molécule polaire.',
      },
    ],
    keyPoints: [
      'Nombre stérique = doublets liants + non liants.',
      'Un doublet non liant comprime les angles.',
      '5 et 6 doublets : bipyramide trigonale et octaèdre.',
    ],
    quiz: [
      {
        prompt: 'Quelle est la géométrie de BF₃ ?',
        choices: ['Pyramidale', 'Triangulaire plane', 'Tétraédrique', 'Coudée'],
        answer: 1,
        explanation: 'BF₃ : 3 doublets liants, aucun non liant autour de B → triangulaire plane, 120°.',
      },
    ],
    tags: ['VSEPR', 'géométrie'],
  },
  {
    id: 'n4-hybridation',
    level: 4,
    domain: 'Chimie générale',
    module: 'Structures de Lewis',
    chapter: 'Hybridation',
    order: 3,
    title: 'Hybridation des orbitales',
    summary: 'sp³, sp², sp : relier géométrie et liaisons σ/π.',
    duration: 18,
    prerequisites: ['n4-vsepr'],
    objectives: [
      'Attribuer une hybridation à un atome de carbone',
      'Distinguer liaison σ et liaison π',
      'Relier hybridation et angle de liaison',
    ],
    intro:
      'L’hybridation combine les orbitales atomiques de valence pour former des orbitales dirigées, compatibles avec la géométrie observée. Elle explique aussi la formation des doubles et triples liaisons.',
    sections: [
      {
        title: 'Trois hybridations du carbone',
        body: [
          'sp³ : quatre orbitales hybrides à 109,5°, liaisons simples (méthane, éthane). sp² : trois orbitales hybrides à 120° dans un plan, plus une orbitale p pure perpendiculaire, à l’origine de la liaison π (éthène, benzène). sp : deux orbitales hybrides à 180°, plus deux orbitales p, d’où deux liaisons π (éthyne).',
          'Une liaison σ résulte du recouvrement frontal des orbitales ; une liaison π du recouvrement latéral des orbitales p. La liaison σ est plus forte ; la liaison π empêche la rotation libre (isomérie cis-trans, niveau 12).',
        ],
        formula: 'sp³ : 109,5° — sp² : 120° — sp : 180°',
      },
      {
        title: 'Cas du benzène',
        body: [
          'Chaque carbone du benzène est hybridé sp² : le cycle est plan, les six orbitales p forment un système π délocalisé sur tout le noyau. Cela explique la longueur intermédiaire des liaisons C–C (139 pm, entre 134 et 154 pm) et la stabilité particulière du cycle aromatique (règle de Hückel : 4n+2 électrons π).',
        ],
        tip: 'On ne « réserve » pas une liaison π sur un carbone particulier du benzène : les six électrons π sont délocalisés, ce que représente le cercle inscrit dans l’hexagone.',
      },
    ],
    examples: [
      {
        title: 'Hybridation de l’acétylène',
        statement: 'Décrire les liaisons de C₂H₂.',
        steps: [
          'Chaque carbone est lié à un H et à l’autre C : deux directions à 180° → hybridation sp.',
          'C–C : une liaison σ (recouvrement sp-sp) et deux liaisons π (p-p).',
          'C–H : liaison σ (sp-s).',
        ],
        result: 'C₂H₂ est linéaire, avec une liaison triple C≡C de 120 pm.',
      },
    ],
    keyPoints: [
      'sp³ tétraédrique, sp² plane, sp linéaire.',
      'σ = recouvrement frontal ; π = recouvrement latéral.',
      'La délocalisation π explique l’aromaticité.',
    ],
    quiz: [
      {
        prompt: 'Quelle est l’hybridation des carbones de l’éthène C₂H₄ ?',
        choices: ['sp', 'sp²', 'sp³', 'sp³d'],
        answer: 1,
        explanation: 'Chaque carbone est lié à trois atomes et porte une liaison π : hybridation sp², molécule plane à 120°.',
      },
    ],
    tags: ['hybridation', 'liaisons'],
  },
  {
    id: 'n4-polarite-forces',
    level: 4,
    domain: 'Chimie générale',
    module: 'Structures de Lewis',
    chapter: 'Polarité et cohésion',
    order: 4,
    title: 'Polarité et forces intermoléculaires',
    summary: 'Du moment dipolaire aux propriétés macroscopiques : ébullition, solubilité.',
    duration: 18,
    prerequisites: ['n4-vsepr'],
    objectives: [
      'Déterminer si une molécule est polaire',
      'Citer les trois forces intermoléculaires principales',
      'Expliquer une température d’ébullition par les forces mises en jeu',
    ],
    intro:
      'Une molécule est polaire si la somme vectorielle de ses moments de liaison n’est pas nulle. Les forces intermoléculaires, plus faibles que les liaisons covalentes, gouvernent pourtant les propriétés physiques.',
    sections: [
      {
        title: 'Moment dipolaire',
        body: [
          'Chaque liaison polarisée porte un moment dipolaire, orienté de δ⁺ vers δ⁻. Le moment résultant dépend de la géométrie : CO₂ (linéaire, deux moments opposés) est apolaire malgré des liaisons polarisées ; H₂O (coudée) est polaire, avec un moment de 1,85 D.',
          'Le moment dipolaire s’exprime en debye (1 D = 3,336 × 10⁻³⁰ C·m). Il explique la solubilité : « qui se ressemble se dissout » — un solvant polaire dissout les espèces polaires ou ioniques.',
        ],
        formula: 'μ = Σ μ(liaisons) (somme vectorielle)',
      },
      {
        title: 'Trois forces intermoléculaires',
        body: [
          'Les forces de London (dispersion) existent dans toute molécule, polaire ou non : elles croissent avec le nombre d’électrons et la polarisabilité. Les interactions dipôle-dipôle s’ajoutent pour les molécules polaires. La liaison hydrogène, cas particulier très énergique, s’établit entre un H lié à N, O ou F et un doublet non liant voisin.',
          'Conséquences : l’eau bout à 100 °C (liaisons hydrogène) alors que H₂S bout à −60 °C ; l’éthanol est miscible à l’eau alors que l’hexane ne l’est pas.',
        ],
        tip: 'La liaison hydrogène est intramoléculaire dans certains cas (salicylaldéhyde) et intermoléculaire dans d’autres (eau, alcools) : seul le cas intermoléculaire élève fortement le point d’ébullition.',
      },
    ],
    examples: [
      {
        title: 'Pourquoi l’eau bout-elle si haut ?',
        statement: 'Comparer H₂O (M = 18) et H₂S (M = 34).',
        steps: [
          'H₂S ne forme pas de liaison hydrogène (S peu électronégatif, grand).',
          'H₂O forme en moyenne deux liaisons hydrogène par molécule.',
        ],
        result: 'Malgré sa masse plus faible, l’eau bout à 100 °C contre −60 °C pour H₂S : la liaison hydrogène domine.',
      },
    ],
    keyPoints: [
      'La polarité dépend de la géométrie, pas seulement des liaisons.',
      'London < dipôle-dipôle < liaison hydrogène (en énergie).',
      'Les forces intermoléculaires gouvernent ébullition, viscosité et solubilité.',
    ],
    quiz: [
      {
        prompt: 'Quelle molécule est apolaire malgré des liaisons polarisées ?',
        choices: ['H₂O', 'NH₃', 'CO₂', 'HCl'],
        answer: 2,
        explanation: 'CO₂ est linéaire : les deux moments de liaison opposés se compensent exactement.',
      },
    ],
    tags: ['polarité', 'forces'],
  },
];

export const LEVEL_5: Lesson[] = [
  {
    id: 'n5-lire-formule',
    level: 5,
    domain: 'Chimie générale',
    module: 'Écriture des formules',
    chapter: 'Indices et parenthèses',
    order: 1,
    title: 'Lire et compter dans une formule',
    summary: 'Indices, parenthèses, hydrates : éviter les erreurs de dénombrement.',
    duration: 14,
    prerequisites: ['n4-lewis'],
    objectives: [
      'Compter les atomes d’une formule avec parenthèses',
      'Interpréter un hydrate et un coefficient',
      'Distinguer indice et coefficient stœchiométrique',
    ],
    intro:
      'Une formule chimique est un code : les indices comptent les atomes d’une entité, les coefficients comptent les entités. Confondre les deux fausse tous les calculs qui suivent.',
    sections: [
      {
        title: 'Indices et parenthèses',
        body: [
          'L’indice s’applique à l’atome ou au groupe qui le précède immédiatement : dans Ca(OH)₂, le 2 multiplie O et H, pas Ca. Dans Al₂(SO₄)₃ : 2 Al, 3 S, 12 O.',
          'Un hydrate note des molécules d’eau associées au cristal : CuSO₄·5H₂O contient 5 H₂O par unité CuSO₄, soit 1 Cu, 1 S, 9 O et 10 H.',
        ],
        formula: 'Al₂(SO₄)₃ → 2 Al + 3 S + 12 O',
      },
      {
        title: 'Indice n’est pas coefficient',
        body: [
          'Dans 3 H₂O, le coefficient 3 indique trois molécules d’eau : 6 H et 3 O au total. L’indice 2 dans H₂ décrit la molécule elle-même. On ne modifie jamais un indice pour équilibrer une équation : on ajuste uniquement les coefficients.',
        ],
        tip: 'Écrire « H₂O » et « 2 H₂O » ne décrit pas la même quantité : la première est une molécule, la seconde deux molécules. Les coefficients sont les seuls nombres ajustables dans une équation.',
      },
    ],
    examples: [
      {
        title: 'Dénombrement complet',
        statement: 'Combien d’atomes de chaque élément dans 2 Ca₃(PO₄)₂ ?',
        steps: [
          'Une unité Ca₃(PO₄)₂ : 3 Ca, 2 P, 8 O.',
          'Coefficient 2 : 6 Ca, 4 P, 16 O.',
        ],
        result: '2 Ca₃(PO₄)₂ contient 6 Ca, 4 P et 16 O, soit 26 atomes au total.',
      },
    ],
    keyPoints: [
      'Un indice multiplie le groupe qui le précède.',
      'Un coefficient multiplie toute l’entité.',
      'Un hydrate compte les molécules d’eau associées.',
    ],
    quiz: [
      {
        prompt: 'Combien d’atomes d’oxygène dans 3 K₂Cr₂O₇ ?',
        choices: ['7', '14', '21', '24'],
        answer: 2,
        explanation: 'Une unité contient 7 O ; avec le coefficient 3 : 3 × 7 = 21.',
      },
    ],
    tags: ['formules', 'dénombrement'],
  },
  {
    id: 'n5-formules-brute-developpee',
    level: 5,
    domain: 'Chimie générale',
    module: 'Écriture des formules',
    chapter: 'Types de formules',
    order: 2,
    title: 'Formule brute, empirique, développée',
    summary: 'Trois écritures pour trois usages, et le passage de l’une à l’autre.',
    duration: 15,
    prerequisites: ['n5-lire-formule'],
    objectives: [
      'Distinguer formule brute, empirique, semi-développée, topologique',
      'Calculer une formule empirique à partir de pourcentages massiques',
      'Relier formule empirique et formule moléculaire',
    ],
    intro:
      'La formule brute donne la composition, la formule développée donne l’enchaînement des atomes. Deux isomères partagent une formule brute mais pas une formule développée.',
    sections: [
      {
        title: 'Les quatre écritures',
        body: [
          'Formule brute : C₂H₆O. Formule empirique (ou brute réduite) : C₂H₆O est déjà la plus simple ; pour C₄H₁₀O₂, la formule empirique est C₂H₅O. Formule semi-développée : CH₃–CH₂–OH. Formule topologique : squelette en zigzag où les sommets sont des carbones.',
          'La formule moléculaire est un multiple de la formule empirique : (C₂H₅O)ₙ. La masse molaire mesurée permet de déterminer n.',
        ],
        formula: 'n = M(mesurée) / M(formule empirique)',
      },
      {
        title: 'Déterminer une formule empirique',
        body: [
          'On convertit les pourcentages massiques en quantités de matière, puis on divise par la plus petite valeur, et on multiplie pour obtenir des entiers. Exemple : 40,0 % C, 6,7 % H, 53,3 % O (M = 180 g·mol⁻¹).',
          'n(C) = 3,33 ; n(H) = 6,7 ; n(O) = 3,33 → rapport 1 : 2 : 1 → CH₂O, de masse 30 g·mol⁻¹ ; n = 180/30 = 6 → C₆H₁₂O₆ (glucose).',
        ],
        tip: 'Le pourcentage massique ne donne pas le nombre d’atomes : deux composés très différents peuvent avoir la même composition centésimale (isomères).',
      },
    ],
    examples: [
      {
        title: 'Du pourcentage à la formule',
        statement: 'Un composé contient 52,2 % de C, 13,0 % de H et 34,8 % de O (M = 46 g·mol⁻¹). Trouver sa formule.',
        steps: [
          'n(C) = 52,2/12,0 = 4,35 ; n(H) = 13,0/1,0 = 13,0 ; n(O) = 34,8/16,0 = 2,18.',
          'Division par 2,18 : 2 ; 6 ; 1 → C₂H₆O (M = 46 g·mol⁻¹).',
        ],
        result: 'Formule moléculaire C₂H₆O : éthanol ou diméthyléther, deux isomères de constitution.',
      },
    ],
    keyPoints: [
      'Formule brute = composition ; formule développée = enchaînement.',
      'La formule empirique s’obtient en divisant par la plus petite quantité.',
      'n = M / M(empirique) donne le multiple.',
    ],
    quiz: [
      {
        prompt: 'Quelle est la formule empirique de C₆H₁₂O₆ ?',
        choices: ['C₆H₁₂O₆', 'CH₂O', 'C₃H₆O₃', 'C₂H₄O₂'],
        answer: 1,
        explanation: 'On divise tous les indices par 6 : CH₂O, de masse 30 g·mol⁻¹ contre 180.',
      },
    ],
    tags: ['formules', 'composition'],
  },
  {
    id: 'n5-equations',
    level: 5,
    domain: 'Chimie générale',
    module: 'Équations',
    chapter: 'Conservation',
    order: 1,
    title: 'Écrire et vérifier une équation',
    summary: 'Réactifs, produits, états physiques, conservation des atomes et de la charge.',
    duration: 16,
    prerequisites: ['n5-lire-formule'],
    objectives: [
      'Écrire une équation avec les états physiques',
      'Vérifier la conservation des atomes et de la charge',
      'Distinguer une équation incomplète d’une équation fausse',
    ],
    intro:
      'Une équation chimique traduit une transformation. Elle doit rendre compte de deux invariants : le nombre d’atomes de chaque élément et la charge électrique globale.',
    sections: [
      {
        title: 'Règles d’écriture',
        body: [
          'Les réactifs à gauche, les produits à droite, séparés par une flèche. Les états sont notés (s), (ℓ), (g), (aq). Les coefficients sont les plus petits entiers possibles. Les catalyseurs peuvent être indiqués au-dessus de la flèche.',
          'Pour les réactions en solution, l’équation peut être écrite en version totale (toutes les espèces) ou ionique nette (seules les espèces qui réagissent). Dans la neutralisation HCl + NaOH → NaCl + H₂O, l’équation ionique nette est H⁺ + HO⁻ → H₂O.',
        ],
        formula: '2 H₂(g) + O₂(g) → 2 H₂O(ℓ)',
      },
      {
        title: 'Vérification systématique',
        body: [
          'On construit un tableau de comptage par élément, puis on vérifie la charge. Si un élément n’est pas conservé, l’équation est fausse : il ne s’agit pas d’un problème de coefficient mais d’une erreur de formule.',
          'Une équation incomplète omet un produit (par exemple l’eau dans une combustion) : elle est équilibrée en apparence mais ne décrit pas la réaction réelle.',
        ],
        tip: 'Une combustion complète d’un composé C, H, O donne toujours CO₂ et H₂O. Une combustion incomplète produit en plus du CO et du carbone (suie), ce qui change complètement le bilan.',
      },
    ],
    examples: [
      {
        title: 'Vérifier une équation ionique',
        statement: 'L’équation 2 Ag⁺ + Cu → 2 Ag + Cu²⁺ est-elle correcte ?',
        steps: [
          'Atomes : 2 Ag et 1 Cu de chaque côté.',
          'Charge : 2 × (+1) = +2 à gauche ; +2 à droite.',
        ],
        result: 'Équation équilibrée en atomes et en charge : le cuivre réduit les ions argent(I).',
      },
    ],
    keyPoints: [
      'Une équation doit conserver les atomes et la charge.',
      'Les états physiques précisent le milieu.',
      'Une équation incomplète est équilibrée mais fausse chimiquement.',
    ],
    quiz: [
      {
        prompt: 'Quelle équation est équilibrée ?',
        choices: ['Fe + O₂ → Fe₂O₃', '4 Fe + 3 O₂ → 2 Fe₂O₃', 'Fe + 3 O₂ → 2 Fe₂O₃', '2 Fe + O₂ → Fe₂O₃'],
        answer: 1,
        explanation: '4 Fe et 6 O de chaque côté : c’est la seule équation conservant les atomes.',
      },
    ],
    tags: ['équations', 'conservation'],
  },
  {
    id: 'n5-equilibrage',
    level: 5,
    domain: 'Chimie générale',
    module: 'Équations',
    chapter: 'Équilibrage',
    order: 2,
    title: 'Équilibrer une équation',
    summary: 'Ajustement raisonné et méthode algébrique déterministe.',
    duration: 20,
    prerequisites: ['n5-equations'],
    objectives: [
      'Équilibrer une équation par ajustement successif',
      'Utiliser la méthode algébrique pour un cas complexe',
      'Vérifier l’unicité de la solution aux coefficients',
    ],
    intro:
      'L’équilibrage consiste à trouver les plus petits coefficients entiers qui conservent chaque élément. L’ajustement intuitif suffit souvent ; la méthode algébrique est déterministe et vérifiable.',
    sections: [
      {
        title: 'Ajustement raisonné',
        body: [
          'On commence par l’élément présent dans le moins d’espèces, souvent un métal, puis on traite les non-métaux, l’hydrogène et enfin l’oxygène. Pour un hydrocarbure : carbone, hydrogène, oxygène.',
          'Exemple : C₄H₁₀ + O₂ → CO₂ + H₂O. C : 4 CO₂. H : 5 H₂O. O à droite : 8 + 5 = 13, donc 13/2 O₂. On multiplie tout par 2 : 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.',
        ],
        formula: '2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O',
      },
      {
        title: 'Méthode algébrique',
        body: [
          'On attribue un coefficient inconnu à chaque espèce, puis une équation de conservation par élément. Le système est homogène : on fixe une inconnue à 1, on résout, puis on multiplie pour obtenir des entiers. Un système qui n’admet qu’une solution positive (à un facteur près) garantit l’unicité de l’équilibrage.',
          'Si le système n’a pas de solution positive, l’équation est impossible : les espèces proposées ne peuvent pas se conserver (erreur de formule ou réaction non réalisable telle qu’écrite).',
        ],
        tip: 'La méthode algébrique est celle qu’utilise le module d’équilibrage de l’application : elle est déterministe et vérifiable, contrairement à une réponse générée au hasard.',
      },
    ],
    examples: [
      {
        title: 'Équilibrage algébrique',
        statement: 'Équilibrer Fe₂O₃ + CO → Fe + CO₂.',
        steps: [
          'a Fe₂O₃ + b CO → c Fe + d CO₂.',
          'Fe : 2a = c ; O : 3a + b = 2d ; C : b = d.',
          'Avec a = 1 : c = 2, b = d = 3.',
        ],
        result: 'Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂ : réduction du minerai de fer au monoxyde de carbone.',
      },
    ],
    keyPoints: [
      'Ajuster les coefficients, jamais les indices.',
      'La méthode algébrique est déterministe et vérifiable.',
      'Une solution non positive signale une équation impossible.',
    ],
    quiz: [
      {
        prompt: 'Équilibrer C₃H₈ + O₂ → CO₂ + H₂O : quel coefficient pour O₂ ?',
        choices: ['3', '4', '5', '6'],
        answer: 2,
        explanation: '3 CO₂ + 4 H₂O donnent 10 O, soit 5 O₂ : C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.',
      },
    ],
    tags: ['équilibrage', 'algorithme'],
  },
  {
    id: 'n5-types-reactions',
    level: 5,
    domain: 'Chimie générale',
    module: 'Équations',
    chapter: 'Familles de réactions',
    order: 3,
    title: 'Les grands types de réactions',
    summary: 'Synthèse, décomposition, précipitation, acide-base, oxydoréduction, combustion.',
    duration: 17,
    prerequisites: ['n5-equilibrage'],
    objectives: [
      'Classer une réaction dans une famille',
      'Écrire une réaction de précipitation',
      'Reconnaître une réaction d’oxydoréduction',
    ],
    intro:
      'Classer une réaction aide à prévoir ses produits. Les grandes familles se distinguent par le nombre d’espèces et par le type d’échange mis en jeu.',
    sections: [
      {
        title: 'Synthèse, décomposition, substitution',
        body: [
          'Synthèse : A + B → AB (N₂ + 3 H₂ → 2 NH₃). Décomposition : AB → A + B (2 H₂O₂ → 2 H₂O + O₂). Précipitation : deux solutions ioniques donnent un solide insoluble (Ag⁺ + Cl⁻ → AgCl(s)).',
          'Combustion : réaction rapide et exothermique avec un oxydant, souvent le dioxygène (CH₄ + 2 O₂ → CO₂ + 2 H₂O).',
        ],
        formula: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)',
      },
      {
        title: 'Acide-base et oxydoréduction',
        body: [
          'Acide-base : transfert de proton H⁺ (HCl + NH₃ → NH₄⁺ + Cl⁻). Oxydoréduction : transfert d’électrons, avec variation des nombres d’oxydation (Zn + Cu²⁺ → Zn²⁺ + Cu).',
          'Certaines réactions cumulent les deux aspects : l’attaque d’un métal par un acide est à la fois une oxydoréduction (le métal s’oxyde) et une réaction en milieu acide.',
        ],
        tip: 'Une réaction de précipitation n’est pas une oxydoréduction : les nombres d’oxydation ne changent pas. Les classer correctement évite de chercher des demi-équations inutiles.',
      },
    ],
    examples: [
      {
        title: 'Prévoir un précipité',
        statement: 'Que se passe-t-il quand on mélange une solution de sulfate de cuivre(II) et une solution d’hydroxyde de sodium ?',
        steps: [
          'Ions présents : Cu²⁺, SO₄²⁻, Na⁺, HO⁻.',
          'Cu(OH)₂ est insoluble ; Na₂SO₄ reste soluble.',
          'Cu²⁺(aq) + 2 HO⁻(aq) → Cu(OH)₂(s).',
        ],
        result: 'Il se forme un précipité bleu d’hydroxyde de cuivre(II) : test caractéristique de Cu²⁺.',
      },
    ],
    keyPoints: [
      'Synthèse, décomposition, précipitation, acide-base, rédox, combustion.',
      'La précipitation ne change pas les nombres d’oxydation.',
      'Une combustion complète donne CO₂ et H₂O.',
    ],
    quiz: [
      {
        prompt: 'La réaction Zn + 2 HCl → ZnCl₂ + H₂ est :',
        choices: ['Une précipitation', 'Une oxydoréduction', 'Une synthèse', 'Une neutralisation seule'],
        answer: 1,
        explanation: 'Zn passe de 0 à +II et H de +I à 0 : il y a transfert d’électrons, donc oxydoréduction.',
      },
    ],
    tags: ['réactions', 'classification'],
  },
];

export const LEVEL_6: Lesson[] = [
  {
    id: 'n6-mole-avogadro',
    level: 6,
    domain: 'Chimie générale',
    module: 'La mole',
    chapter: 'Comptage des entités',
    order: 1,
    title: 'La mole et le nombre d’Avogadro',
    summary: 'Une unité de comptage adaptée aux échelles atomiques.',
    duration: 14,
    prerequisites: ['n5-equations'],
    objectives: [
      'Définir la mole depuis la constante d’Avogadro',
      'Calculer un nombre d’entités à partir d’une quantité de matière',
      'Distinguer masse, masse molaire et quantité de matière',
    ],
    intro:
      'Une mole contient exactement 6,022 140 76 × 10²³ entités (définition SI, 2019). Cette unité permet de relier l’échelle microscopique et les masses mesurables au laboratoire.',
    sections: [
      {
        title: 'Une constante de proportionnalité',
        body: [
          'La quantité de matière n relie le nombre d’entités N et la constante d’Avogadro : n = N/N_A. Une mole d’eau contient 6,022 × 10²³ molécules d’eau et pèse 18,0 g.',
          'Le choix de N_A n’est pas arbitraire : il correspond au nombre d’entités dans 12 g de carbone 12. Il assure que la masse molaire en g·mol⁻¹ est numériquement égale à la masse d’une entité en unités de masse atomique.',
        ],
        formula: 'n = N / N_A avec N_A = 6,022 140 76 × 10²³ mol⁻¹',
      },
      {
        title: 'Ordres de grandeur',
        body: [
          'Une mole de grains de sable couvrirait la France sur plusieurs dizaines de mètres d’épaisseur. À l’inverse, une goutte d’eau (0,05 mL) contient environ 1,7 × 10²¹ molécules, soit bien plus que le nombre de secondes écoulées depuis le Big Bang.',
        ],
        tip: 'Le nombre d’Avogadro n’est pas une constante « approximative » : depuis 2019, il est fixé exactement à 6,022 140 76 × 10²³ mol⁻¹, et c’est la mole qui se définit à partir de lui.',
      },
    ],
    examples: [
      {
        title: 'Compter des molécules',
        statement: 'Combien de molécules d’eau dans 250 mL d’eau (ρ = 1,00 g·mL⁻¹) ?',
        steps: [
          'm = 250 g ; M(H₂O) = 18,0 g·mol⁻¹.',
          'n = 250/18,0 = 13,9 mol.',
          'N = n × N_A = 13,9 × 6,022 × 10²³ ≈ 8,4 × 10²⁴ molécules.',
        ],
        result: 'Environ 8,4 × 10²⁴ molécules d’eau, soit près de 14 moles.',
      },
    ],
    keyPoints: [
      'N_A = 6,022 × 10²³ mol⁻¹ (valeur exacte depuis 2019).',
      'n = N/N_A.',
      'La masse molaire relie la mole aux grammes.',
    ],
    quiz: [
      {
        prompt: 'Combien de molécules dans 0,50 mol de CO₂ ?',
        choices: ['3,0 × 10²³', '6,0 × 10²³', '1,2 × 10²⁴', '3,0 × 10²²'],
        answer: 0,
        explanation: 'N = 0,50 × 6,022 × 10²³ = 3,01 × 10²³ molécules.',
      },
    ],
    tags: ['mole', 'Avogadro'],
  },
  {
    id: 'n6-masse-molaire',
    level: 6,
    domain: 'Chimie générale',
    module: 'La mole',
    chapter: 'Masses molaires',
    order: 2,
    title: 'Calculer une masse molaire',
    summary: 'Sommer les masses atomiques, gérer les parenthèses et les hydrates.',
    duration: 15,
    prerequisites: ['n6-mole-avogadro'],
    objectives: [
      'Calculer la masse molaire d’une espèce à partir de sa formule',
      'Utiliser les masses molaires atomiques avec un nombre correct de chiffres',
      'Traiter un hydrate',
    ],
    intro:
      'La masse molaire est la somme des masses molaires atomiques pondérées par les indices. C’est le pont entre une pesée au laboratoire et une quantité de matière.',
    sections: [
      {
        title: 'Méthode',
        body: [
          'On additionne les contributions de chaque élément, en tenant compte des parenthèses. Exemple : M(CuSO₄·5H₂O) = 63,55 + 32,06 + 4×16,00 + 5×(2×1,008 + 16,00) = 249,7 g·mol⁻¹.',
          'On adapte la précision à l’usage : pour un calcul courant, deux décimales suffisent ; pour une analyse, on utilise les masses atomiques à quatre décimales (NIST).',
        ],
        formula: 'M(AₐB_b) = a·M(A) + b·M(B)',
      },
      {
        title: 'Erreurs fréquentes',
        body: [
          'Oublier de multiplier par un indice placé après une parenthèse, confondre masse molaire et masse d’une molécule (en u), ou utiliser la masse d’un isotope au lieu de la masse moyenne. Pour le chlore, M = 35,45 g·mol⁻¹ (moyenne), pas 35,0.',
        ],
        tip: 'M est numérique en g·mol⁻¹ et en u par entité : M(H₂O) = 18,0 g·mol⁻¹ signifie qu’une molécule pèse 18,0 u. C’est la même valeur numérique, dans deux unités différentes.',
      },
    ],
    examples: [
      {
        title: 'Masse molaire d’un composé ionique',
        statement: 'Calculer M(Al₂(SO₄)₃).',
        steps: [
          'Al : 2 × 26,98 = 53,96.',
          'S : 3 × 32,06 = 96,18 ; O : 12 × 16,00 = 192,00.',
          'Somme : 53,96 + 96,18 + 192,00 = 342,14 g·mol⁻¹.',
        ],
        result: 'M = 342,1 g·mol⁻¹ : 1,00 g de ce sel représente 2,92 mmol.',
      },
    ],
    keyPoints: [
      'M = somme des contributions élémentaires.',
      'Les parenthèses multiplient tout le groupe.',
      'Utiliser les masses moyennes, pas celles d’un isotope.',
    ],
    quiz: [
      {
        prompt: 'Quelle est la masse molaire de Ca(OH)₂ ?',
        choices: ['57,1 g·mol⁻¹', '74,1 g·mol⁻¹', '58,1 g·mol⁻¹', '90,1 g·mol⁻¹'],
        answer: 1,
        explanation: '40,08 + 2 × (16,00 + 1,008) = 40,08 + 34,02 = 74,10 g·mol⁻¹.',
      },
    ],
    tags: ['masse molaire', 'calcul'],
  },
  {
    id: 'n6-conversions',
    level: 6,
    domain: 'Chimie générale',
    module: 'La mole',
    chapter: 'Conversions',
    order: 3,
    title: 'Conversions masse, mole, volume, particules',
    summary: 'Un réseau de relations à maîtriser sans se tromper d’unité.',
    duration: 16,
    prerequisites: ['n6-masse-molaire'],
    objectives: [
      'Convertir entre masse, quantité de matière et nombre d’entités',
      'Utiliser le volume molaire d’un gaz',
      'Utiliser la concentration molaire',
    ],
    intro:
      'Tous les calculs stœchiométriques passent par la quantité de matière. Savoir convertir rapidement dans les deux sens est le prérequis du niveau 6.',
    sections: [
      {
        title: 'Les quatre relations',
        body: [
          'Masse : n = m/M. Entités : n = N/N_A. Gaz : n = V/V_m, avec V_m = 24,0 L·mol⁻¹ à 25 °C et 1 bar (22,4 L·mol⁻¹ à 0 °C et 1 atm). Solution : n = C × V.',
          'Le volume molaire dépend des conditions : toujours préciser température et pression. À 25 °C et 1 bar, V_m = RT/P = 8,314 × 298,15 / 100 000 = 24,8 × 10⁻³ m³, soit 24,8 L·mol⁻¹ ; la valeur 24,0 L·mol⁻¹ correspond à 20 °C.',
        ],
        formula: 'n = m/M = N/N_A = V/V_m = C·V',
        variables: ['m : masse (g)', 'M : masse molaire (g·mol⁻¹)', 'N : nombre d’entités', 'V : volume (L)', 'C : concentration molaire (mol·L⁻¹)'],
      },
      {
        title: 'Chaîner les conversions',
        body: [
          'Un problème type : « quelle masse de CO₂ pour 5,0 L de gaz à 25 °C et 1 bar ? ». On calcule n = 5,0/24,5 = 0,204 mol, puis m = 0,204 × 44,0 = 8,98 g. Chaque étape doit garder son unité.',
        ],
        tip: 'Les volumes de gaz ne s’additionnent que dans les mêmes conditions de température et de pression. Un volume de 1 L à 0 °C ne contient pas la même quantité de matière qu’à 100 °C.',
      },
    ],
    examples: [
      {
        title: 'D’une masse à un volume de gaz',
        statement: 'Quel volume occupe 4,0 g de dioxygène à 25 °C et 1 bar ?',
        steps: [
          'n = 4,0/32,0 = 0,125 mol.',
          'V = n × V_m = 0,125 × 24,5 = 3,06 L.',
        ],
        result: 'Environ 3,1 L dans ces conditions.',
      },
    ],
    keyPoints: [
      'n est le carrefour de tous les calculs.',
      'V_m dépend de T et P.',
      'Toujours écrire les unités à chaque étape.',
    ],
    quiz: [
      {
        prompt: 'Quelle quantité de matière dans 2,0 L d’une solution à 0,50 mol·L⁻¹ ?',
        choices: ['0,25 mol', '1,0 mol', '4,0 mol', '2,5 mol'],
        answer: 1,
        explanation: 'n = C × V = 0,50 × 2,0 = 1,0 mol.',
      },
    ],
    tags: ['conversions', 'gaz'],
  },
  {
    id: 'n6-tableau-avancement',
    level: 6,
    domain: 'Chimie générale',
    module: 'Stœchiométrie',
    chapter: 'Avancement',
    order: 1,
    title: 'Le tableau d’avancement',
    summary: 'Suivre l’évolution des quantités de matière au cours de la réaction.',
    duration: 18,
    prerequisites: ['n6-conversions'],
    objectives: [
      'Construire un tableau d’avancement complet',
      'Déterminer l’avancement maximal',
      'Calculer les quantités finales de chaque espèce',
    ],
    intro:
      'Le tableau d’avancement décrit l’état du système à trois instants : initial, intermédiaire, final. L’avancement x (en mol) mesure la progression de la réaction.',
    sections: [
      {
        title: 'Construction',
        body: [
          'Pour a A + b B → c C + d D, les quantités s’écrivent n(A) = n₀(A) − a·x, n(B) = n₀(B) − b·x, n(C) = c·x, n(D) = d·x. À l’état final, x = x_max et le réactif limitant a une quantité nulle.',
          'L’avancement maximal est le plus petit des rapports n₀/réactif stœchiométrique : x_max = min(n₀(A)/a, n₀(B)/b).',
        ],
        formula: 'x_max = min( n₀(A)/a ; n₀(B)/b )',
      },
      {
        title: 'Lecture du tableau',
        body: [
          'Un tableau d’avancement bien rempli permet de vérifier la conservation de la matière ligne par ligne : la somme des quantités pondérées par les coefficients reste cohérente, et les quantités ne deviennent jamais négatives.',
        ],
        tip: 'x_max n’est pas toujours atteint : une réaction peut être limitée par un équilibre chimique (niveau 8) ou par la cinétique (niveau 15). Le tableau d’avancement décrit la stœchiométrie, pas la vitesse.',
      },
    ],
    examples: [
      {
        title: 'Tableau complet',
        statement: 'On mélange 0,30 mol de N₂ et 0,60 mol de H₂ pour N₂ + 3 H₂ → 2 NH₃. État final ?',
        steps: [
          'x_max = min(0,30/1 ; 0,60/3) = 0,20 mol.',
          'N₂ : 0,30 − 0,20 = 0,10 mol restant.',
          'H₂ : 0,60 − 0,60 = 0 mol (limitant).',
          'NH₃ : 2 × 0,20 = 0,40 mol.',
        ],
        result: 'H₂ est le réactif limitant ; il reste 0,10 mol de N₂ et il se forme 0,40 mol de NH₃.',
      },
    ],
    keyPoints: [
      'x mesure l’avancement en moles.',
      'x_max = min(n₀/a, n₀/b) : le plus petit rapport impose la limite.',
      'Aucune quantité ne peut devenir négative.',
    ],
    quiz: [
      {
        prompt: 'Avec 2 mol de A et 3 mol de B pour A + 2 B → C, quel est x_max ?',
        choices: ['1,0 mol', '1,5 mol', '2,0 mol', '3,0 mol'],
        answer: 1,
        explanation: 'n₀(A)/1 = 2 ; n₀(B)/2 = 1,5. Le plus petit est 1,5 : B est limitant, x_max = 1,5 mol.',
      },
    ],
    tags: ['avancement', 'stœchiométrie'],
  },
  {
    id: 'n6-reactif-limitant',
    level: 6,
    domain: 'Chimie générale',
    module: 'Stœchiométrie',
    chapter: 'Réactif limitant',
    order: 2,
    title: 'Réactif limitant et réactif en excès',
    summary: 'Identifier la limite d’une réaction et calculer l’excès.',
    duration: 16,
    prerequisites: ['n6-tableau-avancement'],
    objectives: [
      'Identifier le réactif limitant par le calcul',
      'Calculer la quantité de réactif en excès restante',
      'Expliquer l’intérêt d’un excès en synthèse',
    ],
    intro:
      'Le réactif limitant est entièrement consommé ; il impose l’avancement maximal. Les autres réactifs sont en excès : il en reste à l’état final.',
    sections: [
      {
        title: 'Détermination',
        body: [
          'On compare les rapports n₀/a et n₀/b. Le plus petit désigne le limitant. Une erreur classique consiste à comparer directement les quantités initiales : 3 mol de A contre 2 mol de B ne signifie pas que B est limitant si la réaction consomme 3 A pour 1 B.',
          'L’excès se calcule à partir de x_max : n_restant = n₀ − coefficient × x_max.',
        ],
        formula: 'n_restant(excès) = n₀ − coeff × x_max',
      },
      {
        title: 'Pourquoi mettre en excès ?',
        body: [
          'En synthèse organique, on met souvent un réactif en excès pour déplacer un équilibre ou compenser une perte. On calcule alors le rendement par rapport au réactif limitant, jamais par rapport à l’excès.',
          'À l’inverse, en analyse quantitative, les réactifs sont mis en proportions stœchiométriques exactes pour repérer l’équivalence.',
        ],
        tip: 'Un réactif en excès n’améliore pas le rendement au-delà de 100 % : il déplace éventuellement l’équilibre, mais la quantité maximale de produit reste fixée par le limitant.',
      },
    ],
    examples: [
      {
        title: 'Identifier le limitant',
        statement: 'On fait réagir 5,0 g d’aluminium avec 20,0 g de soufre selon 2 Al + 3 S → Al₂S₃. Quel est le limitant ?',
        steps: [
          'n(Al) = 5,0/26,98 = 0,185 mol ; n(S) = 20,0/32,06 = 0,624 mol.',
          'n(Al)/2 = 0,0925 ; n(S)/3 = 0,208.',
          'Le plus petit est 0,0925 : Al est limitant.',
        ],
        result: 'Al est limitant ; il reste 0,624 − 3×0,0925 = 0,347 mol de soufre (11,1 g).',
      },
    ],
    keyPoints: [
      'Comparer les rapports n₀/coefficient, pas les quantités brutes.',
      'Le limitant impose x_max.',
      'Le rendement se calcule sur le limitant.',
    ],
    quiz: [
      {
        prompt: 'Avec 4 mol de H₂ et 1 mol de O₂ pour 2 H₂ + O₂ → 2 H₂O, le limitant est :',
        choices: ['H₂', 'O₂', 'Aucun', 'Les deux en même temps'],
        answer: 2,
        explanation: 'n(H₂)/2 = 2 et n(O₂)/1 = 1 : O₂ impose x_max = 1, c’est le réactif limitant. H₂ est en excès.',
      },
    ],
    tags: ['limitant', 'excès'],
  },
  {
    id: 'n6-rendement-purete',
    level: 6,
    domain: 'Chimie générale',
    module: 'Stœchiométrie',
    chapter: 'Rendement et pureté',
    order: 3,
    title: 'Rendement et pureté',
    summary: 'Comparer l’obtenu au théorique et corriger la masse par la pureté.',
    duration: 17,
    prerequisites: ['n6-reactif-limitant'],
    objectives: [
      'Calculer un rendement expérimental',
      'Corriger une masse de réactif par sa pureté',
      'Interpréter un rendement faible',
    ],
    intro:
      'Le rendement mesure l’efficacité d’une synthèse : rapport entre la quantité de produit obtenue et la quantité théorique maximale. La pureté du réactif de départ fausse le calcul si elle est ignorée.',
    sections: [
      {
        title: 'Rendement',
        body: [
          'η = n(obtenu)/n(théorique) × 100 %. La quantité théorique vient du réactif limitant. Un rendement supérieur à 100 % signale un produit impur ou humide, une erreur de pesée ou une masse molaire erronée.',
          'Un rendement faible peut venir d’une réaction inverse, de pertes lors des filtrations, d’une réaction parasite ou d’un équilibre défavorable.',
        ],
        formula: 'η = (m_obtenue / m_théorique) × 100 %',
      },
      {
        title: 'Pureté',
        body: [
          'Si le réactif n’est pur qu’à p %, la quantité réellement réactive vaut n = m × p / (100 × M). Exemple : 10,0 g d’un réactif à 80 % de pureté, M = 100 g·mol⁻¹, apportent 0,080 mol et non 0,100 mol.',
        ],
        tip: 'Une masse pesée n’est pas une quantité de matière : sans pureté et sans masse molaire, aucune conclusion quantitative n’est possible.',
      },
    ],
    examples: [
      {
        title: 'Rendement d’une synthèse',
        statement: 'On attend 0,25 mol de produit et on en obtient 0,18 mol. Rendement ?',
        steps: ['η = 0,18/0,25 = 0,72.', 'En pourcentage : 72 %.'],
        result: 'Rendement de 72 % : cohérent avec des pertes lors de la purification.',
      },
    ],
    keyPoints: [
      'η = obtenu / théorique, toujours ≤ 100 % en théorie.',
      'Le théorique se calcule sur le réactif limitant.',
      'Corriger la masse par la pureté avant tout calcul.',
    ],
    quiz: [
      {
        prompt: '10 g d’un réactif pur à 90 % (M = 50 g·mol⁻¹) apportent :',
        choices: ['0,20 mol', '0,18 mol', '0,10 mol', '0,90 mol'],
        answer: 1,
        explanation: 'Masse réactive = 9,0 g ; n = 9,0/50 = 0,18 mol.',
      },
    ],
    tags: ['rendement', 'pureté'],
  },
];
