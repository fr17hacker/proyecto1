/**
 * Bibliothèque de cours de chimie.
 *
 * Contenu rédigé pour le programme du secondaire (collège et lycée) : chaque leçon comporte
 * des objectifs pédagogiques, des explications, un exemple résolu et un résumé.
 */

export type LessonLevel = 'Collège' | 'Lycée' | 'Tous niveaux';

export interface LessonSection {
  title: string;
  paragraphs: string[];
  /** Formule ou équation mise en avant. */
  formula?: string;
  /** Encadré « exemple résolu ». */
  example?: { title: string; steps: string[]; result: string };
  /** Encadré d'avertissement ou de méthode. */
  tip?: string;
}

export interface Lesson {
  id: string;
  title: string;
  level: LessonLevel;
  duration: string;
  summary: string;
  objectives: string[];
  sections: LessonSection[];
  keyPoints: string[];
}

export const LESSONS: Lesson[] = [
  {
    id: 'introduction',
    title: 'Introduction à la chimie',
    level: 'Collège',
    duration: '15 min',
    summary: 'La chimie étudie la matière, sa composition et ses transformations.',
    objectives: [
      'Distinguer matière, corps pur et mélange',
      'Reconnaître une transformation physique et une transformation chimique',
      'Utiliser le vocabulaire : espèce chimique, réactif, produit',
    ],
    sections: [
      {
        title: 'La matière autour de nous',
        paragraphs: [
          'La chimie est la science qui décrit la composition de la matière et les transformations qu’elle subit. Un corps pur est constitué d’une seule espèce chimique : l’eau distillée, le fer, le dioxygène. Un mélange contient plusieurs espèces : l’air, l’eau de mer, le jus d’orange.',
          'Une espèce chimique se reconnaît à ses propriétés physiques (couleur, densité, température de fusion) et chimiques (comportement lors d’un test, comme le test à l’eau de chaux pour le dioxyde de carbone).',
        ],
        tip: 'Un mélange peut être homogène (une seule phase visible, comme l’eau salée) ou hétéogène (plusieurs phases visibles, comme l’eau et l’huile).',
      },
      {
        title: 'Transformation physique ou chimique ?',
        paragraphs: [
          'Lors d’une transformation physique, les espèces chimiques ne changent pas : la fusion de la glace, la dissolution du sucre, l’évaporation de l’alcool. Lors d’une transformation chimique, des espèces disparaissent (les réactifs) et d’autres apparaissent (les produits).',
          'La combustion du méthane, la rouille du fer ou la cuisson d’un aliment sont des transformations chimiques : on observe souvent un changement de couleur, un dégagement de gaz, la formation d’un précipité ou une variation de température.',
        ],
        formula: 'réactifs → produits',
        example: {
          title: 'Identifier les réactifs et les produits',
          steps: [
            'Équation : CH₄ + 2 O₂ → CO₂ + 2 H₂O',
            'À gauche de la flèche : CH₄ (méthane) et O₂ (dioxygène) sont les réactifs consommés.',
            'À droite de la flèche : CO₂ (dioxyde de carbone) et H₂O (eau) sont les produits formés.',
          ],
          result: 'Les réactifs sont le méthane et le dioxygène ; les produits sont le dioxyde de carbone et l’eau.',
        },
      },
    ],
    keyPoints: [
      'Corps pur = une seule espèce chimique ; mélange = plusieurs espèces.',
      'Transformation physique : les espèces ne changent pas.',
      'Transformation chimique : les réactifs sont consommés, les produits formés.',
      'La flèche → se lit « donne » ou « conduit à ».',
    ],
  },
  {
    id: 'atome',
    title: 'Structure de l’atome',
    level: 'Collège',
    duration: '20 min',
    summary: 'L’atome est constitué d’un noyau et d’électrons ; sa représentation explique la classification.',
    objectives: [
      'Décrire la composition d’un atome',
      'Utiliser la notation symbolique ⁴²₄ᵢX',
      'Déterminer le nombre de protons, neutrons et électrons',
    ],
    sections: [
      {
        title: 'Noyau et cortège électronique',
        paragraphs: [
          'Un atome est électriquement neutre. Il est formé d’un noyau chargé positivement, qui contient des protons (charge +e) et des neutrons (neutres), et d’électrons (charge −e) qui se déplacent autour du noyau.',
          'Un proton et un neutron ont une masse presque égale, environ 1,67 × 10⁻²⁷ kg. Celle d’un électron est environ 1 836 fois plus petite : la masse de l’atome est donc concentrée dans son noyau.',
        ],
        formula: 'X : Z protons, A − Z neutrons, Z électrons',
        example: {
          title: 'Composition de l’atome de sodium ²³₁₁Na',
          steps: [
            'Le numéro atomique Z = 11 donne le nombre de protons : 11 protons.',
            'Le nombre de masse A = 23 donne protons + neutrons : 23 − 11 = 12 neutrons.',
            'L’atome est neutre : il possède autant d’électrons que de protons, soit 11 électrons.',
          ],
          result: '²³₁₁Na : 11 protons, 12 neutrons et 11 électrons.',
        },
      },
      {
        title: 'Dimensions et vide',
        paragraphs: [
          'Le rayon d’un atome est de l’ordre de 10⁻¹⁰ m (0,1 nm) alors que celui du noyau est de l’ordre de 10⁻¹⁵ m : l’atome est essentiellement constitué de vide. La masse volumique du noyau est colossale.',
        ],
        tip: 'La masse d’un atome est quasiment égale à celle de son noyau : on la mesure en unités de masse atomique u, avec 1 u ≈ 1,66 × 10⁻²⁷ kg.',
      },
    ],
    keyPoints: [
      'Atome = noyau (protons + neutrons) + électrons.',
      'Z = numéro atomique = nombre de protons = nombre d’électrons (atome neutre).',
      'A = nombre de masse = protons + neutrons.',
      'Un ion est un atome qui a perdu ou gagné des électrons.',
    ],
  },
  {
    id: 'modele-atomique',
    title: 'Modèles de l’atome',
    level: 'Lycée',
    duration: '25 min',
    summary: 'Du modèle de Dalton au modèle quantique : l’évolution historique des représentations.',
    objectives: [
      'Situer les grands modèles atomiques dans l’histoire',
      'Comprendre la notion de couche et de sous-couche',
      'Écrire une configuration électronique',
    ],
    sections: [
      {
        title: 'Une histoire de modèles',
        paragraphs: [
          'Dalton (1803) imagine l’atome comme une boule insécable. Thomson (1897) découvre l’électron et propose un modèle de « pudding » de charges. Rutherford (1911) montre, par l’expérience de la feuille d’or, que la charge positive est concentrée dans un noyau minuscule.',
          'Bohr (1913) ajoute des orbites quantifiées : l’électron ne peut occuper que certains niveaux d’énergie. Enfin, le modèle quantique (1926) décrit la position de l’électron par une probabilité : les orbitales.',
        ],
        tip: 'Un modèle n’est pas « faux » : il est valable dans un domaine. Le modèle de Bohr suffit pour expliquer les spectres de raies de l’hydrogène.',
      },
      {
        title: 'Configuration électronique',
        paragraphs: [
          'Les électrons se répartissent sur des couches (K, L, M…) puis des sous-couches s, p, d, f. On remplit d’abord les niveaux d’énergie les plus bas, en respectant la règle de Klechkowski et le principe de Pauli.',
          'Le carbone (Z = 11 pour le sodium, Z = 6 pour le carbone) s’écrit 1s² 2s² 2p². Les électrons de la couche externe, dits électrons de valence, déterminent les propriétés chimiques.',
        ],
        formula: 'Carbone : 1s² 2s² 2p²   |   Sodium : 1s² 2s² 2p⁶ 3s¹',
        example: {
          title: 'Configuration du sodium',
          steps: [
            'Z = 11 : il faut placer 11 électrons.',
            '1s² (2), 2s² (2), 2p⁶ (6) : 10 électrons placés.',
            'Il reste 1 électron : il va sur 3s.',
          ],
          result: 'Na : 1s² 2s² 2p⁶ 3s¹ — un seul électron de valence, d’où un cation Na⁺ très stable.',
        },
      },
    ],
    keyPoints: [
      'Chaque modèle décrit un aspect de l’atome et a son domaine de validité.',
      'Une orbitale est une région de probabilité de présence de l’électron.',
      'Les électrons de valence expliquent la position dans le tableau périodique et la réactivité.',
    ],
  },
  {
    id: 'elements',
    title: 'Les éléments chimiques',
    level: 'Collège',
    duration: '15 min',
    summary: 'Un élément est défini par son nombre de protons ; il existe 118 éléments connus.',
    objectives: [
      'Définir un élément chimique',
      'Lire un symbole et un numéro atomique',
      'Distinguer isotopes et ions',
    ],
    sections: [
      {
        title: 'Définition',
        paragraphs: [
          'Un élément chimique regroupe tous les atomes qui possèdent le même nombre de protons, c’est-à-dire le même numéro atomique Z. Il existe 118 éléments connus, dont 94 présents naturellement sur Terre.',
          'Le symbole commence par une majuscule, suivi éventuellement d’une minuscule : H, He, Na (du latin natrium), Fe (ferrum), Pb (plumbum).',
        ],
        tip: 'Attention : « élément » désigne une catégorie d’atomes, « corps simple » désigne la substance formée d’un seul élément (Fe, O₂, C).',
      },
      {
        title: 'Isotopes',
        paragraphs: [
          'Deux isotopes ont le même nombre de protons mais des nombres de neutrons différents : le carbone 12 (6 protons, 6 neutrons) et le carbone 14 (6 protons, 8 neutrons). Les propriétés chimiques sont presque identiques, mais la masse diffère.',
          'Le carbone 14 est radioactif ; sa désintégration sert à dater les objets anciens.',
        ],
        formula: '¹²₆C et ¹⁴₆C',
      },
    ],
    keyPoints: [
      'Un élément est défini par Z, son nombre de protons.',
      'Le tableau périodique classe les 118 éléments par Z croissant.',
      'Les isotopes diffèrent par leur nombre de neutrons.',
    ],
  },
  {
    id: 'tableau-periodique',
    title: 'Le tableau périodique',
    level: 'Lycée',
    duration: '20 min',
    summary: 'Organisation en périodes et colonnes, familles chimiques et périodicité des propriétés.',
    objectives: [
      'Situer un élément dans le tableau périodique',
      'Relier la position à la configuration électronique',
      'Identifier les familles : alcalins, halogènes, gaz nobles',
    ],
    sections: [
      {
        title: 'Périodes et colonnes',
        paragraphs: [
          'Les lignes sont appelées périodes : leur numéro correspond à la dernière couche occupée. Les colonnes sont les familles : les éléments d’une même colonne ont la même configuration électronique de valence et des propriétés chimiques voisines.',
          'La première période ne contient que H et He ; la deuxième contient 8 éléments ; la troisième 8 également ; les périodes suivantes contiennent 18 puis 32 éléments, car les sous-couches d et f se remplissent.',
        ],
        formula: 'Colonne 1 : ns¹ — Colonne 17 : ns² np⁵ — Colonne 18 : ns² np⁶',
        example: {
          title: 'Position du chlore',
          steps: [
            'Configuration du chlore (Z = 17) : 1s² 2s² 2p⁶ 3s² 3p⁵.',
            'Dernière couche occupée : n = 3 → 3ᵉ période.',
            '7 électrons sur la couche externe (3s² 3p⁵) → 17ᵉ colonne, famille des halogènes.',
          ],
          result: 'Le chlore est un halogène de la 3ᵉ période : il gagne facilement un électron pour former Cl⁻.',
        },
      },
      {
        title: 'Périodicité des propriétés',
        paragraphs: [
          'Le rayon atomique diminue de gauche à droite le long d’une période (la charge du noyau attire davantage les électrons) et augmente vers le bas (les couches s’empilent).',
          'L’électronégativité augmente vers la droite et vers le haut : le fluor est l’élément le plus électronégatif.',
        ],
        tip: 'Les gaz nobles (colonne 18) ont une couche de valence saturée : ils sont très peu réactifs.',
      },
    ],
    keyPoints: [
      'Période = numéro de la dernière couche occupée.',
      'Colonne = nombre d’électrons de valence, donc propriétés chimiques voisines.',
      'Rayon atomique et électronégativité varient de façon périodique.',
    ],
  },
  {
    id: 'liaisons',
    title: 'Liaisons chimiques',
    level: 'Lycée',
    duration: '25 min',
    summary: 'Liaisons covalentes, ioniques et métalliques ; schémas de Lewis et géométrie.',
    objectives: [
      'Établir un schéma de Lewis simple',
      'Distinguer liaison covalente et liaison ionique',
      'Prévoir la géométrie d’une molécule simple',
    ],
    sections: [
      {
        title: 'Trois grands types de liaisons',
        paragraphs: [
          'Une liaison covalente résulte de la mise en commun de deux électrons de valence, un par atome. Elle est polarisée si les deux atomes ont des électronégativités différentes, comme dans HCl.',
          'Une liaison ionique résulte de l’attraction électrostatique entre ions de charges opposées, par exemple Na⁺ et Cl⁻ dans le cristal de chlorure de sodium. La liaison métallique provient d’électrons délocalisés entre des cations : elle explique la conduction électrique des métaux.',
        ],
        formula: 'H• + •Cl → H–Cl (doublet liant)',
        example: {
          title: 'Schéma de Lewis de la molécule d’eau',
          steps: [
            'Oxygène : 6 électrons de valence, il lui en manque 2 → 2 doublets liants et 2 doublets non liants.',
            'Chaque hydrogène apporte 1 électron → 1 doublet liant O–H.',
            'Les 4 électrons restants de l’oxygène forment 2 doublets non liants.',
          ],
          result: 'H–O–H avec deux doublets non liants sur l’oxygène : la molécule est coudée (104,5°).',
        },
      },
      {
        title: 'Géométrie des molécules',
        paragraphs: [
          'La répulsion des doublets (modèle VSEPR) détermine la forme : linéaire (CO₂, 180°), triangulaire plane (120°), tétraédrique (CH₄, 109,5°), coudée (H₂O, 104,5°), pyramidale (NH₃, 107°).',
          'La polarité de la molécule dépend de la géométrie : CO₂ est apolaire car les deux liaisons polarisées se compensent, alors que H₂O est polaire.',
        ],
        tip: 'Deux doublets non liants « compriment » l’angle : c’est pourquoi l’angle H–O–H (104,5°) est plus petit que l’angle tétraédrique (109,5°).',
      },
    ],
    keyPoints: [
      'Liaison covalente = partage d’électrons ; liaison ionique = attraction d’ions.',
      'Le schéma de Lewis représente tous les électrons de valence.',
      'La géométrie découle de la répulsion des doublets (VSEPR).',
    ],
  },
  {
    id: 'molecules',
    title: 'Molécules et composés',
    level: 'Collège',
    duration: '20 min',
    summary: 'Lire et écrire une formule chimique, calculer une masse molaire.',
    objectives: [
      'Interpréter une formule brute',
      'Compter les atomes d’une formule avec parenthèses',
      'Calculer une masse molaire',
    ],
    sections: [
      {
        title: 'Lire une formule',
        paragraphs: [
          'La formule brute indique la nature et le nombre d’atomes. Dans H₂O, il y a 2 atomes d’hydrogène et 1 atome d’oxygène. Le nombre 1 n’est jamais écrit.',
          'Les parenthèses multiplient tout le groupe : Ca(OH)₂ contient 1 Ca, 2 O et 2 H. Le point de multiplication indique une molécule hydratée : CuSO₄·5H₂O contient 5 molécules d’eau par unité de sulfate de cuivre.',
        ],
        formula: 'Al₂(SO₄)₃ → 2 Al, 3 S, 12 O',
        example: {
          title: 'Masse molaire de Al₂(SO₄)₃',
          steps: [
            'M(Al) = 26,98 g/mol ; M(S) = 32,06 g/mol ; M(O) = 16,00 g/mol.',
            'M = 2 × 26,98 + 3 × (32,06 + 4 × 16,00)',
            'M = 53,96 + 3 × 96,06 = 53,96 + 288,18',
          ],
          result: 'M(Al₂(SO₄)₃) ≈ 342,14 g/mol.',
        },
      },
      {
        title: 'De la formule à la masse molaire',
        paragraphs: [
          'La masse molaire d’une espèce est la masse d’une mole de cette espèce, en g/mol. Elle se calcule en additionnant les masses molaires atomiques de tous les atomes de la formule.',
        ],
        tip: 'Une mole contient 6,022 140 76 × 10²³ entités (nombre d’Avogadro).',
      },
    ],
    keyPoints: [
      'Les indices indiquent le nombre d’atomes ; les parenthèses multiplient un groupe.',
      'Masse molaire = somme des masses atomiques × nombres d’atomes.',
      'Une mole = 6,022 × 10²³ entités.',
    ],
  },
  {
    id: 'reactions',
    title: 'Les réactions chimiques',
    level: 'Collège',
    duration: '20 min',
    summary: 'Écrire une équation, respecter la conservation des atomes et de la charge.',
    objectives: [
      'Écrire l’équation d’une transformation',
      'Respecter la conservation des éléments',
      'Identifier les états physiques',
    ],
    sections: [
      {
        title: 'Écrire une équation',
        paragraphs: [
          'Une équation chimique s’écrit avec les formules des réactifs à gauche, une flèche, puis les formules des produits à droite. Les coefficients stœchiométriques placés devant les formules indiquent les proportions dans lesquelles les espèces réagissent.',
          'On précise souvent l’état physique entre parenthèses : (s) solide, (l) liquide, (g) gaz, (aq) solution aqueuse. Exemple : 2 H₂(g) + O₂(g) → 2 H₂O(l).',
        ],
        formula: 'a A + b B → c C + d D',
        tip: 'On n’écrit jamais « = » mais une flèche « → », et on ne modifie jamais les formules : seuls les coefficients changent lors de l’équilibrage.',
      },
      {
        title: 'Conservation',
        paragraphs: [
          'Lors d’une réaction chimique, les atomes ne disparaissent pas : le nombre d’atomes de chaque élément est le même de part et d’autre. La charge électrique globale se conserve également dans les réactions ioniques.',
          'Une équation est équilibrée lorsque ces deux conditions sont remplies avec les plus petits coefficients entiers possibles.',
        ],
        example: {
          title: 'Vérifier l’équation du méthane',
          steps: [
            'CH₄ + 2 O₂ → CO₂ + 2 H₂O',
            'Carbone : 1 à gauche, 1 à droite ✓',
            'Hydrogène : 4 à gauche, 4 à droite ✓',
            'Oxygène : 4 à gauche, 2 + 2 = 4 à droite ✓',
          ],
          result: 'L’équation est correctement équilibrée.',
        },
      },
    ],
    keyPoints: [
      'Réactifs → produits, avec des coefficients entiers.',
      'Les atomes et la charge se conservent.',
      'Les états physiques (s), (l), (g), (aq) précisent le milieu.',
    ],
  },
  {
    id: 'equilibrage',
    title: 'Équilibrage des équations',
    level: 'Lycée',
    duration: '30 min',
    summary: 'Méthodes d’équilibrage : ajustement successif et méthode algébrique rigoureuse.',
    objectives: [
      'Équilibrer une équation par ajustement',
      'Comprendre la méthode algébrique',
      'Vérifier la conservation de la matière',
    ],
    sections: [
      {
        title: 'Méthode par ajustement',
        paragraphs: [
          'On commence par l’élément présent dans le plus petit nombre de composés, souvent un métal. On équilibre ensuite les non-métaux, puis l’hydrogène, et enfin l’oxygène. On multiplie les coefficients jusqu’à obtenir des entiers.',
          'Pour les combustions d’hydrocarbures, l’ordre pratique est : carbone, puis hydrogène, puis oxygène.',
        ],
        example: {
          title: 'Combustion du propane',
          steps: [
            'C₃H₈ + O₂ → CO₂ + H₂O',
            'Carbone : 3 CO₂ → C₃H₈ + O₂ → 3 CO₂ + H₂O',
            'Hydrogène : 8 H donc 4 H₂O → C₃H₈ + O₂ → 3 CO₂ + 4 H₂O',
            'Oxygène à droite : 3 × 2 + 4 × 1 = 10 donc 5 O₂',
          ],
          result: 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O',
        },
      },
      {
        title: 'Méthode algébrique',
        paragraphs: [
          'On attribue un coefficient inconnu à chaque espèce, puis on écrit une équation de conservation par élément. On résout le système en choisissant une inconnue arbitraire, puis on multiplie pour obtenir des entiers.',
          'Cette méthode, utilisée par l’application, fonctionne même pour les réactions complexes à plusieurs produits.',
        ],
        formula: 'a H₂ + b O₂ → c H₂O : 2a = 2c et 2b = c',
        example: {
          title: 'Résolution algébrique',
          steps: [
            'H : 2a = 2c donc a = c.',
            'O : 2b = c donc b = c/2.',
            'On choisit c = 2 : a = 2 et b = 1.',
          ],
          result: '2 H₂ + O₂ → 2 H₂O',
        },
      },
    ],
    keyPoints: [
      'Ne jamais modifier les formules, seulement les coefficients.',
      'L’équilibrage conserve les atomes et la charge.',
      'La méthode algébrique est déterministe et vérifiable.',
    ],
  },
  {
    id: 'acides-bases',
    title: 'Acides et bases',
    level: 'Lycée',
    duration: '25 min',
    summary: 'pH, couples acide/base, réactions de neutralisation et dosage.',
    objectives: [
      'Définir un acide et une base',
      'Calculer un pH',
      'Écrire une réaction de neutralisation',
    ],
    sections: [
      {
        title: 'Définitions',
        paragraphs: [
          'Selon Brønsted, un acide est une espèce capable de céder un proton H⁺, une base est capable d’en capter un. Un couple acide/base s’écrit AH/A⁻. L’eau est amphotère : elle peut jouer les deux rôles.',
          'Le pH mesure l’acidité : pH = −log([H₃O⁺]). Une solution est acide si pH < 7, basique si pH > 7, neutre si pH = 7 à 25 °C.',
        ],
        formula: 'pH = −log([H₃O⁺])   |   [H₃O⁺] × [HO⁻] = 10⁻¹⁴ à 25 °C',
        example: {
          title: 'Calcul du pH d’une solution',
          steps: [
            'On dissout du chlorure d’hydrogène : [H₃O⁺] = 2,0 × 10⁻³ mol/L.',
            'pH = −log(2,0 × 10⁻³)',
            'pH = 3 − log(2,0) ≈ 3 − 0,30',
          ],
          result: 'pH ≈ 2,70 : la solution est acide.',
        },
      },
      {
        title: 'Neutralisation et dosage',
        paragraphs: [
          'La réaction entre un acide et une base produit un sel et de l’eau : HCl + NaOH → NaCl + H₂O. À l’équivalence d’un dosage, les quantités de matière d’acide et de base sont dans les proportions stœchiométriques.',
          'Un indicateur coloré change de couleur au voisinage de sa zone de virage : l’hélianthine (3,1–4,4), le bleu de bromothymol (6,0–7,6), la phénolphtaléine (8,2–10,0).',
        ],
        tip: 'Acide fort : dissociation totale. Acide faible : dissociation partielle, il faut la constante d’acidité Ka pour calculer le pH.',
      },
    ],
    keyPoints: [
      'Acide = donneur de H⁺ ; base = accepteur de H⁺.',
      'pH = −log[H₃O⁺].',
      'À l’équivalence, acide et base sont en proportions stœchiométriques.',
    ],
  },
  {
    id: 'oxydoreduction',
    title: 'Oxydoréduction',
    level: 'Lycée',
    duration: '30 min',
    summary: 'Échange d’électrons, nombres d’oxydation, couples rédox et piles.',
    objectives: [
      'Identifier un oxydant et un réducteur',
      'Écrire une demi-équation électronique',
      'Équilibrer une réaction rédox en milieu acide',
    ],
    sections: [
      {
        title: 'Oxydant, réducteur',
        paragraphs: [
          'Un oxydant capte des électrons, un réducteur en cède. Un couple oxydant/réducteur s’écrit Ox/Red. Dans le couple Cu²⁺/Cu, l’ion cuivre(II) est l’oxydant et le métal cuivre le réducteur.',
          'Une oxydation est une perte d’électrons, une réduction est un gain d’électrons. Les deux se produisent simultanément : c’est une réaction d’oxydoréduction.',
        ],
        formula: 'Zn → Zn²⁺ + 2 e⁻  (oxydation)   |   Cu²⁺ + 2 e⁻ → Cu  (réduction)',
        example: {
          title: 'Équilibrer MnO₄⁻ + Fe²⁺ en milieu acide',
          steps: [
            'Demi-équation du manganèse : MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O',
            'Demi-équation du fer : Fe²⁺ → Fe³⁺ + e⁻, à multiplier par 5.',
            'On additionne en éliminant les électrons : MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺',
          ],
          result: 'Le permanganate (violet) se décolore : c’est un test de présence d’ions fer(II).',
        },
      },
      {
        title: 'Nombre d’oxydation et piles',
        paragraphs: [
          'Le nombre d’oxydation (n.o.) compte les électrons « attribués » à un atome. Il augmente lors d’une oxydation et diminue lors d’une réduction. Dans MnO₄⁻, le n.o. du manganèse vaut +VII.',
          'Une pile met en série deux couples : l’oxydation a lieu à l’anode (pôle −), la réduction à la cathode (pôle +). La force électromotrice vaut E°(cathode) − E°(anode).',
        ],
        tip: 'Règles du n.o. : un corps simple vaut 0 ; l’oxygène vaut −II (sauf dans H₂O₂ où il vaut −I) ; l’hydrogène vaut +I avec les non-métaux.',
      },
    ],
    keyPoints: [
      'Oxydation = perte d’électrons ; réduction = gain d’électrons.',
      'Les électrons doivent être équilibrés entre les deux demi-équations.',
      'Le n.o. permet de repérer rapidement une réaction rédox.',
    ],
  },
  {
    id: 'solutions',
    title: 'Solutions chimiques',
    level: 'Collège',
    duration: '20 min',
    summary: 'Solvant, soluté, dissolution et tests de reconnaissance des ions.',
    objectives: [
      'Distinguer solvant et soluté',
      'Décrire une dissolution',
      'Réaliser les tests caractéristiques d’ions',
    ],
    sections: [
      {
        title: 'Dissolution',
        paragraphs: [
          'Une solution est un mélange homogène d’un solvant (liquide majoritaire, souvent l’eau) et d’un ou plusieurs solutés. Lors d’une dissolution, les molécules d’eau entourent et séparent les ions ou les molécules du soluté.',
          'Une solution est saturée lorsqu’elle ne peut plus dissoudre de soluté à une température donnée. La solubilité s’exprime en g/L.',
        ],
        formula: 'CuSO₄(s) → Cu²⁺(aq) + SO₄²⁻(aq)',
        tip: 'La masse se conserve lors d’une dissolution : la masse de la solution est la somme des masses du solvant et du soluté.',
      },
      {
        title: 'Tests de reconnaissance',
        paragraphs: [
          'Ions chlorure : précipité blanc avec le nitrate d’argent (AgCl), qui noircit à la lumière. Ions sulfate : précipité blanc avec le chlorure de baryum (BaSO₄). Ions cuivre(II) : couleur bleue en solution, précipité bleu avec la soude. Ions fer(II) : précipité vert ; ions fer(III) : précipité rouille.',
          'Le dioxyde de carbone trouble l’eau de chaux ; le dioxygène ravive une flamme ; le dihydrogène produit une petite détonation.',
        ],
      },
    ],
    keyPoints: [
      'Solution = solvant + soluté(s), mélange homogène.',
      'Une dissolution conserve la masse.',
      'Chaque ion a un test caractéristique (précipité coloré).',
    ],
  },
  {
    id: 'concentrations',
    title: 'Concentrations',
    level: 'Lycée',
    duration: '25 min',
    summary: 'Concentration massique, molaire, dilution et facteur de dilution.',
    objectives: [
      'Calculer une concentration molaire',
      'Préparer une solution par dilution',
      'Utiliser la relation C = n/V',
    ],
    sections: [
      {
        title: 'Deux concentrations',
        paragraphs: [
          'La concentration massique t (g/L) est la masse de soluté par litre de solution. La concentration molaire C (mol/L) est la quantité de matière de soluté par litre de solution. On passe de l’une à l’autre grâce à la masse molaire : C = t / M.',
        ],
        formula: 'C = n / V   |   t = m / V   |   C = t / M',
        example: {
          title: 'Préparer 250 mL de solution à 0,10 mol/L de NaCl',
          steps: [
            'n = C × V = 0,10 × 0,250 = 0,025 mol.',
            'M(NaCl) = 23,0 + 35,5 = 58,5 g/mol.',
            'm = n × M = 0,025 × 58,5 = 1,46 g.',
          ],
          result: 'Peser 1,46 g de NaCl, les dissoudre dans une fiole jaugée de 250 mL, compléter au trait de jauge.',
        },
      },
      {
        title: 'Dilution',
        paragraphs: [
          'Lors d’une dilution, la quantité de matière de soluté est conservée : C₁ × V₁ = C₂ × V₂. Le facteur de dilution F = C₁/C₂ = V₂/V₁.',
        ],
        formula: 'C₁ V₁ = C₂ V₂',
        example: {
          title: 'Diluer 10 fois',
          steps: [
            'Solution mère : C₁ = 0,50 mol/L. On veut 100 mL à C₂ = 0,050 mol/L.',
            'V₁ = C₂ × V₂ / C₁ = 0,050 × 0,100 / 0,50 = 0,010 L.',
            'Prélever 10,0 mL avec une pipette jaugée et compléter à 100 mL.',
          ],
          result: 'Facteur de dilution F = 10 ; prélèvement de 10,0 mL.',
        },
      },
    ],
    keyPoints: [
      'C = n/V (mol/L), t = m/V (g/L), C = t/M.',
      'Dilution : C₁V₁ = C₂V₂.',
      'La quantité de matière se conserve lors d’une dilution.',
    ],
  },
  {
    id: 'stoechiometrie',
    title: 'Stœchiométrie',
    level: 'Lycée',
    duration: '35 min',
    summary: 'Tableau d’avancement, réactif limitant, rendement.',
    objectives: [
      'Construire un tableau d’avancement',
      'Identifier le réactif limitant',
      'Calculer un rendement',
    ],
    sections: [
      {
        title: 'Tableau d’avancement',
        paragraphs: [
          'Les coefficients stœchiométriques donnent les proportions dans lesquelles les espèces réagissent. Le tableau d’avancement suit l’évolution des quantités de matière en fonction de l’avancement x.',
          'Le réactif limitant est celui qui est entièrement consommé en premier : il impose l’avancement maximal x_max.',
        ],
        formula: 'n(A)/a = n(B)/b à l’état stœchiométrique',
        example: {
          title: 'Combustion de 4,0 g de méthane dans 16,0 g de dioxygène',
          steps: [
            'CH₄ + 2 O₂ → CO₂ + 2 H₂O. M(CH₄) = 16,0 g/mol ; M(O₂) = 32,0 g/mol.',
            'n(CH₄) = 4,0/16,0 = 0,25 mol ; n(O₂) = 16,0/32,0 = 0,50 mol.',
            'Il faut 2 × 0,25 = 0,50 mol de O₂ : les réactifs sont en proportions stœchiométriques.',
            'x_max = 0,25 mol → n(CO₂) = 0,25 mol et n(H₂O) = 0,50 mol.',
          ],
          result: 'Masse de CO₂ formée : 0,25 × 44,0 = 11,0 g.',
        },
      },
      {
        title: 'Rendement',
        paragraphs: [
          'Le rendement compare la quantité de produit réellement obtenue à la quantité théorique maximale : η = n_expérimental / n_théorique, souvent exprimé en pourcentage. Un rendement est toujours inférieur ou égal à 100 %.',
        ],
        formula: 'η = (n_exp / n_th) × 100 %',
        tip: 'Un rendement supérieur à 100 % signale une erreur de mesure ou un produit impur, jamais une réaction « meilleure que parfaite ».',
      },
    ],
    keyPoints: [
      'Les coefficients donnent les proportions molaires, pas les masses.',
      'Le réactif limitant impose x_max.',
      'Rendement = quantité obtenue / quantité théorique.',
    ],
  },
  {
    id: 'thermochimie',
    title: 'Thermochimie',
    level: 'Lycée',
    duration: '30 min',
    summary: 'Énergie des réactions : enthalpie, exothermique et endothermique.',
    objectives: [
      'Distinguer réaction exothermique et endothermique',
      'Utiliser Q = m·c·ΔT',
      'Interpréter l’enthalpie de réaction',
    ],
    sections: [
      {
        title: 'Transferts d’énergie',
        paragraphs: [
          'Une réaction exothermique libère de l’énergie vers le milieu extérieur : la température augmente (combustion, neutralisation). Une réaction endothermique en absorbe : la température diminue (dissolution du nitrate d’ammonium, cuisson).',
          'L’énergie échangée par un corps qui se réchauffe se calcule avec Q = m × c × ΔT, où c est la capacité thermique massique (4,18 J·g⁻¹·K⁻¹ pour l’eau).',
        ],
        formula: 'Q = m × c × ΔT',
        example: {
          title: 'Chauffer 200 g d’eau de 20 °C à 60 °C',
          steps: [
            'ΔT = 60 − 20 = 40 K.',
            'Q = 200 × 4,18 × 40',
            'Q = 33 440 J',
          ],
          result: 'Il faut environ 33,4 kJ (soit 33,4 × 10³ J).',
        },
      },
      {
        title: 'Enthalpie de réaction',
        paragraphs: [
          'L’enthalpie de réaction ΔrH est l’énergie échangée à pression constante. Elle est négative pour une réaction exothermique, positive pour une endothermique. On l’exprime en kJ/mol.',
          'La loi de Hess permet de calculer une enthalpie inconnue par combinaison d’enthalpies connues, car l’enthalpie est une fonction d’état.',
        ],
        tip: 'L’énergie d’activation est la barrière à franchir : un catalyseur la diminue sans modifier le bilan énergétique.',
      },
    ],
    keyPoints: [
      'Exothermique : libère de l’énergie (ΔH < 0). Endothermique : en absorbe (ΔH > 0).',
      'Q = m·c·ΔT pour un échauffement.',
      'Un catalyseur accélère sans changer le bilan.',
    ],
  },
  {
    id: 'organique',
    title: 'Chimie organique',
    level: 'Lycée',
    duration: '30 min',
    summary: 'Chaînes carbonées, groupes fonctionnels et nomenclature.',
    objectives: [
      'Reconnaître les groupes fonctionnels usuels',
      'Nommer un alcane simple',
      'Écrire une formule semi-développée',
    ],
    sections: [
      {
        title: 'Le carbone, élément de la vie',
        paragraphs: [
          'Le carbone forme quatre liaisons covalentes : il peut construire des chaînes, des cycles et des ramifications. Les alcanes sont des molécules ne contenant que des atomes de carbone et d’hydrogène reliés par des liaisons simples ; leur formule générale est CₙH₂ₙ₊₂.',
          'Les groupes fonctionnels donnent les propriétés chimiques : hydroxyle (–OH, alcools), carbonyle (C=O), carboxyle (–COOH, acides carboxyliques), amino (–NH₂).',
        ],
        formula: 'Alcane : CₙH₂ₙ₊₂   |   Alcool : R–OH   |   Acide carboxylique : R–COOH',
        example: {
          title: 'Nommer un alcane à 4 carbones',
          steps: [
            'Préfixe pour 4 carbones : « but- ».',
            'Famille des alcanes : suffixe « -ane ».',
            'Formule : C₄H₁₀, formule semi-développée CH₃–CH₂–CH₂–CH₃.',
          ],
          result: 'Butane.',
        },
      },
      {
        title: 'Isomères',
        paragraphs: [
          'Deux isomères ont la même formule brute mais des enchaînements différents : le butane (chaîne linéaire) et le 2-méthylpropane (ramifié) sont isomères de formule C₄H₁₀. Leurs propriétés physiques diffèrent (température d’ébullition, par exemple).',
        ],
        tip: 'La nomenclature officielle (IUPAC) choisit la plus longue chaîne carbonée et numérote à partir de l’extrémité donnant les plus petits indices aux substituants.',
      },
    ],
    keyPoints: [
      'Le carbone est tétravalent : quatre liaisons.',
      'Alcanes : CₙH₂ₙ₊₂, liaisons simples.',
      'Les groupes fonctionnels déterminent les propriétés chimiques.',
      'Isomères : même formule brute, structures différentes.',
    ],
  },
];

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}

export function lessonsByLevel(level: LessonLevel | 'Tous'): Lesson[] {
  if (level === 'Tous') return LESSONS;
  return LESSONS.filter((lesson) => lesson.level === level || lesson.level === 'Tous niveaux');
}
