import type { Lesson } from '../lib/curriculum';

/**
 * Niveaux 9 à 13 : chimie organique.
 * Références : IUPAC, Nomenclature of Organic Chemistry (Blue Book, 2013) et
 * Recommendations 2013 ; Clayden, Greeves & Warren, Organic Chemistry (2e éd.) ;
 * Vollhardt & Schore, Organic Chemistry.
 */

export const LEVEL_9: Lesson[] = [
  {
    id: 'n9-carbone',
    level: 9,
    domain: 'Chimie organique',
    module: 'Le carbone',
    chapter: 'Tétravalence',
    order: 1,
    title: 'Le carbone et sa tétravalence',
    summary: 'Pourquoi le carbone est la base de la chimie organique.',
    duration: 14,
    prerequisites: ['n4-hybridation'],
    objectives: [
      'Expliquer la tétravalence du carbone',
      'Distinguer carbone primaire, secondaire, tertiaire, quaternaire',
      'Relier l’enchaînement du carbone à la diversité organique',
    ],
    intro:
      'Le carbone possède quatre électrons de valence : il forme quatre liaisons covalentes et peut s’enchaîner avec lui-même sans limite pratique. Cette combinaison explique le nombre immense de composés organiques connus.',
    sections: [
      {
        title: 'Quatre liaisons, quatre hybridations',
        body: [
          'Un carbone lié à quatre atomes est hybridé sp³ (tétraédrique) ; à trois atomes, sp² (plan) ; à deux atomes, sp (linéaire). Dans tous les cas, la somme des ordres de liaison vaut 4 : CH₄, C₂H₄ (une double), C₂H₂ (une triple).',
          'La chaîne carbonée peut être linéaire, ramifiée ou cyclique, saturée ou insaturée. Chaque squelette définit une famille de composés aux propriétés voisines.',
        ],
        formula: 'Carbone : 1s² 2s² 2p² → 4 électrons de valence',
      },
      {
        title: 'Classes de carbones',
        body: [
          'Un carbone primaire (1°) est lié à un seul autre carbone, secondaire (2°) à deux, tertiaire (3°) à trois, quaternaire (4°) à quatre. Cette classification conditionne la réactivité : un carbone tertiaire porteur d’un groupe partant réagit par SN1, un primaire par SN2.',
        ],
        tip: 'Le nombre d’hydrogènes portés par un carbone vaut 4 − (nombre de liaisons aux autres atomes), en tenant compte des doubles liaisons : un carbone doublement lié ne porte que deux hydrogènes au maximum.',
      },
    ],
    examples: [
      {
        title: 'Classer les carbones',
        statement: 'Classer les carbones du 2-méthylpropane (isobutane).',
        steps: [
          'Le carbone central est lié à trois autres carbones : tertiaire.',
          'Les trois carbones terminaux ne sont liés qu’au central : primaires.',
        ],
        result: 'Un carbone 3° et trois carbones 1° ; formule C₄H₁₀.',
      },
    ],
    keyPoints: [
      'Le carbone forme quatre liaisons covalentes.',
      'sp³, sp², sp : tétraédrique, plan, linéaire.',
      'Carbones 1°, 2°, 3°, 4° selon le nombre de voisins carbonés.',
    ],
    quiz: [
      {
        prompt: 'Combien de liaisons forme un carbone neutre dans un composé organique ?',
        choices: ['2', '3', '4', '5'],
        answer: 2,
        explanation: 'La tétravalence du carbone impose quatre liaisons covalentes (simples, doubles ou triples).',
      },
    ],
    tags: ['carbone', 'tétravalence'],
  },
  {
    id: 'n9-chaines',
    level: 9,
    domain: 'Chimie organique',
    module: 'Le carbone',
    chapter: 'Squelettes carbonés',
    order: 2,
    title: 'Chaînes ouvertes, fermées, saturées, insaturées',
    summary: 'Décrire un squelette carboné avec le vocabulaire exact.',
    duration: 14,
    prerequisites: ['n9-carbone'],
    objectives: [
      'Distinguer chaîne ouverte et chaîne fermée',
      'Distinguer saturée et insaturée',
      'Reconnaître une ramification',
    ],
    intro:
      'Le squelette carboné est l’ossature de la molécule. Sa description (ouverte/fermée, linéaire/ramifiée, saturée/insaturée) est la première étape de toute nomenclature.',
    sections: [
      {
        title: 'Vocabulaire',
        body: [
          'Chaîne ouverte (acyclique) : les extrémités sont distinctes (butane). Chaîne fermée (cyclique) : les extrémités sont réunies (cyclohexane). Chaîne linéaire : un seul chemin d’un bout à l’autre. Chaîne ramifiée : un carbone porte au moins deux chaînes carbonées.',
          'Saturée : uniquement des liaisons simples (alcanes). Insaturée : au moins une double (alcènes) ou triple liaison (alcynes). Un cycle peut aussi être insaturé (cyclohexène) ou aromatique (benzène).',
        ],
        formula: 'Alcane : CₙH₂ₙ₊₂ ; alcène acyclique : CₙH₂ₙ ; alcyne acyclique : CₙH₂ₙ₋₂',
      },
      {
        title: 'Degré d’insaturation',
        body: [
          'Le degré d’insaturation (ou nombre de déficits en hydrogène) se calcule par DBE = (2C + 2 + N − H − X)/2 pour un composé C, H, N, X (halogènes). Chaque double liaison ou cycle compte pour 1, chaque triple liaison pour 2.',
          'Exemple : C₆H₆ → DBE = (12 + 2 − 6)/2 = 4 : trois doubles liaisons et un cycle, ce qui correspond au benzène.',
        ],
        tip: 'Un cycle compte comme une insaturation même sans double liaison : le cyclohexane C₆H₁₂ a DBE = 1.',
      },
    ],
    examples: [
      {
        title: 'Calculer un DBE',
        statement: 'Quel est le degré d’insaturation de C₄H₆ ?',
        steps: [
          'DBE = (2×4 + 2 − 6)/2 = (10 − 6)/2 = 2.',
          'Deux insaturations : deux doubles liaisons (butadiène) ou un alcyne, ou un cycle avec une double liaison.',
        ],
        result: 'DBE = 2 : plusieurs isomères sont possibles, dont le buta-1,3-diène et le but-1-yne.',
      },
    ],
    keyPoints: [
      'Ouverte/fermée ; linéaire/ramifiée ; saturée/insaturée.',
      'DBE compte doubles liaisons, triples liaisons et cycles.',
      'Un cycle est une insaturation.',
    ],
    quiz: [
      {
        prompt: 'Le cyclohexane C₆H₁₂ possède un degré d’insaturation de :',
        choices: ['0', '1', '2', '3'],
        answer: 1,
        explanation: 'DBE = (12 + 2 − 12)/2 = 1 : le cycle compte pour une insaturation.',
      },
    ],
    tags: ['chaînes', 'DBE'],
  },
  {
    id: 'n9-formules-organiques',
    level: 9,
    domain: 'Chimie organique',
    module: 'Le carbone',
    chapter: 'Représentations',
    order: 3,
    title: 'Les quatre représentations d’une molécule',
    summary: 'Brute, semi-développée, développée, topologique.',
    duration: 15,
    prerequisites: ['n9-chaines'],
    objectives: [
      'Passer d’une représentation à une autre',
      'Lire une formule topologique',
      'Éviter les ambiguïtés d’écriture',
    ],
    intro:
      'Une même molécule peut s’écrire de quatre façons. Choisir la bonne représentation dépend de ce que l’on veut montrer : composition, enchaînement, géométrie ou squelette.',
    sections: [
      {
        title: 'Du plus abstrait au plus explicite',
        body: [
          'Formule brute : C₃H₈O (composition seule). Formule semi-développée : CH₃–CH₂–CH₂–OH (groupes fonctionnels visibles, liaisons C–H implicites). Formule développée : tous les atomes et toutes les liaisons représentés. Formule topologique : squelette en zigzag, les sommets sont des carbones, les hétéroatomes sont écrits.',
          'La formule topologique omet les H portés par les carbones, mais jamais ceux portés par O, N ou S. Un sommet terminal est un CH₃ ; un sommet à deux liaisons est un CH₂.',
        ],
        tip: '« CH₃CH₂OH » et « C₂H₆O » ne désignent pas la même information : la première impose l’éthanol, la seconde admet aussi le diméthyléther. La formule brute seule ne permet jamais d’identifier un isomère.',
      },
    ],
    examples: [
      {
        title: 'Lire une topologique',
        statement: 'Une ligne brisée à quatre sommets, avec un OH sur le deuxième sommet : quelle molécule ?',
        steps: [
          'Quatre sommets = quatre carbones : butane.',
          'OH sur le carbone 2 : butan-2-ol.',
        ],
        result: 'CH₃–CH(OH)–CH₂–CH₃, formule C₄H₁₀O.',
      },
    ],
    keyPoints: [
      'La formule brute ne décrit pas l’enchaînement.',
      'La topologique omet les H des carbones.',
      'La semi-développée montre les groupes fonctionnels.',
    ],
    quiz: [
      {
        prompt: 'Quelle représentation distingue l’éthanol du diméthyléther ?',
        choices: ['La formule brute', 'La formule semi-développée', 'La masse molaire', 'Le degré d’insaturation'],
        answer: 1,
        explanation: 'Les deux isomères partagent C₂H₆O ; seule la formule développée/semi-développée les distingue.',
      },
    ],
    tags: ['représentations', 'formules'],
  },
  {
    id: 'n9-groupes-fonctionnels',
    level: 9,
    domain: 'Chimie organique',
    module: 'Groupes fonctionnels',
    chapter: 'Familles',
    order: 1,
    title: 'Groupes fonctionnels et familles',
    summary: 'Un groupe caractéristique, une famille, des propriétés.',
    duration: 18,
    prerequisites: ['n9-formules-organiques'],
    objectives: [
      'Reconnaître les principaux groupes fonctionnels',
      'Associer un groupe à sa famille et à son suffixe',
      'Prévoir une propriété caractéristique',
    ],
    intro:
      'Un groupe fonctionnel est un ensemble d’atomes qui confère à la molécule ses propriétés chimiques. Toute la nomenclature organique s’organise autour de lui.',
    sections: [
      {
        title: 'Panorama',
        body: [
          'Alcool : –OH (suffixe -ol). Éther : –O– (préfixe alkoxy). Aldéhyde : –CHO (-al). Cétone : C=O entre deux carbones (-one). Acide carboxylique : –COOH (-oïque). Ester : –COO– (-oate de alkyle). Amine : –NH₂, –NHR, –NR₂ (-amine). Amide : –CONH₂ (-amide). Nitrile : –C≡N (-nitrile). Thiol : –SH (-thiol).',
          'Halogénoalcane : atome de chlore, brome, iode ou fluor (préfixe chloro-, bromo-, iodo-, fluoro-). Alcène : C=C (-ène). Alcyne : C≡C (-yne).',
        ],
        formula: 'Alcool R–OH ; aldéhyde R–CHO ; cétone R–CO–R’ ; acide R–COOH',
      },
      {
        title: 'Propriétés associées',
        body: [
          'Les alcools et acides carboxyliques forment des liaisons hydrogène : points d’ébullition élevés et solubilité dans l’eau. Les aldéhydes et cétones sont polaires mais sans donneur de liaison hydrogène fort. Les acides carboxyliques réagissent avec les bases (pKa ≈ 4-5) ; les amines sont basiques (pKa du conjugate ≈ 10-11).',
        ],
        tip: 'Le groupe –OH sur un carbone insaturé n’est pas un phénol : dans un phénol, le –OH est directement lié à un carbone aromatique, ce qui change son acidité (pKa ≈ 10 au lieu de 16).',
      },
    ],
    examples: [
      {
        title: 'Identifier une famille',
        statement: 'Quelle est la famille de CH₃–CO–CH₂–CH₃ ?',
        steps: [
          'Le groupe C=O est situé entre deux carbones.',
          'Aucun H porté par le carbone du carbonyle.',
        ],
        result: 'C’est une cétone : butan-2-one (méthyléthylcétone).',
      },
    ],
    keyPoints: [
      'Un groupe fonctionnel détermine les propriétés.',
      'Le suffixe dépend de la priorité des groupes.',
      'Alcools/acides : liaisons hydrogène.',
    ],
    quiz: [
      {
        prompt: 'Le groupe –COOH caractérise :',
        choices: ['Un alcool', 'Un aldéhyde', 'Un acide carboxylique', 'Un ester'],
        answer: 2,
        explanation: '–COOH est le groupe carboxyle, caractéristique des acides carboxyliques.',
      },
    ],
    tags: ['groupes', 'familles'],
  },
  {
    id: 'n9-priorites',
    level: 9,
    domain: 'Chimie organique',
    module: 'Groupes fonctionnels',
    chapter: 'Priorités',
    order: 2,
    title: 'Priorité des groupes fonctionnels',
    summary: 'Quel groupe donne le suffixe quand plusieurs sont présents.',
    duration: 16,
    prerequisites: ['n9-groupes-fonctionnels'],
    objectives: [
      'Classer les groupes par priorité',
      'Choisir le suffixe et les préfixes',
      'Nommer un composé polyfonctionnel simple',
    ],
    intro:
      'Lorsqu’une molécule contient plusieurs groupes, un seul donne le suffixe : c’est le groupe prioritaire. Les autres deviennent des préfixes, souvent sous forme « hydroxy », « oxo », « amino ».',
    sections: [
      {
        title: 'Ordre de priorité décroissant',
        body: [
          'Acide carboxylique > ester > amide > nitrile > aldéhyde > cétone > alcool > amine > éther > halogène. Les alcènes et alcynes ne sont jamais prioritaires devant un groupe carboné oxygéné ; ils restent des indicateurs d’insaturation.',
          'Exemple : HO–CH₂–CH₂–COOH est un acide (prioritaire) portant un –OH : acide 3-hydroxypropanoïque. Le suffixe est celui de l’acide, l’alcool devient préfixe hydroxy.',
        ],
        formula: 'COOH > COOR > CONH₂ > CN > CHO > C=O > OH > NH₂ > OR > X',
      },
      {
        title: 'Cas particuliers',
        body: [
          'Le groupe carbonyle d’un aldéhyde en fin de chaîne porte toujours le numéro 1 : il n’est pas besoin de le préciser. Une cétone doit être numérotée de façon à lui donner le plus petit numéro possible.',
        ],
        tip: 'Deux groupes identiques ne changent pas la logique : un diacide est nommé « acide ...dioïque », un diol « ...diol ».',
      },
    ],
    examples: [
      {
        title: 'Nommer un polyfonctionnel',
        statement: 'Nommer CH₃–CO–CH₂–CH₂–OH.',
        steps: [
          'Groupes : cétone (prioritaire) et alcool.',
          'Chaîne de 4 carbones, cétone en 2, alcool en 4.',
        ],
        result: '4-hydroxybutan-2-one.',
      },
    ],
    keyPoints: [
      'Un seul suffixe : celui du groupe prioritaire.',
      'Les autres groupes deviennent des préfixes.',
      'Le carbone du carboxyle est toujours C1.',
    ],
    quiz: [
      {
        prompt: 'Entre –OH et –COOH, le groupe prioritaire est :',
        choices: ['–OH', '–COOH', 'Aucun', 'Les deux'],
        answer: 1,
        explanation: 'L’acide carboxylique est prioritaire sur l’alcool : suffixe -oïque, préfixe hydroxy.',
      },
    ],
    tags: ['priorités', 'nomenclature'],
  },
];

export const LEVEL_10: Lesson[] = [
  {
    id: 'n10-chaine-principale',
    level: 10,
    domain: 'Chimie organique',
    module: 'Chaînes ramifiées',
    chapter: 'Chaîne principale',
    order: 1,
    title: 'Identifier la chaîne principale',
    summary: 'La règle de la chaîne la plus longue et ses critères de départage.',
    duration: 20,
    prerequisites: ['n9-groupes-fonctionnels'],
    objectives: [
      'Trouver la chaîne carbonée la plus longue',
      'Départager plusieurs chaînes de même longueur',
      'Comprendre pourquoi ce choix change le nom',
    ],
    intro:
      'La chaîne principale est le squelette qui donne son nom de base à la molécule. Ce n’est pas forcément la chaîne écrite horizontalement : c’est la plus longue, et en cas d’égalité, celle qui porte le plus de substituants.',
    sections: [
      {
        title: 'Règle 1 : la plus longue chaîne',
        body: [
          'On cherche le chemin continu le plus long à travers les carbones, en tournant à chaque embranchement si cela allonge le chemin. La chaîne peut être « pliée » dans la représentation : le dessin ne décide pas, la topologie décide.',
          'Le nombre de carbones de cette chaîne fixe le nom de base : 1 méth-, 2 éth-, 3 prop-, 4 but-, 5 pent-, 6 hex-, 7 hept-, 8 oct-, 9 non-, 10 déc-, 11 undéc-, 12 dodéc- (alcanes linéaires).',
        ],
        formula: 'méth(1) éth(2) prop(3) but(4) pent(5) hex(6) hept(7) oct(8) non(9) déc(10)',
      },
      {
        title: 'Règle 2 : départage',
        body: [
          'Si plusieurs chaînes ont la même longueur maximale, on choisit celle qui porte le plus grand nombre de substituants. Si l’égalité persiste, on applique les règles de numérotation (plus bas locants) et, en dernier recours, l’ordre alphabétique.',
        ],
        tip: 'Prendre systématiquement la chaîne horizontale du dessin est l’erreur la plus fréquente en nomenclature. Il faut toujours tester les chemins qui « remontent » dans une ramification.',
      },
    ],
    examples: [
      {
        title: 'Chaîne cachée',
        statement: 'Dans CH₃–CH(CH₃)–CH₂–CH₂–CH₃, quelle est la chaîne principale ?',
        steps: [
          'La chaîne horizontale compte 5 carbones.',
          'En partant du méthyle en ramification : CH₃–CH–CH₂–CH₂–CH₃ donne aussi 5 carbones.',
          'Les deux chaînes ont 5 carbones ; on garde celle qui donne les plus petits locants pour le substituant.',
        ],
        result: 'Chaîne principale : pentane, substituant méthyle en position 2 → 2-méthylpentane.',
      },
    ],
    keyPoints: [
      'Chaîne principale = la plus longue, pas la plus horizontale.',
      'En cas d’égalité : le plus de substituants.',
      'Le nom de base vient du nombre de carbones de cette chaîne.',
    ],
    quiz: [
      {
        prompt: 'La chaîne principale d’un alcane ramifié est :',
        choices: ['La chaîne écrite horizontalement', 'La chaîne la plus longue', 'La chaîne portant le plus d’hydrogènes', 'La chaîne la plus courte'],
        answer: 1,
        explanation: 'La règle IUPAC impose la chaîne la plus longue ; le dessin n’a aucune valeur normative.',
      },
    ],
    tags: ['chaîne principale', 'IUPAC'],
  },
  {
    id: 'n10-ramifications-alkyles',
    level: 10,
    domain: 'Chimie organique',
    module: 'Chaînes ramifiées',
    chapter: 'Groupes alkyles',
    order: 2,
    title: 'Nommer les ramifications : groupes alkyles',
    summary: 'Méthyle, éthyle, propyle, butyle, isopropyle, tert-butyle.',
    duration: 20,
    prerequisites: ['n10-chaine-principale'],
    objectives: [
      'Nommer un groupe alkyle à partir de sa structure',
      'Distinguer propyle et isopropyle',
      'Éviter les noms ambigus (isobutyle, sec-butyle)',
    ],
    intro:
      'Un groupe alkyle est un alcane privé d’un hydrogène : il se fixe sur la chaîne principale et se nomme avec le suffixe -yle. Sa structure détermine son nom, et non l’inverse.',
    sections: [
      {
        title: 'Les groupes droits',
        body: [
          '–CH₃ : méthyle. –CH₂–CH₃ : éthyle. –CH₂–CH₂–CH₃ : propyle. –CH₂–CH₂–CH₂–CH₃ : butyle. Ces groupes sont des chaînes linéaires attachées par leur extrémité.',
          'Le nom du groupe vient du nombre de carbones qu’il contient, y compris le carbone de fixation : un groupe à trois carbones est un propyle, quelle que soit sa forme.',
        ],
        formula: 'CH₃– : méthyle ; CH₃CH₂– : éthyle ; CH₃CH₂CH₂– : propyle',
      },
      {
        title: 'Les groupes ramifiés',
        body: [
          '–CH(CH₃)₂ : propan-2-yle, appelé couramment isopropyle (le carbone de fixation porte deux méthyles). –C(CH₃)₃ : tert-butyle (2-méthylpropan-2-yle). –CH(CH₃)–CH₂–CH₃ : butan-2-yle (sec-butyle). –CH₂–CH(CH₃)₂ : 2-méthylpropyle (isobutyle).',
          'Les recommandations IUPAC 2013 privilégient les noms systématiques (propan-2-yle), mais les noms traditionnels restent très utilisés : les deux formes sont acceptables si l’on précise laquelle on emploie.',
        ],
        tip: '« Isopropyle » ne signifie pas « ramifié comme le propane » : c’est un groupe à trois carbones attaché par le carbone central. Deux groupes différents peuvent avoir le même nombre de carbones.',
      },
    ],
    examples: [
      {
        title: 'Nommer un substituant',
        statement: 'Quel est le nom du groupe –CH(CH₃)–CH₂–CH₃ ?',
        steps: [
          'Le carbone de fixation est lié à un CH₃ et à un CH₂–CH₃.',
          'Le plus long chemin depuis le point de fixation compte 3 carbones : butane.',
          'La fixation se fait sur le carbone 2.',
        ],
        result: 'Butan-2-yle (nom courant : sec-butyle).',
      },
    ],
    keyPoints: [
      'Un groupe alkyle se nomme d’après le nombre de carbones.',
      'Isopropyle = propan-2-yle ; tert-butyle = 2-méthylpropan-2-yle.',
      'Les noms systématiques et traditionnels coexistent.',
    ],
    quiz: [
      {
        prompt: 'Le groupe –C(CH₃)₃ est :',
        choices: ['Un propyle', 'Un isopropyle', 'Un tert-butyle', 'Un éthyle'],
        answer: 2,
        explanation: 'Le carbone de fixation porte trois méthyles : tert-butyle (2-méthylpropan-2-yle).',
      },
    ],
    tags: ['alkyles', 'substituants'],
  },
  {
    id: 'n10-numerotation',
    level: 10,
    domain: 'Chimie organique',
    module: 'Chaînes ramifiées',
    chapter: 'Numérotation',
    order: 3,
    title: 'Numéroter la chaîne principale',
    summary: 'Choisir le sens qui donne les plus petits locants.',
    duration: 18,
    prerequisites: ['n10-ramifications-alkyles'],
    objectives: [
      'Numéroter une chaîne dans le bon sens',
      'Comparer deux jeux de locants',
      'Appliquer la règle du premier point de différence',
    ],
    intro:
      'La numérotation attribue une position à chaque substituant. Le bon sens est celui qui conduit au jeu de locants le plus bas, comparé terme à terme dans l’ordre croissant.',
    sections: [
      {
        title: 'Comparaison des jeux de locants',
        body: [
          'On numérote d’un bout à l’autre, puis on compare les suites triées : (2,4) est plus bas que (3,4) ; (2,3,5) est plus bas que (2,4,5) car le premier point de différence (3 < 4) décide. On ne compare jamais les sommes.',
          'Exemple : CH₃–CH(CH₃)–CH₂–CH(CH₃)–CH₃ (2,4-diméthylpentane) : de gauche à droite on obtient 2,4 ; de droite à gauche 2,4 également. Le composé est symétrique, les deux numérotations sont équivalentes.',
        ],
        formula: 'Jeu de locants le plus bas, comparé terme à terme',
      },
      {
        title: 'Groupes fonctionnels prioritaires',
        body: [
          'Quand un groupe fonctionnel donne le suffixe, il impose la numérotation : le carbone porteur du groupe doit avoir le plus petit numéro possible (propan-2-ol, pas propan-1-ol si le OH est en 2).',
        ],
        tip: 'La règle « le plus petit numéro au premier substituant rencontré » donne le même résultat que la comparaison des suites, à condition de comparer les suites complètes et non le premier chiffre isolé.',
      },
    ],
    examples: [
      {
        title: 'Choisir le sens',
        statement: 'Numéroter CH₃–CH₂–CH(CH₃)–CH₂–CH(CH₃)–CH₃.',
        steps: [
          'De gauche à droite : méthyles en 3 et 5 → (3,5).',
          'De droite à gauche : méthyles en 2 et 4 → (2,4).',
          '(2,4) < (3,5) : la numérotation part de la droite.',
        ],
        result: '2,4-diméthylhexane.',
      },
    ],
    keyPoints: [
      'Comparer les suites de locants terme à terme.',
      'Ne jamais comparer les sommes.',
      'Un groupe prioritaire impose la numérotation.',
    ],
    quiz: [
      {
        prompt: 'Entre les jeux (2,4,6) et (2,5,5), lequel est le plus bas ?',
        choices: ['(2,4,6)', '(2,5,5)', 'Égaux', 'Impossible à comparer'],
        answer: 0,
        explanation: 'Premier point de différence : 4 < 5, donc (2,4,6) est plus bas.',
      },
    ],
    tags: ['numérotation', 'locants'],
  },
  {
    id: 'n10-alphabetique',
    level: 10,
    domain: 'Chimie organique',
    module: 'Chaînes ramifiées',
    chapter: 'Ordre alphabétique',
    order: 4,
    title: 'Ordre alphabétique et préfixes multiplicateurs',
    summary: 'di-, tri-, tétra- ne comptent pas dans l’ordre alphabétique.',
    duration: 15,
    prerequisites: ['n10-numerotation'],
    objectives: [
      'Ordonner les substituants alphabétiquement',
      'Placer les préfixes di-, tri-, tétra- correctement',
      'Distinguer préfixe multiplicateur et préfixe structural',
    ],
    intro:
      'Les substituants sont cités par ordre alphabétique de leur nom, sans tenir compte des préfixes multiplicateurs (di, tri, tétra). Les préfixes structuraux (iso, tert, sec, néo) sont, eux, pris en compte.',
    sections: [
      {
        title: 'La règle',
        body: [
          'Éthyle avant méthyle, méthyle avant propyle. « Diméthyl » se classe à M comme « méthyl », « trichloro » à C comme « chloro ». En revanche « isopropyle » se classe à I et « tert-butyle » à B (le préfixe tert- n’est pas considéré, mais le nom est classé à butyle).',
          'L’ordre alphabétique détermine seulement l’ordre d’écriture, jamais la numérotation : les locants sont fixés avant, par la règle du jeu le plus bas.',
        ],
        formula: '3-éthyl-2-méthylhexane (é avant m)',
      },
      {
        title: 'Assemblage',
        body: [
          'On écrit les substituants dans l’ordre alphabétique, chacun précédé de son locant et suivi d’un tiret ; les locants d’un même substituant sont séparés par des virgules. Le nom de base suit, sans espace.',
          'Deux substituants identiques : di-. Trois : tri-. Quatre : tétra-. Cinq : penta-.',
        ],
        tip: 'L’ordre alphabétique s’applique au nom du substituant, pas à son locant. Un composé peut donc commencer par un locant élevé : 4-éthyl-2-méthylheptane.',
      },
    ],
    examples: [
      {
        title: 'Assembler un nom',
        statement: 'Substituants : méthyle en 2, éthyle en 3, chlore en 5, chaîne de 7 carbones.',
        steps: [
          'Ordre alphabétique : chloro, éthyl, méthyl.',
          'Locants : 5-chloro, 3-éthyl, 2-méthyl.',
        ],
        result: '5-chloro-3-éthyl-2-méthylheptane.',
      },
    ],
    keyPoints: [
      'Ordre alphabétique pour l’écriture uniquement.',
      'di-, tri-, tétra- ne comptent pas dans l’alphabet.',
      'iso-, tert-, sec- comptent (sauf tert- qui n’est pas classé).',
    ],
    quiz: [
      {
        prompt: 'Comment classer « diméthyl » ?',
        choices: ['À D', 'À M', 'Après tous les autres', 'Avant « éthyl »'],
        answer: 1,
        explanation: 'Le préfixe multiplicateur di- ne compte pas : diméthyl se classe à M.',
      },
    ],
    tags: ['alphabétique', 'IUPAC'],
  },
  {
    id: 'n10-construire-nom',
    level: 10,
    domain: 'Chimie organique',
    module: 'Chaînes ramifiées',
    chapter: 'Méthode complète',
    order: 1,
    title: 'Construire un nom IUPAC en six étapes',
    summary: 'La procédure déterministe, applicable à tous les alcanes ramifiés.',
    duration: 22,
    prerequisites: ['n10-alphabetique'],
    objectives: [
      'Appliquer la procédure complète sans omission',
      'Justifier chaque décision',
      'Vérifier un nom produit',
    ],
    intro:
      'Nommer un alcane ramifié suit une procédure fixe. La suivre dans l’ordre évite les erreurs et rend le résultat vérifiable.',
    sections: [
      {
        title: 'Les six étapes',
        body: [
          '1) Identifier toutes les chaînes candidates. 2) Retenir la plus longue (départage : plus de substituants). 3) Repérer les substituants. 4) Numéroter dans le sens donnant le jeu de locants le plus bas. 5) Nommer chaque substituant. 6) Assembler : substituants par ordre alphabétique, puis nom de base.',
          'Exemple complet : CH₃–CH₂–CH(CH₃)–CH(CH₂CH₃)–CH₂–CH₃. La chaîne la plus longue compte 6 carbones (hexane). Substituants : méthyle en 3, éthyle en 4. Locants (3,4) dans les deux sens. Ordre alphabétique : éthyl avant méthyl.',
        ],
        formula: '4-éthyl-3-méthylhexane',
      },
      {
        title: 'Vérification',
        body: [
          'Un nom correct doit permettre de reconstruire la molécule sans ambiguïté. Trois contrôles : le nombre total de carbones (chaîne + substituants), le respect de la valence 4, et la présence effective d’un substituant sur chaque locant cité.',
        ],
        tip: 'Le module « Laboratoire organique » de l’application applique exactement cet algorithme : il explore tous les chemins, retient le meilleur selon les critères IUPAC, puis assemble le nom. Le résultat est donc reproductible.',
      },
    ],
    examples: [
      {
        title: 'Application complète',
        statement: 'Nommer CH₃–CH(CH₃)–CH₂–CH(CH₃)–CH₂–CH₃.',
        steps: [
          'Chaîne la plus longue : 6 carbones (hexane).',
          'Substituants : deux méthyles, en 2 et 4 (de gauche à droite) ou 3 et 5 (de droite à gauche).',
          '(2,4) < (3,5) : numérotation de gauche à droite.',
        ],
        result: '2,4-diméthylhexane : 8 carbones au total, cohérent.',
      },
    ],
    keyPoints: [
      'Chaîne la plus longue → substituants → numérotation → nom → assemblage.',
      'Vérifier le nombre total de carbones.',
      'Le nom doit permettre de redessiner la molécule.',
    ],
    quiz: [
      {
        prompt: 'Dans 3-éthyl-2-méthylhexane, combien de carbones au total ?',
        choices: ['6', '8', '9', '11'],
        answer: 2,
        explanation: 'Chaîne de 6 + éthyle (2) + méthyle (1) = 9 carbones : C₉H₂₀.',
      },
    ],
    tags: ['méthode', 'IUPAC'],
  },
  {
    id: 'n10-exemples-progressifs',
    level: 10,
    domain: 'Chimie organique',
    module: 'Chaînes ramifiées',
    chapter: 'Exemples résolus',
    order: 1,
    title: 'Cinq exemples, du plus simple au plus complexe',
    summary: 'Butane, 2-méthylbutane, néopentane, diméthylpentane, éthylméthylhexane.',
    duration: 24,
    prerequisites: ['n10-construire-nom'],
    objectives: [
      'Appliquer la méthode à des cas de difficulté croissante',
      'Reconnaître les pièges de chaque exemple',
      'Relier structure, nom et formule moléculaire',
    ],
    intro:
      'La nomenclature s’apprend par l’exemple. Voici cinq cas, du butane au 3-éthyl-2-méthylhexane, avec le raisonnement complet.',
    sections: [
      {
        title: 'Exemple 1 : butane',
        body: [
          'CH₃–CH₂–CH₂–CH₃ : chaîne de 4 carbones, aucun substituant. Nom : butane, formule C₄H₁₀. C’est le premier alcane qui admet un isomère de chaîne (2-méthylpropane).',
        ],
        formula: 'C₄H₁₀ — butane et 2-méthylpropane',
      },
      {
        title: 'Exemple 2 : 2-méthylbutane',
        body: [
          'CH₃–CH(CH₃)–CH₂–CH₃ : la chaîne la plus longue compte 4 carbones (butane), un méthyle est fixé en position 2. Nom : 2-méthylbutane (nom courant isopentane), formule C₅H₁₂. Attention : la chaîne horizontale du dessin peut être plus courte que la chaîne réelle.',
        ],
        formula: '2-méthylbutane : C₅H₁₂',
      },
      {
        title: 'Exemple 3 : 2,2-diméthylpropane',
        body: [
          'C(CH₃)₄ : chaîne principale de 3 carbones (propane), deux méthyles sur le carbone 2. Nom : 2,2-diméthylpropane (néopentane), formule C₅H₁₂. Isomère du 2-méthylbutane : même formule brute, chaîne différente.',
        ],
        formula: '2,2-diméthylpropane : C₅H₁₂',
      },
      {
        title: 'Exemple 4 : 2,3-diméthylpentane',
        body: [
          'CH₃–CH(CH₃)–CH(CH₃)–CH₂–CH₃ : chaîne de 5 carbones, deux méthyles en 2 et 3 (de gauche à droite) ou 3 et 4 (de droite à gauche). (2,3) est plus bas. Nom : 2,3-diméthylpentane, C₇H₁₆.',
        ],
        formula: '2,3-diméthylpentane : C₇H₁₆',
      },
      {
        title: 'Exemple 5 : 3-éthyl-2-méthylhexane',
        body: [
          'Chaîne de 6 carbones, un éthyle en 3 et un méthyle en 2. Ordre alphabétique : éthyl avant méthyl. Nom : 3-éthyl-2-méthylhexane, C₉H₂₀. Vérification : 6 + 2 + 1 = 9 carbones.',
        ],
        formula: '3-éthyl-2-méthylhexane : C₉H₂₀',
        tip: 'Dans cet exemple, il existe une chaîne de 6 carbones passant par l’éthyle. La règle du plus grand nombre de substituants tranche en faveur de la chaîne qui porte deux substituants (éthyle + méthyle) plutôt qu’une seule ramification.',
      },
    ],
    examples: [
      {
        title: 'Comparer deux isomères',
        statement: '2-méthylbutane et 2,2-diméthylpropane ont-ils la même formule ?',
        steps: [
          '2-méthylbutane : 5 C, 12 H.',
          '2,2-diméthylpropane : 5 C, 12 H.',
          'Les deux sont des isomères de chaîne de C₅H₁₂.',
        ],
        result: 'Oui : même formule brute, squelettes différents, propriétés physiques différentes (le néopentane bout à 9,5 °C, l’isopentane à 27,8 °C).',
      },
    ],
    keyPoints: [
      'Deux isomères peuvent partager la formule brute.',
      'La chaîne principale n’est pas toujours celle du dessin.',
      'L’ordre alphabétique s’applique après la numérotation.',
    ],
    quiz: [
      {
        prompt: 'Le nom du composé C(CH₃)₄ est :',
        choices: ['2-méthylbutane', '2,2-diméthylpropane', 'butane', '2,3-diméthylpropane'],
        answer: 1,
        explanation: 'Chaîne de 3 carbones et deux méthyles sur le carbone central : 2,2-diméthylpropane.',
      },
    ],
    tags: ['exemples', 'isomères'],
  },
  {
    id: 'n10-pieges',
    level: 10,
    domain: 'Chimie organique',
    module: 'Chaînes ramifiées',
    chapter: 'Erreurs fréquentes',
    order: 1,
    title: 'Les pièges de la nomenclature des alcanes',
    summary: 'Cinq erreurs classiques et comment les corriger.',
    duration: 16,
    prerequisites: ['n10-exemples-progressifs'],
    objectives: [
      'Repérer une chaîne principale mal choisie',
      'Détecter une numérotation incorrecte',
      'Éviter les confusions de groupes alkyles',
    ],
    intro:
      'La plupart des erreurs de nomenclature ne viennent pas de la règle mais de la précipitation. Voici les cinq pièges les plus fréquents.',
    sections: [
      {
        title: 'Cinq erreurs typiques',
        body: [
          '1) Choisir la chaîne horizontale au lieu de la plus longue. 2) Additionner les locants au lieu de les comparer terme à terme. 3) Ordonner les substituants par locant et non par alphabet. 4) Compter di-/tri- dans l’ordre alphabétique. 5) Confondre propyle et isopropyle, ou écrire 1-méthylpropane au lieu de butane.',
          'Le dernier cas mérite l’attention : « 1-méthylpropane » décrit en réalité le butane, dont la chaîne principale compte 4 carbones. Un substituant en position 1 n’est jamais correct sur une chaîne linéaire, car il rallonge la chaîne.',
        ],
        formula: '1-méthylpropane → butane (chaîne de 4 carbones)',
      },
      {
        title: 'Vérifications rapides',
        body: [
          'Compter les carbones du nom et les comparer à la structure. Vérifier qu’aucun locant ne désigne une position qui rallongerait la chaîne. Vérifier que le locant le plus petit possible est attribué au groupe prioritaire.',
        ],
        tip: 'Un nom IUPAC n’est pas une description approximative : il doit être unique. Deux noms corrects pour la même molécule signalent une règle mal appliquée.',
      },
    ],
    examples: [
      {
        title: 'Corriger un nom',
        statement: 'Pourquoi « 2-éthylpropane » est-il incorrect ?',
        steps: [
          'Une chaîne de 3 carbones avec un éthyle en 2 donne en réalité 5 carbones.',
          'La chaîne la plus longue est pentane.',
        ],
        result: 'Le composé est le 2-méthylbutane : le nom « 2-éthylpropane » contredit la règle de la chaîne la plus longue.',
      },
    ],
    keyPoints: [
      'Un substituant en position 1 rallonge la chaîne.',
      'Comparer les suites, pas les sommes.',
      'Un nom IUPAC est unique.',
    ],
    quiz: [
      {
        prompt: 'Pourquoi « 1-méthylpropane » est-il faux ?',
        choices: ['Il manque un locant', 'La chaîne principale a 4 carbones : butane', 'Il faut écrire méthylpropane', 'Le méthyle est interdit en 1'],
        answer: 1,
        explanation: 'La chaîne la plus longue compte 4 carbones : la molécule est le butane, sans substituant.',
      },
    ],
    tags: ['erreurs', 'vérification'],
  },
];

export const LEVEL_11: Lesson[] = [
  {
    id: 'n11-alcanes',
    level: 11,
    domain: 'Chimie organique',
    module: 'Nomenclature par famille',
    chapter: 'Alcanes',
    order: 1,
    title: 'Nomenclature des alcanes',
    summary: 'Suffixe -ane, alcanes ramifiés et cycloalcanes.',
    duration: 18,
    prerequisites: ['n10-construire-nom'],
    objectives: [
      'Nommer un alcane linéaire et ramifié',
      'Nommer un cycloalcane',
      'Distinguer les isomères de chaîne',
    ],
    intro:
      'Les alcanes sont les composés saturés, de formule CₙH₂ₙ₊₂ (acycliques). Leur nomenclature est la base de toute la nomenclature organique.',
    sections: [
      {
        title: 'Alcanes acycliques',
        body: [
          'Suffixe -ane sur la racine du nombre de carbones. Ramifications décrites comme groupes alkyles. Un alcane cyclique reçoit le préfixe cyclo- et la formule CₙH₂ₙ : cyclohexane, méthylcyclohexane (le carbone porteur du substituant est numéroté 1).',
          'Pour un cycloalcane ramifié, le cycle est la chaîne principale si le nombre de carbones du cycle est supérieur ou égal à celui de la chaîne latérale ; sinon, la chaîne linéaire devient principale et le cycle devient substituant (cyclohexyl-).',
        ],
        formula: 'Alcane : -ane ; cycloalcane : cyclo- + -ane',
      },
      {
        title: 'Isomères de chaîne',
        body: [
          'Le nombre d’isomères croît très vite : 1 (CH₄), 1 (C₂H₆), 1 (C₃H₈), 2 (C₄H₁₀), 3 (C₅H₁₂), 5 (C₆H₁₄), 9 (C₇H₁₆), 18 (C₈H₁₈), 35 (C₉H₂₀), 75 (C₁₀H₂₂).',
        ],
        tip: 'Le nombre d’isomères de constitution est une donnée combinatoire : il ne faut pas le confondre avec le nombre de conformations, qui est infini par rotation autour des liaisons simples.',
      },
    ],
    examples: [
      {
        title: 'Nommer un cycloalcane',
        statement: 'Nommer un cycle à 6 carbones portant un groupe CH₂CH₃.',
        steps: [
          'Le cycle compte 6 carbones, l’éthyle 2 : le cycle est la chaîne principale.',
          'Le carbone porteur du substituant est numéroté 1.',
        ],
        result: 'Éthylcyclohexane, C₈H₁₆.',
      },
    ],
    keyPoints: [
      'Suffixe -ane pour les saturés.',
      'cyclo- pour les cycles.',
      'Le carbone substitué du cycle est C1.',
    ],
    quiz: [
      {
        prompt: 'La formule d’un cycloalcane non substitué est :',
        choices: ['CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙHₙ'],
        answer: 1,
        explanation: 'Un cycle crée une insaturation : CₙH₂ₙ, comme le cyclohexane C₆H₁₂.',
      },
    ],
    tags: ['alcanes', 'cycloalcanes'],
  },
  {
    id: 'n11-alcenes-alcynes',
    level: 11,
    domain: 'Chimie organique',
    module: 'Nomenclature par famille',
    chapter: 'Insaturations',
    order: 2,
    title: 'Alcènes et alcynes',
    summary: 'Suffixes -ène et -yne, locants de l’insaturation, stéréochimie.',
    duration: 18,
    prerequisites: ['n11-alcanes'],
    objectives: [
      'Nommer un alcène ou un alcyne',
      'Attribuer le locant de l’insaturation',
      'Reconnaître une isomérie géométrique',
    ],
    intro:
      'Les alcènes contiennent une double liaison C=C, les alcynes une triple C≡C. La position de l’insaturation doit être précisée par un locant dès que la chaîne compte plus de trois carbones.',
    sections: [
      {
        title: 'Règles',
        body: [
          'La chaîne principale contient obligatoirement la double ou triple liaison, même si une autre chaîne est plus longue. Le suffixe devient -ène ou -yne, avec le locant le plus petit possible pour l’insaturation : but-1-ène, but-2-ène, pent-1-yne.',
          'Deux doubles liaisons : -diène (buta-1,3-diène). Une double et une triple : -én-yne (pent-1-én-4-yne), avec les locants les plus bas pour l’ensemble des insaturations.',
        ],
        formula: 'but-2-ène : CH₃–CH=CH–CH₃',
      },
      {
        title: 'Stéréochimie',
        body: [
          'Une double liaison ne permet pas la rotation : les isomères cis (Z) et trans (E) sont distincts. Dans le but-2-ène, les deux méthyles sont du même côté (Z) ou de part et d’autre (E). La nomenclature E/Z est fondée sur les priorités CIP des substituants de chaque carbone de la double liaison.',
        ],
        tip: 'Les mots cis/trans ne s’appliquent sans ambiguïté qu’aux doubles liaisons portant deux substituants identiques de chaque côté. Dans les autres cas, la notation E/Z est obligatoire.',
      },
    ],
    examples: [
      {
        title: 'Nommer un alcène ramifié',
        statement: 'Nommer CH₃–CH=C(CH₃)–CH₂–CH₃.',
        steps: [
          'La chaîne contenant la double liaison compte 5 carbones (pent).',
          'La double liaison est en position 2 en partant de la gauche.',
          'Un méthyle est fixé sur le carbone 3.',
        ],
        result: '3-méthylpent-2-ène.',
      },
    ],
    keyPoints: [
      'La chaîne principale contient l’insaturation.',
      'Locant le plus bas pour la double/triple liaison.',
      'E/Z pour la stéréochimie des doubles liaisons.',
    ],
    quiz: [
      {
        prompt: 'Le nom de CH₃–CH=CH–CH₃ est :',
        choices: ['but-1-ène', 'but-2-ène', 'butane', 'but-2-yne'],
        answer: 1,
        explanation: 'Quatre carbones et une double liaison en position 2 : but-2-ène.',
      },
    ],
    tags: ['alcènes', 'alcynes'],
  },
  {
    id: 'n11-aromatiques',
    level: 11,
    domain: 'Chimie organique',
    module: 'Nomenclature par famille',
    chapter: 'Aromatiques',
    order: 3,
    title: 'Composés aromatiques',
    summary: 'Benzène, dérivés monosubstitués et disubstitués.',
    duration: 17,
    prerequisites: ['n11-alcenes-alcynes'],
    objectives: [
      'Nommer un dérivé du benzène',
      'Utiliser les préfixes ortho, méta, para',
      'Reconnaître un nom trivial conservé',
    ],
    intro:
      'Le benzène C₆H₆ est le noyau aromatique de référence. Ses dérivés se nomment soit comme dérivés du benzène, soit avec un nom trivial conservé (toluène, phénol, aniline).',
    sections: [
      {
        title: 'Dérivés du benzène',
        body: [
          'Monosubstitué : le nom du substituant précède « benzène » (chlorobenzène, méthylbenzène appelé toluène, hydroxybenzène appelé phénol). Disubstitué : locants 1,2 (ortho), 1,3 (méta), 1,4 (para).',
          'Pour trois substituants ou plus, on utilise uniquement des locants numériques, en choisissant la numérotation donnant le jeu le plus bas et en citant les substituants par ordre alphabétique.',
        ],
        formula: 'ortho (1,2) ; méta (1,3) ; para (1,4)',
      },
      {
        title: 'Aromaticité',
        body: [
          'Un composé est aromatique s’il est cyclique, plan, entièrement conjugué et contient 4n+2 électrons π (règle de Hückel). Le benzène (6 électrons π) est le cas d’école ; le cyclooctatétraène (8 électrons π) ne l’est pas.',
        ],
        tip: '« Aromatique » est un terme électronique, pas olfactif. Beaucoup de composés aromatiques n’ont aucune odeur, et beaucoup de composés odorants ne sont pas aromatiques.',
      },
    ],
    examples: [
      {
        title: 'Nommer un disubstitué',
        statement: 'Nommer le benzène portant un chlore en 1 et un méthyle en 4.',
        steps: [
          'Positions 1 et 4 : para.',
          'Ordre alphabétique : chloro avant méthyl.',
        ],
        result: '1-chloro-4-méthylbenzène (para-chlorotoluène).',
      },
    ],
    keyPoints: [
      'ortho 1,2 ; méta 1,3 ; para 1,4.',
      'Noms triviaux conservés : toluène, phénol, aniline.',
      'Aromaticité : 4n+2 électrons π.',
    ],
    quiz: [
      {
        prompt: 'La relation entre les positions 1 et 3 du benzène est :',
        choices: ['ortho', 'méta', 'para', 'iso'],
        answer: 1,
        explanation: 'Les positions 1 et 3 sont en relation méta.',
      },
    ],
    tags: ['aromatique', 'benzène'],
  },
  {
    id: 'n11-halogenes-alcools-ethers',
    level: 11,
    domain: 'Chimie organique',
    module: 'Nomenclature par famille',
    chapter: 'Halogénoalcanes, alcools, éthers',
    order: 1,
    title: 'Halogénoalcanes, alcools et éthers',
    summary: 'Préfixes halogéno, suffixe -ol, préfixe alkoxy.',
    duration: 17,
    prerequisites: ['n11-alcanes'],
    objectives: [
      'Nommer un halogénoalcane',
      'Nommer un alcool primaire, secondaire, tertiaire',
      'Nommer un éther',
    ],
    intro:
      'Ces trois familles se distinguent par leur groupe fonctionnel : un halogène (préfixe), un hydroxyle (suffixe -ol), un oxygène entre deux carbones (préfixe alkoxy).',
    sections: [
      {
        title: 'Halogénoalcanes et alcools',
        body: [
          'Halogénoalcanes : préfixe fluoro-, chloro-, bromo-, iodo-, avec locant (2-bromopropane). Les halogènes ne sont jamais prioritaires : ils restent des préfixes.',
          'Alcools : suffixe -ol avec locant (propan-2-ol). Deux alcools : -diol (éthane-1,2-diol). Un alcool est primaire, secondaire ou tertiaire selon le carbone qui porte le OH.',
        ],
        formula: 'propan-2-ol : CH₃–CH(OH)–CH₃',
      },
      {
        title: 'Éthers',
        body: [
          'Un éther R–O–R’ se nomme avec le groupe le plus petit en préfixe alkoxy et le plus grand comme chaîne principale : CH₃–O–CH₂–CH₃ est le méthoxyéthane (nom courant : éther éthylméthylique).',
        ],
        tip: 'Le groupe –OH lié à un carbone aromatique est un phénol, pas un alcool : il ne s’oxyde pas de la même façon et son acidité est bien plus grande (pKa ≈ 10).',
      },
    ],
    examples: [
      {
        title: 'Nommer un alcool ramifié',
        statement: 'Nommer CH₃–CH(CH₃)–CH₂–OH.',
        steps: [
          'Chaîne la plus longue contenant le OH : 3 carbones (propan-1-ol).',
          'OH en 1, méthyle en 2.',
        ],
        result: '2-méthylpropan-1-ol (alcool isobutylique).',
      },
    ],
    keyPoints: [
      'Halogènes : préfixes seulement.',
      'Alcools : suffixe -ol, locant obligatoire.',
      'Éthers : préfixe alkoxy.',
    ],
    quiz: [
      {
        prompt: 'Le nom de CH₃–CH₂–OH est :',
        choices: ['méthanol', 'éthanol', 'propan-1-ol', 'éthanal'],
        answer: 1,
        explanation: 'Deux carbones et un OH : éthanol.',
      },
    ],
    tags: ['alcools', 'éthers'],
  },
  {
    id: 'n11-carbonyles',
    level: 11,
    domain: 'Chimie organique',
    module: 'Nomenclature par famille',
    chapter: 'Carbonyles et acides',
    order: 1,
    title: 'Aldéhydes, cétones, acides et esters',
    summary: 'Suffixes -al, -one, -oïque et -oate.',
    duration: 19,
    prerequisites: ['n11-halogenes-alcools-ethers'],
    objectives: [
      'Distinguer aldéhyde et cétone',
      'Nommer un acide carboxylique et un ester',
      'Comprendre la nomenclature des esters',
    ],
    intro:
      'Le groupe carbonyle C=O est au cœur de cette famille : selon ses voisins, il donne un aldéhyde, une cétone, un acide ou un ester.',
    sections: [
      {
        title: 'Aldéhydes et cétones',
        body: [
          'Aldéhyde : –CHO en fin de chaîne, suffixe -al, carbone toujours numéroté 1 (éthanal, benzaldéhyde). Cétone : C=O entre deux carbones, suffixe -one (propanone, butan-2-one).',
          'Un aldéhyde se distingue d’une cétone par le test de Tollens (miroir d’argent) ou de Fehling, fondés sur l’oxydabilité de l’aldéhyde.',
        ],
        formula: 'éthanal CH₃–CHO ; propanone CH₃–CO–CH₃',
      },
      {
        title: 'Acides et esters',
        body: [
          'Acide carboxylique : suffixe -oïque, carbone du carboxyle numéroté 1 (acide éthanoïque, acide benzoïque). Diacide : -dioïque.',
          'Ester : R–COO–R’ se nomme « anoate de alkyle », la partie acide venant de l’acide et la partie alkyle de l’alcool : CH₃COOCH₂CH₃ est l’éthanoate d’éthyle (acétate d’éthyle).',
        ],
        tip: 'Dans un ester, le sens de lecture est essentiel : éthanoate de méthyle et méthanoate d’éthyle sont deux isomères de formule C₃H₆O₂ mais de structures différentes.',
      },
    ],
    examples: [
      {
        title: 'Nommer un ester',
        statement: 'Nommer CH₃–CH₂–COO–CH₃.',
        steps: [
          'Partie acide : 3 carbones, acide propanoïque.',
          'Partie alcool : méthyle.',
        ],
        result: 'Propanoate de méthyle, C₄H₈O₂.',
      },
    ],
    keyPoints: [
      'Aldéhyde : -al, carbone 1.',
      'Cétone : -one.',
      'Acide : -oïque ; ester : -oate de alkyle.',
    ],
    quiz: [
      {
        prompt: 'CH₃–CO–CH₃ est :',
        choices: ['Un aldéhyde', 'Une cétone', 'Un acide', 'Un ester'],
        answer: 1,
        explanation: 'Le carbonyle est entre deux carbones : c’est la propanone, une cétone.',
      },
    ],
    tags: ['carbonyles', 'esters'],
  },
  {
    id: 'n11-azotes-polyfonctionnels',
    level: 11,
    domain: 'Chimie organique',
    module: 'Nomenclature par famille',
    chapter: 'Amines, amides, polyfonctionnels',
    order: 1,
    title: 'Amines, amides, nitriles et polyfonctionnels',
    summary: 'Suffixes azotés et assemblage d’un nom complet.',
    duration: 19,
    prerequisites: ['n11-carbonyles'],
    objectives: [
      'Nommer amines, amides, nitriles, thiols',
      'Appliquer les priorités dans un composé polyfonctionnel',
      'Écrire un nom complet sans erreur',
    ],
    intro:
      'Les composés azotés complètent le panorama : amines, amides, nitriles. Leur nomenclature suit les mêmes principes de priorité et de numérotation.',
    sections: [
      {
        title: 'Amines, amides, nitriles',
        body: [
          'Amine : suffixe -amine (éthanamine, N-méthyléthanamine). Amide : suffixe -amide (éthanamide, N-méthyléthanamide). Nitrile : suffixe -nitrile, carbone du groupe numéroté 1 (éthanenitrile, propanenitrile). Thiol : suffixe -thiol (méthanethiol).',
          'Pour une amine secondaire ou tertiaire, les substituants portés par l’azote sont précédés de N- : N,N-diméthyléthanamine.',
        ],
        formula: 'CH₃–NH₂ : méthanamine ; CH₃–CONH₂ : éthanamide',
      },
      {
        title: 'Composés polyfonctionnels',
        body: [
          'On choisit le groupe prioritaire (acide > ester > amide > nitrile > aldéhyde > cétone > alcool > amine), on numérote pour lui donner le plus petit locant, puis on cite les autres groupes en préfixes : hydroxy, oxo, amino, chloro.',
          'Exemple : HOOC–CH₂–CH(OH)–CH₃ est l’acide 3-hydroxybutanoïque (acide prioritaire, alcool en préfixe).',
        ],
        tip: 'L’ordre alphabétique s’applique aux préfixes, mais le suffixe reste toujours en fin de nom : acide 3-amino-2-hydroxypropanoïque.',
      },
    ],
    examples: [
      {
        title: 'Nommer un amide N-substitué',
        statement: 'Nommer CH₃–CH₂–CONH–CH₃.',
        steps: [
          'Partie acyle : 3 carbones → propanamide.',
          'Substituant sur N : méthyle → N-méthyl.',
        ],
        result: 'N-méthylpropanamide, C₄H₉NO.',
      },
    ],
    keyPoints: [
      'Amine : -amine ; amide : -amide ; nitrile : -nitrile.',
      'Les substituants sur N sont notés N-',
      'Le groupe prioritaire impose la numérotation.',
    ],
    quiz: [
      {
        prompt: 'Le groupe –C≡N caractérise :',
        choices: ['Une amine', 'Un nitrile', 'Un amide', 'Un thiol'],
        answer: 1,
        explanation: 'Le groupe nitrile est –C≡N ; son carbone est numéroté 1.',
      },
    ],
    tags: ['amines', 'polyfonctionnels'],
  },
];

export const LEVEL_12: Lesson[] = [
  {
    id: 'n12-isomerie-constitution',
    level: 12,
    domain: 'Chimie organique',
    module: 'Isomérie',
    chapter: 'Constitution',
    order: 1,
    title: 'Isomérie de constitution',
    summary: 'Chaîne, position, fonction : trois façons d’être isomère.',
    duration: 16,
    prerequisites: ['n11-alcanes'],
    objectives: [
      'Distinguer isomérie de chaîne, de position et de fonction',
      'Énumérer les isomères d’une formule simple',
      'Relier isomérie et propriétés physiques',
    ],
    intro:
      'Deux isomères de constitution ont la même formule brute mais des enchaînements d’atomes différents. Trois cas se présentent : chaîne, position d’un groupe, ou nature du groupe.',
    sections: [
      {
        title: 'Trois types',
        body: [
          'Isomérie de chaîne : butane et 2-méthylpropane. Isomérie de position : propan-1-ol et propan-2-ol. Isomérie de fonction : éthanol et diméthyléther (C₂H₆O), ou propanal et propanone (C₃H₆O).',
          'Les isomères de constitution ont des propriétés physiques différentes (température d’ébullition, solubilité) et parfois des propriétés chimiques très différentes.',
        ],
        formula: 'C₂H₆O : éthanol (bp 78 °C) / diméthyléther (bp −24 °C)',
      },
      {
        title: 'Dénombrement',
        body: [
          'Pour énumérer, on fait varier la chaîne de façon systématique : chaîne la plus longue possible, puis ramifiée, en évitant les doublons par symétrie. Pour C₅H₁₂ : pentane, 2-méthylbutane, 2,2-diméthylpropane (3 isomères).',
        ],
        tip: 'Deux isomères de constitution ne sont jamais identiques par simple rotation : la rotation d’une molécule ne change pas sa constitution, seulement sa conformation.',
      },
    ],
    examples: [
      {
        title: 'Isomères de C₄H₁₀O',
        statement: 'Citer les isomères de constitution de formule C₄H₁₀O.',
        steps: [
          'Alcools : butan-1-ol, butan-2-ol, 2-méthylpropan-1-ol, 2-méthylpropan-2-ol.',
          'Éthers : méthoxypropane, éthoxyéthane.',
        ],
        result: 'Six isomères de constitution : quatre alcools et deux éthers.',
      },
    ],
    keyPoints: [
      'Même formule brute, enchaînements différents.',
      'Chaîne, position, fonction.',
      'Propriétés physiques et chimiques différentes.',
    ],
    quiz: [
      {
        prompt: 'Éthanol et diméthyléther sont des isomères :',
        choices: ['De chaîne', 'De position', 'De fonction', 'De configuration'],
        answer: 2,
        explanation: 'Même formule C₂H₆O mais groupes fonctionnels différents (alcool/éther) : isomérie de fonction.',
      },
    ],
    tags: ['isomérie', 'constitution'],
  },
  {
    id: 'n12-stereo-ez',
    level: 12,
    domain: 'Chimie organique',
    module: 'Isomérie',
    chapter: 'Stéréochimie',
    order: 1,
    title: 'Isomérie géométrique Z/E',
    summary: 'Attribuer une configuration à une double liaison.',
    duration: 18,
    prerequisites: ['n12-isomerie-constitution'],
    objectives: [
      'Attribuer les priorités CIP sur une double liaison',
      'Déterminer la configuration Z ou E',
      'Distinguer cis/trans et Z/E',
    ],
    intro:
      'La rotation étant bloquée autour d’une double liaison, deux arrangements sont possibles. La notation Z/E est fondée sur les règles de priorité de Cahn, Ingold et Prelog.',
    sections: [
      {
        title: 'Priorités CIP',
        body: [
          'Sur chaque carbone de la double liaison, on classe les deux substituants par numéro atomique décroissant de l’atome directement lié. Si l’atome est identique, on poursuit dans la chaîne. Les deux substituants prioritaires sont comparés : Z (zusammen) s’ils sont du même côté, E (entgegen) s’ils sont opposés.',
          'Exemple : CH₃–CH=CH–CH₂OH. Sur le carbone 2 : CH₃ (C) et H → CH₃ prioritaire. Sur le carbone 3 : CH₂OH (C) et H → CH₂OH prioritaire. Les deux groupes prioritaires sont opposés : (E).',
        ],
        formula: 'Z : prioritaires du même côté ; E : opposés',
      },
      {
        title: 'cis/trans ou Z/E',
        body: [
          'cis/trans suffit quand chaque carbone porte deux substituants identiques (but-2-ène). Sinon, Z/E est nécessaire : le 1-bromo-1-chloropropène ne peut pas être décrit en cis/trans sans ambiguïté.',
        ],
        tip: 'Z/E décrit la géométrie, pas la stabilité : la forme E n’est pas toujours la plus stable, notamment en présence d’effets stériques particuliers.',
      },
    ],
    examples: [
      {
        title: 'Attribuer Z/E',
        statement: 'Le 2-méthylbut-2-ène présente-t-il une isomérie Z/E ?',
        steps: [
          'Carbone 2 : porte deux groupes identiques (deux méthyles).',
          'Aucune distinction possible entre les deux côtés.',
        ],
        result: 'Pas d’isomérie Z/E : le carbone 2 porte deux substituants identiques.',
      },
    ],
    keyPoints: [
      'Priorités CIP par numéro atomique.',
      'Z = même côté, E = côtés opposés.',
      'Deux substituants identiques : pas de stéréoisomérie.',
    ],
    quiz: [
      {
        prompt: 'La notation Z signifie que les substituants prioritaires sont :',
        choices: ['Opposés', 'Du même côté', 'Perpendiculaires', 'Identiques'],
        answer: 1,
        explanation: 'Z (zusammen) = ensemble, du même côté de la double liaison.',
      },
    ],
    tags: ['stéréochimie', 'Z/E'],
  },
  {
    id: 'n12-chiralite-rs',
    level: 12,
    domain: 'Chimie organique',
    module: 'Isomérie',
    chapter: 'Chiralité',
    order: 2,
    title: 'Chiralité et configuration R/S',
    summary: 'Centre stéréogène, énantiomères et pouvoir rotatoire.',
    duration: 20,
    prerequisites: ['n12-stereo-ez'],
    objectives: [
      'Identifier un centre stéréogène',
      'Attribuer une configuration R ou S',
      'Distinguer énantiomères et diastéréoisomères',
    ],
    intro:
      'Une molécule chirale n’est pas superposable à son image dans un miroir. Le cas le plus courant est un carbone portant quatre groupes différents : un centre stéréogène.',
    sections: [
      {
        title: 'Centre stéréogène et R/S',
        body: [
          'On classe les quatre groupes par priorité CIP, on oriente le substituant de plus faible priorité vers l’arrière, puis on lit le sens 1→2→3 : horaire = R (rectus), antihoraire = S (sinister).',
          'Le nombre de stéréoisomères maximaux vaut 2ⁿ pour n centres stéréogènes, mais des symétries internes peuvent réduire ce nombre (composés méso).',
        ],
        formula: '2ⁿ stéréoisomères au maximum pour n centres',
      },
      {
        title: 'Propriétés',
        body: [
          'Deux énantiomères ont des propriétés physiques identiques (sauf le sens de rotation de la lumière polarisée) et des propriétés biologiques souvent très différentes : la (S)-thalidomide est tératogène, la (R) est sédative. Un mélange équimolaire d’énantiomères est racémique : il ne dévie pas la lumière.',
          'Les diastéréoisomères ne sont pas images l’un de l’autre dans un miroir : ils ont des propriétés physiques différentes.',
        ],
        tip: 'Chiralité et activité optique sont liées mais pas identiques : un mélange racémique est chiral au niveau moléculaire mais optiquement inactif.',
      },
    ],
    examples: [
      {
        title: 'Identifier un centre',
        statement: 'Le butan-2-ol est-il chiral ?',
        steps: [
          'Carbone 2 : porte H, OH, CH₃ et CH₂CH₃.',
          'Quatre groupes différents → centre stéréogène.',
        ],
        result: 'Oui : le butan-2-ol existe sous forme (R) et (S), deux énantiomères.',
      },
    ],
    keyPoints: [
      'Quatre groupes différents sur un carbone = centre stéréogène.',
      'R = horaire, S = antihoraire (priorité 4 en arrière).',
      'Énantiomères : images miroir non superposables.',
    ],
    quiz: [
      {
        prompt: 'Un carbone portant H, OH, CH₃ et CH₂CH₃ est :',
        choices: ['Achiral', 'Un centre stéréogène', 'Un carbone quaternaire', 'Un carbone sp²'],
        answer: 1,
        explanation: 'Quatre substituants différents : le carbone est stéréogène.',
      },
    ],
    tags: ['chiralité', 'R/S'],
  },
  {
    id: 'n12-relations-stereo',
    level: 12,
    domain: 'Chimie organique',
    module: 'Isomérie',
    chapter: 'Relations',
    order: 3,
    title: 'Relations entre stéréoisomères',
    summary: 'Énantiomères, diastéréoisomères, composés méso.',
    duration: 16,
    prerequisites: ['n12-chiralite-rs'],
    objectives: [
      'Classer deux stéréoisomères',
      'Reconnaître un composé méso',
      'Relier symétrie et inactivité optique',
    ],
    intro:
      'Tous les stéréoisomères ne sont pas des énantiomères. La relation dépend du nombre de centres inversés et de la symétrie de la molécule.',
    sections: [
      {
        title: 'Trois relations',
        body: [
          'Énantiomères : images miroir, tous les centres inversés, propriétés physiques identiques. Diastéréoisomères : au moins un centre identique et un autre inversé, propriétés différentes. Composé méso : molécule avec centres stéréogènes mais un plan de symétrie interne, donc achirale et optiquement inactive.',
          'Exemple : l’acide tartrique possède deux centres. (R,R) et (S,S) sont énantiomères ; (R,S) est le composé méso, superposable à son image.',
        ],
        formula: 'Acide tartrique : (R,R), (S,S) et méso (R,S)',
      },
      {
        title: 'Séparation',
        body: [
          'Deux énantiomères ne peuvent pas être séparés par distillation ou cristallisation simple : ils ont les mêmes propriétés physiques. On utilise la chromatographie chirale ou la formation de sels diastéréoisomères avec un réactif chiral.',
        ],
        tip: 'Un composé méso n’est pas « un mélange » : c’est une molécule unique, achirale, qui possède des centres stéréogènes.',
      },
    ],
    examples: [
      {
        title: 'Reconnaître un méso',
        statement: 'Le 2,3-dichlorobutane possède-t-il un composé méso ?',
        steps: [
          'Deux centres stéréogènes : 4 stéréoisomères théoriques.',
          'La forme (R,S) possède un plan de symétrie.',
        ],
        result: 'Oui : (R,S) est méso, achiral ; il ne reste que 3 stéréoisomères distincts.',
      },
    ],
    keyPoints: [
      'Énantiomères : tous les centres inversés.',
      'Diastéréoisomères : propriétés différentes.',
      'Méso : plan de symétrie interne.',
    ],
    quiz: [
      {
        prompt: 'Un composé méso est :',
        choices: ['Chiral', 'Achiral malgré des centres stéréogènes', 'Toujours racémique', 'Sans stéréocentre'],
        answer: 1,
        explanation: 'Sa symétrie interne rend la molécule superposable à son image : elle est achirale.',
      },
    ],
    tags: ['stéréochimie', 'méso'],
  },
];

export const LEVEL_13: Lesson[] = [
  {
    id: 'n13-polarite-ruptures',
    level: 13,
    domain: 'Chimie organique',
    module: 'Mécanismes',
    chapter: 'Ruptures de liaisons',
    order: 1,
    title: 'Polarité, ruptures et intermédiaires',
    summary: 'Homolyse, hétérolyse, carbocations et carbanions.',
    duration: 18,
    prerequisites: ['n12-isomerie-constitution'],
    objectives: [
      'Distinguer rupture homolytique et hétérolytique',
      'Identifier un carbocation, un carbanion, un radical',
      'Prévoir la stabilité relative des carbocations',
    ],
    intro:
      'Un mécanisme décrit le trajet des électrons. Avant de l’écrire, il faut savoir comment les liaisons se rompent et quels intermédiaires se forment.',
    sections: [
      {
        title: 'Deux ruptures',
        body: [
          'Rupture homolytique : chaque atome emporte un électron, il se forme deux radicaux (réactions radicalaires, initiation photochimique). Rupture hétérolytique : un atome emporte le doublet, il se forme un cation et un anion (réactions ioniques).',
          'Le sens de la rupture dépend de l’électronégativité et de la polarité de la liaison : une liaison C–Cl se rompt hétérolytiquement en C⁺ et Cl⁻.',
        ],
        formula: 'A–B → A· + B· (homolyse) ; A–B → A⁺ + B⁻ (hétérolyse)',
      },
      {
        title: 'Stabilité des carbocations',
        body: [
          'Un carbocation est d’autant plus stable qu’il est substitué : 3° > 2° > 1° > CH₃⁺, par effet inductif donneur et hyperconjugaison. Un carbocation allylique ou benzylique est stabilisé par résonance.',
          'Un carbanion suit la tendance inverse : 1° > 2° > 3°, car l’effet inductif donneur déstabilise une charge négative.',
        ],
        tip: 'Un carbocation peut se réarranger (glissement d’hydrure ou d’alkyle) pour gagner en stabilité : c’est une cause classique de produit inattendu en SN1.',
      },
    ],
    examples: [
      {
        title: 'Classer des carbocations',
        statement: 'Classer par stabilité : CH₃⁺, CH₃CH₂⁺, (CH₃)₂CH⁺, (CH₃)₃C⁺.',
        steps: [
          'Substitution croissante : 0, 1, 2, 3 groupes donneurs.',
          'L’hyperconjugaison stabilise la charge positive.',
        ],
        result: 'Stabilité croissante : CH₃⁺ < CH₃CH₂⁺ < (CH₃)₂CH⁺ < (CH₃)₃C⁺.',
      },
    ],
    keyPoints: [
      'Homolyse → radicaux ; hétérolyse → ions.',
      'Carbocations : 3° > 2° > 1°.',
      'Carbanions : 1° > 2° > 3°.',
    ],
    quiz: [
      {
        prompt: 'Quel carbocation est le plus stable ?',
        choices: ['CH₃⁺', 'CH₃CH₂⁺', '(CH₃)₂CH⁺', '(CH₃)₃C⁺'],
        answer: 3,
        explanation: 'Le carbocation tertiaire bénéficie de trois groupes donneurs : il est le plus stabilisé.',
      },
    ],
    tags: ['mécanismes', 'carbocation'],
  },
  {
    id: 'n13-nucleophiles-electrophiles',
    level: 13,
    domain: 'Chimie organique',
    module: 'Mécanismes',
    chapter: 'Acteurs',
    order: 2,
    title: 'Nucléophiles et électrophiles',
    summary: 'Donneur de doublet, accepteur de doublet : le vocabulaire des mécanismes.',
    duration: 16,
    prerequisites: ['n13-polarite-ruptures'],
    objectives: [
      'Identifier un nucléophile et un électrophile',
      'Distinguer basicité et nucléophilie',
      'Lire une flèche courbe',
    ],
    intro:
      'Un mécanisme s’écrit avec des flèches courbes partant d’un site riche en électrons (nucléophile) vers un site pauvre (électrophile).',
    sections: [
      {
        title: 'Nucléophiles et électrophiles',
        body: [
          'Un nucléophile possède un doublet disponible : HO⁻, NH₃, H₂O, Cl⁻, CN⁻, un alcène. Un électrophile possède une lacune ou une charge partielle positive : H⁺, un carbocation, le carbone d’un C=O ou d’un C–X.',
          'Basicité et nucléophilie ne coïncident pas : HO⁻ est à la fois base et nucléophile fort ; l’ion tert-butanolate est une base forte mais un nucléophile faible (encombrement stérique).',
        ],
        formula: 'Flèche courbe : du doublet (nucléophile) vers l’électrophile',
      },
      {
        title: 'Lire un mécanisme',
        body: [
          'Une flèche courbe part d’une paire d’électrons (liaison ou doublet non liant) et pointe vers l’atome qui va les recevoir. Deux flèches simultanées décrivent une étape concertée ; des étapes successives décrivent un mécanisme par étapes.',
        ],
        tip: 'Une flèche courbe ne représente pas le déplacement d’un atome mais d’un doublet d’électrons. Une flèche pleine (→) dans une équation n’a pas la même signification.',
      },
    ],
    examples: [
      {
        title: 'Identifier les acteurs',
        statement: 'Dans la réaction de l’ion cyanure sur le bromoéthane, qui est nucléophile ?',
        steps: [
          'CN⁻ possède un doublet sur le carbone : nucléophile.',
          'Le carbone porteur de Br est appauvri (Br électronégatif) : électrophile.',
        ],
        result: 'CN⁻ attaque le carbone : substitution nucléophile donnant le propanenitrile.',
      },
    ],
    keyPoints: [
      'Nucléophile = riche en électrons.',
      'Électrophile = pauvre en électrons.',
      'Basicité ≠ nucléophilie.',
    ],
    quiz: [
      {
        prompt: 'Lequel est un électrophile ?',
        choices: ['HO⁻', 'NH₃', 'BF₃', 'CN⁻'],
        answer: 2,
        explanation: 'BF₃ possède une lacune électronique sur le bore : c’est un électrophile (acide de Lewis).',
      },
    ],
    tags: ['nucléophile', 'électrophile'],
  },
  {
    id: 'n13-sn1-sn2',
    level: 13,
    domain: 'Chimie organique',
    module: 'Mécanismes',
    chapter: 'Substitutions',
    order: 1,
    title: 'Substitutions nucléophiles SN1 et SN2',
    summary: 'Deux mécanismes, deux stéréochimies, deux cinétiques.',
    duration: 22,
    prerequisites: ['n13-nucleophiles-electrophiles'],
    objectives: [
      'Décrire SN1 et SN2 étape par étape',
      'Prévoir le mécanisme selon le substrat',
      'Expliquer l’inversion de configuration en SN2',
    ],
    intro:
      'La substitution nucléophile remplace un groupe partant par un nucléophile. Selon le substrat, le mécanisme est concerté (SN2) ou par étapes avec carbocation (SN1).',
    sections: [
      {
        title: 'SN2 : concertée',
        body: [
          'Le nucléophile attaque par le côté opposé au groupe partant ; la liaison se forme et se rompt simultanément. La cinétique est d’ordre 2 (vitesse = k[substrat][nucléophile]). Le résultat stéréochimique est une inversion de configuration (inversion de Walden).',
          'SN2 est favorisée par un substrat primaire (peu encombré), un nucléophile fort et un solvant polaire aprotique (acétone, DMF).',
        ],
        formula: 'v = k[R–X][Nu⁻] ; inversion de configuration',
      },
      {
        title: 'SN1 : par étapes',
        body: [
          'Le groupe partant se détache d’abord, formant un carbocation ; le nucléophile s’ajoute ensuite. La cinétique est d’ordre 1 (v = k[substrat]). Le carbocation plan est attaqué des deux faces : on obtient une racémisation partielle, souvent avec excès d’inversion.',
          'SN1 est favorisée par un substrat tertiaire (carbocation stable), un nucléophile faible et un solvant polaire protique (eau, éthanol), qui solvate le groupe partant.',
        ],
        formula: 'v = k[R–X] ; racémisation partielle',
        tip: 'Un chauffage, un nucléophile volumineux et un solvant protique orientent vers SN1 et E1 ; un nucléophile fort peu encombrant et un solvant aprotique orientent vers SN2.',
      },
    ],
    examples: [
      {
        title: 'Choisir un mécanisme',
        statement: 'Quel mécanisme domine pour le bromure de tert-butyle dans l’eau ?',
        steps: [
          'Substrat tertiaire : carbocation tertiaire stable.',
          'Nucléophile faible (H₂O) et solvant protique.',
        ],
        result: 'SN1 (avec E1 en compétition) : formation du carbocation tertiaire puis substitution.',
      },
    ],
    keyPoints: [
      'SN2 : ordre 2, concertée, inversion.',
      'SN1 : ordre 1, carbocation, racémisation.',
      'Substrat 1° → SN2 ; 3° → SN1.',
    ],
    quiz: [
      {
        prompt: 'La SN2 est favorisée par :',
        choices: ['Un substrat tertiaire', 'Un substrat primaire et un nucléophile fort', 'Un solvant protique', 'Un nucléophile faible'],
        answer: 1,
        explanation: 'Peu d’encombrement et un nucléophile fort favorisent l’attaque concertée en SN2.',
      },
    ],
    tags: ['SN1', 'SN2'],
  },
  {
    id: 'n13-eliminations',
    level: 13,
    domain: 'Chimie organique',
    module: 'Mécanismes',
    chapter: 'Éliminations et additions',
    order: 1,
    title: 'Éliminations E1, E2 et additions',
    summary: 'Former une double liaison, ou l’ouvrir.',
    duration: 20,
    prerequisites: ['n13-sn1-sn2'],
    objectives: [
      'Décrire E1 et E2',
      'Prévoir le produit majoritaire (Zaitsev)',
      'Décrire une addition électrophile sur un alcène',
    ],
    intro:
      'L’élimination retire H et X pour former une double liaison ; elle est en compétition avec la substitution. L’addition réalise l’opération inverse sur un alcène.',
    sections: [
      {
        title: 'E1 et E2',
        body: [
          'E1 : départ du groupe partant, formation d’un carbocation, puis perte d’un proton. Ordre 1, favorisée par un substrat tertiaire et un solvant protique. E2 : concertée, base forte, ordre 2, stéréospécifique (les H et X doivent être anti-périplanaires).',
          'Règle de Zaitsev : l’alcène le plus substitué est majoritaire, car il est plus stable. Une base volumineuse (tert-butanolate) peut donner l’alcène le moins substitué (produit de Hofmann).',
        ],
        formula: 'v(E2) = k[substrat][base] ; Zaitsev : alcène le plus substitué',
      },
      {
        title: 'Additions',
        body: [
          'Addition électrophile sur un alcène : le H⁺ s’ajoute d’abord, formant le carbocation le plus stable (règle de Markovnikov), puis le nucléophile s’ajoute. HBr sur le propène donne majoritairement le 2-bromopropane.',
          'En présence de peroxydes, l’addition de HBr devient radicalaire et anti-Markovnikov (effet peroxyde).',
        ],
        tip: 'Markovnikov s’explique par la stabilité du carbocation intermédiaire, pas par une règle mnémonique. La version radicalaire s’explique par la stabilité du radical formé.',
      },
    ],
    examples: [
      {
        title: 'Produit majoritaire',
        statement: 'Déshydratation du butan-2-ol : quel alcène domine ?',
        steps: [
          'Carbocation secondaire, perte de H⁺ sur les deux côtés possibles.',
          'but-2-ène (disubstitué) est plus stable que but-1-ène (monosubstitué).',
        ],
        result: 'Le but-2-ène est majoritaire (Zaitsev), avec une isomérie Z/E.',
      },
    ],
    keyPoints: [
      'E2 : base forte, ordre 2, anti-périplanaire.',
      'Zaitsev : alcène le plus substitué.',
      'Addition : Markovnikov via le carbocation le plus stable.',
    ],
    quiz: [
      {
        prompt: 'Selon Zaitsev, l’élimination donne majoritairement :',
        choices: ['L’alcène le moins substitué', 'L’alcène le plus substitué', 'Un alcane', 'Un alcool'],
        answer: 1,
        explanation: 'L’alcène le plus substitué est le plus stable : il est majoritaire.',
      },
    ],
    tags: ['E1', 'E2', 'Markovnikov'],
  },
  {
    id: 'n13-redox-polymerisation',
    level: 13,
    domain: 'Chimie organique',
    module: 'Mécanismes',
    chapter: 'Oxydoréduction et polymères',
    order: 1,
    title: 'Oxydoréduction organique et polymérisation',
    summary: 'Alcool → aldéhyde → acide ; addition et condensation.',
    duration: 18,
    prerequisites: ['n13-eliminations'],
    objectives: [
      'Relier les degrés d’oxydation d’un carbone',
      'Prévoir le produit d’une oxydation ménagée',
      'Distinguer polymérisation en chaîne et par étapes',
    ],
    intro:
      'En chimie organique, oxyder revient à augmenter le nombre de liaisons carbone–oxygène (ou diminuer les liaisons C–H). La polymérisation assemble des motifs monomères.',
    sections: [
      {
        title: 'Oxydations',
        body: [
          'Un alcool primaire s’oxyde en aldéhyde, puis en acide carboxylique ; un alcool secondaire en cétone ; un alcool tertiaire ne s’oxyde pas dans les conditions usuelles. Le réactif décide de l’arrêt : le dichromate en milieu acide va jusqu’à l’acide, le PCC s’arrête à l’aldéhyde.',
          'Le nombre d’oxydation d’un carbone organique se calcule en attribuant les électrons des liaisons à l’atome le plus électronégatif : CH₄ (−4), CH₃OH (−2), HCHO (0), HCOOH (+2), CO₂ (+4).',
        ],
        formula: 'CH₄ (−4) → CH₃OH (−2) → HCHO (0) → HCOOH (+2) → CO₂ (+4)',
      },
      {
        title: 'Polymérisation',
        body: [
          'Polyaddition (en chaîne) : ouverture de doubles liaisons, sans élimination (polyéthylène, polystyrène, PVC). Polycondensation (par étapes) : élimination d’une petite molécule à chaque liaison (PET, nylon). Le degré de polymérisation est le nombre de motifs.',
        ],
        tip: 'Le polyéthylène basse densité est ramifié (chaînes peu ordonnées, souple) ; le haute densité est linéaire (plus cristallin, plus rigide). La structure du polymère, pas seulement sa formule, détermine ses propriétés.',
      },
    ],
    examples: [
      {
        title: 'Oxydation ménagée',
        statement: 'Quel produit donne l’oxydation ménagée du propan-2-ol ?',
        steps: [
          'Alcool secondaire.',
          'L’oxydation porte sur le carbone porteur du OH, qui devient carbonyle.',
        ],
        result: 'Propanone (acétone), une cétone : l’oxydation ne peut pas aller plus loin sans rupture de chaîne.',
      },
    ],
    keyPoints: [
      'Primaire → aldéhyde → acide ; secondaire → cétone ; tertiaire → pas d’oxydation.',
      'Le nombre d’oxydation augmente avec les liaisons C–O.',
      'Polyaddition ou polycondensation.',
    ],
    quiz: [
      {
        prompt: 'L’oxydation ménagée d’un alcool secondaire donne :',
        choices: ['Un aldéhyde', 'Une cétone', 'Un acide carboxylique', 'Un alcène'],
        answer: 1,
        explanation: 'Le carbone porteur du OH devient un carbonyle entre deux carbones : une cétone.',
      },
    ],
    tags: ['oxydation', 'polymères'],
  },
];
