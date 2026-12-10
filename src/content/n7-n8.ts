import type { Lesson } from '../lib/curriculum';

/**
 * Niveaux 7 et 8 : chimie des solutions, acides/bases et équilibres.
 * Références : OpenStax Chemistry 2e (ch. 3, 4, 14, 15), IUPAC Gold Book,
 * Skoog, West, Holler & Crouch, Fundamentals of Analytical Chemistry.
 */

export const LEVEL_7: Lesson[] = [
  {
    id: 'n7-concentration',
    level: 7,
    domain: 'Chimie générale',
    module: 'Solutions',
    chapter: 'Expressions de la concentration',
    order: 1,
    title: 'Molarité, molalité et fractions',
    summary: 'Quatre façons de dire « combien » et leurs usages respectifs.',
    duration: 16,
    prerequisites: ['n6-conversions'],
    objectives: [
      'Calculer une concentration molaire et massique',
      'Distinguer molarité et molalité',
      'Choisir l’expression adaptée à un usage',
    ],
    intro:
      'Une concentration décrit la composition d’une solution. Le choix de l’expression dépend de l’usage : la molarité pour les calculs de réaction en solution, la molalité pour les propriétés colligatives, la fraction molaire pour les mélanges.',
    sections: [
      {
        title: 'Les quatre expressions',
        body: [
          'Molarité C = n(soluté)/V(solution), en mol·L⁻¹ : elle dépend de la température, car le volume varie. Molalité m = n(soluté)/m(solvant en kg), indépendante de la température. Fraction molaire x(i) = n(i)/n(total), sans unité. Pourcentage massique = m(soluté)/m(solution) × 100.',
          'La concentration massique (g·L⁻¹) se convertit en molarité par C = c_massique/M.',
        ],
        formula: 'C = n/V ; m = n/m(solvant) ; x(i) = n(i)/Σn',
        variables: ['C : mol·L⁻¹', 'm : mol·kg⁻¹', 'x : sans unité'],
      },
      {
        title: 'Préparation d’une solution',
        body: [
          'On pèse le solide, on le dissout dans un peu d’eau, puis on complète au volume dans une fiole jaugée. On ne complète jamais le volume avant dissolution complète, et on ajuste le ménisque à la température de calibrage.',
        ],
        tip: 'Verser 1 mol de NaCl dans 1 L d’eau ne donne pas exactement 1 L de solution à 1 mol·L⁻¹ : le volume final n’est pas additif. Il faut compléter au trait de jauge.',
      },
    ],
    examples: [
      {
        title: 'Préparer 250 mL à 0,100 mol·L⁻¹',
        statement: 'Quelle masse de CuSO₄·5H₂O (M = 249,7 g·mol⁻¹) faut-il peser ?',
        steps: [
          'n = C × V = 0,100 × 0,250 = 0,0250 mol.',
          'm = n × M = 0,0250 × 249,7 = 6,24 g.',
        ],
        result: 'Peser 6,24 g, dissoudre et compléter à 250,0 mL.',
      },
    ],
    keyPoints: [
      'Molarité : par litre de solution, pas de solvant.',
      'Molalité : par kilogramme de solvant, indépendante de T.',
      'x et % massique sont sans dimension.',
    ],
    quiz: [
      {
        prompt: 'Quelle grandeur ne dépend pas de la température ?',
        choices: ['Molarité', 'Concentration massique', 'Molalité', 'Volume molaire'],
        answer: 2,
        explanation: 'La molalité utilise une masse de solvant, insensible à la dilatation thermique.',
      },
    ],
    tags: ['concentration', 'solutions'],
  },
  {
    id: 'n7-dilution',
    level: 7,
    domain: 'Chimie générale',
    module: 'Solutions',
    chapter: 'Dilution',
    order: 2,
    title: 'Dilution et facteur de dilution',
    summary: 'C₁V₁ = C₂V₂ : la relation à ne jamais inverser.',
    duration: 13,
    prerequisites: ['n7-concentration'],
    objectives: [
      'Utiliser la conservation de la matière lors d’une dilution',
      'Calculer un facteur de dilution',
      'Décrire le protocole expérimental',
    ],
    intro:
      'Diluer consiste à ajouter du solvant : la quantité de soluté est conservée, seule la concentration diminue.',
    sections: [
      {
        title: 'La relation',
        body: [
          'n(soluté) est constant : C₁V₁ = C₂V₂. Le facteur de dilution est F = C₁/C₂ = V₂/V₁. Diluer 10 fois signifie F = 10 : on prélève par exemple 10,0 mL et on complète à 100,0 mL.',
        ],
        formula: 'C₁V₁ = C₂V₂ ; F = C₁/C₂',
      },
      {
        title: 'Protocole',
        body: [
          'Prélever le volume V₁ à la pipette jaugée, le verser dans une fiole jaugée de volume V₂, rincer la pipette avec un peu d’eau et ajouter les eaux de rinçage, puis compléter au trait de jauge et homogénéiser par retournements.',
        ],
        tip: 'Une dilution ne change pas la masse de soluté mais peut modifier légèrement le pH d’un acide faible : la concentration change, donc l’équilibre se déplace.',
      },
    ],
    examples: [
      {
        title: 'Volume à prélever',
        statement: 'Quel volume d’une solution à 0,50 mol·L⁻¹ faut-il pour préparer 100,0 mL à 0,020 mol·L⁻¹ ?',
        steps: [
          'V₁ = C₂V₂/C₁ = 0,020 × 100,0/0,50.',
          'V₁ = 4,0 mL.',
        ],
        result: 'Prélever 4,0 mL et compléter à 100,0 mL (dilution 25 fois).',
      },
    ],
    keyPoints: [
      'La quantité de soluté est conservée.',
      'F = C₁/C₂.',
      'Toujours utiliser les mêmes unités de volume.',
    ],
    quiz: [
      {
        prompt: 'Diluer 5,0 mL à 50,0 mL correspond à un facteur :',
        choices: ['5', '10', '45', '50'],
        answer: 1,
        explanation: 'F = V₂/V₁ = 50,0/5,0 = 10.',
      },
    ],
    tags: ['dilution', 'protocole'],
  },
  {
    id: 'n7-solubilite',
    level: 7,
    domain: 'Chimie générale',
    module: 'Solutions',
    chapter: 'Solubilité',
    order: 3,
    title: 'Solubilité et produit de solubilité',
    summary: 'Saturer une solution et prévoir un précipité avec Ks.',
    duration: 18,
    prerequisites: ['n7-concentration'],
    objectives: [
      'Distinguer solution saturée, insaturée, sursaturée',
      'Écrire et utiliser un produit de solubilité',
      'Prévoir la formation d’un précipité',
    ],
    intro:
      'La solubilité est la quantité maximale de soluté que l’on peut dissoudre dans un volume donné à une température donnée. Pour un sel peu soluble, elle se calcule à partir du produit de solubilité Ks.',
    sections: [
      {
        title: 'Équilibre de dissolution',
        body: [
          'Pour AgCl(s) ⇌ Ag⁺ + Cl⁻, Ks = [Ag⁺][Cl⁻] = 1,8 × 10⁻¹⁰ à 25 °C. La solubilité s vaut alors s = √Ks = 1,34 × 10⁻⁵ mol·L⁻¹.',
          'Pour un sel AₓB_y(s) ⇌ x A^y+ + y B^x−, Ks = [A]ˣ[B]ʸ et s = (Ks/(xˣyʸ))^(1/(x+y)). Pour CaF₂ : Ks = 4s³.',
        ],
        formula: 'AgCl : Ks = [Ag⁺][Cl⁻] ; s = √Ks',
      },
      {
        title: 'Prévoir un précipité',
        body: [
          'On calcule le quotient réactionnel Q = [A]ˣ[B]ʸ avec les concentrations introduites. Si Q > Ks, la solution est sursaturée : il y a précipitation jusqu’à Q = Ks. Si Q < Ks, le solide se dissout ou reste dissous.',
          'L’effet d’ion commun diminue la solubilité : ajouter du Cl⁻ à une solution saturée d’AgCl fait précipiter davantage de AgCl, car [Ag⁺] doit diminuer pour maintenir le produit constant.',
        ],
        tip: 'Ks dépend de la température et de la force ionique. En solution concentrée, on remplace les concentrations par les activités, ce qui change sensiblement les prévisions.',
      },
    ],
    examples: [
      {
        title: 'Solubilité de CaF₂',
        statement: 'Ks(CaF₂) = 3,9 × 10⁻¹¹. Calculer s.',
        steps: [
          'CaF₂(s) ⇌ Ca²⁺ + 2 F⁻ : [Ca²⁺] = s, [F⁻] = 2s.',
          'Ks = s × (2s)² = 4s³.',
          's = (3,9 × 10⁻¹¹/4)^(1/3) = 2,1 × 10⁻⁴ mol·L⁻¹.',
        ],
        result: 's ≈ 2,1 × 10⁻⁴ mol·L⁻¹, soit 16 mg·L⁻¹ pour M = 78,1 g·mol⁻¹.',
      },
    ],
    keyPoints: [
      'Saturée = équilibre avec le solide.',
      'Q > Ks : précipitation.',
      'Un ion commun diminue la solubilité.',
    ],
    quiz: [
      {
        prompt: 'Si Q < Ks, la solution est :',
        choices: ['Saturée', 'Sursaturée', 'Insaturée, pas de précipité', 'Toujours avec précipité'],
        answer: 2,
        explanation: 'Le produit ionique est inférieur à la limite : le solide peut encore se dissoudre.',
      },
    ],
    tags: ['solubilité', 'Ks'],
  },
  {
    id: 'n7-colligatives',
    level: 7,
    domain: 'Chimie générale',
    module: 'Solutions',
    chapter: 'Propriétés colligatives',
    order: 4,
    title: 'Propriétés colligatives',
    summary: 'Pourquoi le sel fait-il fondre la glace et monter l’eau ?',
    duration: 16,
    prerequisites: ['n7-concentration'],
    objectives: [
      'Expliquer l’abaissement cryoscopique et l’élévation ébullioscopique',
      'Utiliser le facteur de van’t Hoff',
      'Calculer une pression osmotique',
    ],
    intro:
      'Les propriétés colligatives dépendent du nombre de particules dissoutes, pas de leur nature chimique : c’est la base du salage des routes et de la mesure de masse molaire par cryoscopie.',
    sections: [
      {
        title: 'Les quatre effets',
        body: [
          'Abaissement de la pression de vapeur, élévation de la température d’ébullition (ΔT_éb = K_éb·m·i), abaissement de la température de congélation (ΔT_cryo = K_cryo·m·i) et pression osmotique (Π = i·C·R·T).',
          'Le facteur i (van’t Hoff) compte les particules réellement formées : i = 2 pour NaCl (dissociation totale idéale), i = 3 pour CaCl₂. Pour un soluté moléculaire, i = 1.',
        ],
        formula: 'ΔT_cryo = K_cryo · m · i ; Π = i·C·R·T',
        variables: ['K_cryo(eau) = 1,86 K·kg·mol⁻¹', 'K_éb(eau) = 0,512 K·kg·mol⁻¹'],
      },
      {
        title: 'Applications',
        body: [
          'Le chlorure de calcium répandu sur les routes abaisse le point de congélation de l’eau et dissout la glace. La cryoscopie permet de déterminer la masse molaire d’un soluté inconnu ; l’osmose inverse utilise la pression osmotique pour dessaler l’eau de mer.',
        ],
        tip: 'i est une valeur limite : les interactions ioniques réduisent la dissociation apparente. Pour NaCl à 1 mol·L⁻¹, i mesuré vaut environ 1,8 et non 2.',
      },
    ],
    examples: [
      {
        title: 'Point de congélation',
        statement: 'Quel est l’abaissement cryoscopique d’une solution de 0,10 mol·kg⁻¹ de NaCl ?',
        steps: [
          'i ≈ 2 (dissociation idéale).',
          'ΔT = 1,86 × 0,10 × 2 = 0,372 K.',
        ],
        result: 'La solution gèle vers −0,37 °C (en négligeant les écarts à l’idéalité).',
      },
    ],
    keyPoints: [
      'Les effets dépendent du nombre de particules.',
      'i compte la dissociation.',
      'Π = iCRT permet de mesurer des masses molaires.',
    ],
    quiz: [
      {
        prompt: 'Quel soluté abaisse le plus le point de congélation, à molalité égale ?',
        choices: ['Glucose', 'NaCl', 'CaCl₂', 'Éthanol'],
        answer: 2,
        explanation: 'CaCl₂ fournit idéalement 3 particules par formule, donc l’effet le plus fort.',
      },
    ],
    tags: ['colligatif', 'osmose'],
  },
];

export const LEVEL_8: Lesson[] = [
  {
    id: 'n8-theories-acide-base',
    level: 8,
    domain: 'Chimie générale',
    module: 'Acides et bases',
    chapter: 'Théories',
    order: 1,
    title: 'Trois théories des acides et des bases',
    summary: 'Arrhenius, Brønsted-Lowry, Lewis : trois niveaux de description.',
    duration: 15,
    prerequisites: ['n5-types-reactions'],
    objectives: [
      'Définir un acide et une base selon les trois théories',
      'Identifier les couples conjugués',
      'Reconnaître un acide de Lewis',
    ],
    intro:
      'Chaque théorie élargit la précédente : Arrhenius décrit les solutions aqueuses, Brønsted-Lowry le transfert de proton, Lewis le partage d’une paire d’électrons.',
    sections: [
      {
        title: 'Arrhenius et Brønsted-Lowry',
        body: [
          'Arrhenius : un acide libère H⁺ en solution aqueuse, une base libère HO⁻. Cette définition exclut NH₃, qui est pourtant basique.',
          'Brønsted-Lowry : un acide est un donneur de proton, une base un accepteur de proton. Chaque acide possède une base conjuguée : CH₃COOH/CH₃COO⁻, NH₄⁺/NH₃, H₂O/HO⁻. L’eau est ampholyte : elle peut jouer les deux rôles.',
        ],
        formula: 'CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺',
      },
      {
        title: 'Lewis',
        body: [
          'Un acide de Lewis est un accepteur de paire d’électrons, une base un donneur de paire. Cette définition couvre les réactions sans proton : BF₃ (acide) + NH₃ (base) → F₃B–NH₃. C’est la théorie utilisée en chimie organique et en chimie des complexes.',
        ],
        tip: 'Un acide de Brønsted est toujours un acide de Lewis, l’inverse est faux : AlCl₃ et BF₃ sont des acides de Lewis sans être des acides au sens de Brønsted.',
      },
    ],
    examples: [
      {
        title: 'Identifier un couple',
        statement: 'Quel est le couple acide/base de l’ammonium ?',
        steps: [
          'NH₄⁺ cède un proton : NH₄⁺ ⇌ NH₃ + H⁺.',
          'L’acide est NH₄⁺, la base conjuguée NH₃.',
        ],
        result: 'Couple NH₄⁺/NH₃, de pKa 9,25 à 25 °C.',
      },
    ],
    keyPoints: [
      'Brønsted : transfert de proton.',
      'Lewis : paire d’électrons.',
      'L’eau est ampholyte.',
    ],
    quiz: [
      {
        prompt: 'NH₃ est une base selon Brønsted car :',
        choices: ['Elle libère HO⁻', 'Elle accepte un proton', 'Elle cède un proton', 'Elle est neutre'],
        answer: 1,
        explanation: 'NH₃ accepte H⁺ pour former NH₄⁺ : c’est une base de Brønsted.',
      },
    ],
    tags: ['acide-base', 'théories'],
  },
  {
    id: 'n8-ph',
    level: 8,
    domain: 'Chimie générale',
    module: 'Acides et bases',
    chapter: 'pH',
    order: 2,
    title: 'pH et calculs de solutions',
    summary: 'Acides forts, acides faibles, bases fortes : les formules et leurs conditions.',
    duration: 20,
    prerequisites: ['n8-theories-acide-base'],
    objectives: [
      'Calculer le pH d’un acide fort et d’un acide faible',
      'Utiliser Ka et le tableau d’avancement',
      'Justifier les approximations usuelles',
    ],
    intro:
      'Le pH mesure l’acidité : pH = −log[H₃O⁺]. Pour un acide fort, la dissociation est totale ; pour un acide faible, il faut résoudre un équilibre.',
    sections: [
      {
        title: 'Acides forts et bases fortes',
        body: [
          'Acide fort : [H₃O⁺] = C (si C ≫ 10⁻⁷ mol·L⁻¹), donc pH = −log C. Base forte : [HO⁻] = C, pH = 14 + log C (à 25 °C).',
          'Les acides forts usuels sont HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (première acidité). Les bases fortes sont les hydroxyles de métaux alcalins et alcalino-terreux.',
        ],
        formula: 'pH = −log[H₃O⁺] ; [H₃O⁺][HO⁻] = 10⁻¹⁴ à 25 °C',
      },
      {
        title: 'Acide faible',
        body: [
          'Pour HA ⇌ H⁺ + A⁻, Ka = [H⁺][A⁻]/[HA]. Avec l’approximation [H⁺] = [A⁻] et [HA] ≈ C, on obtient pH = ½(pKa − log C). Cette formule n’est valable que si le taux de dissociation est faible (< 5 %) et si C ≫ 10⁻⁷.',
          'Exemple : acide acétique 0,100 mol·L⁻¹, pKa = 4,76 → pH = ½(4,76 + 1,00) = 2,88.',
        ],
        formula: 'pH = ½(pKa − log C) (acide faible peu dissocié)',
        tip: 'Si la formule donne un pH inférieur à 6,5, l’eau ne peut pas être négligée : il faut résoudre l’équation complète [H⁺]² + Ka[H⁺] − KaC − Kw = 0.',
      },
    ],
    examples: [
      {
        title: 'pH d’une base faible',
        statement: 'Calculer le pH d’une solution de NH₃ à 0,050 mol·L⁻¹ (pKb = 4,75).',
        steps: [
          'pH = 14 − ½(pKb − log C).',
          '½(4,75 + 1,30) = 3,03 → pH = 14 − 3,03 = 10,97.',
        ],
        result: 'pH ≈ 11,0 : solution basique, cohérente avec pKa(NH₄⁺) = 9,25.',
      },
    ],
    keyPoints: [
      'pH = −log[H₃O⁺].',
      'Acide fort : pH = −log C.',
      'Acide faible : pH = ½(pKa − log C), sous conditions.',
    ],
    quiz: [
      {
        prompt: 'pH d’une solution de HCl à 0,010 mol·L⁻¹ ?',
        choices: ['1,0', '2,0', '7,0', '12,0'],
        answer: 1,
        explanation: 'Acide fort totalement dissocié : [H₃O⁺] = 0,010 → pH = 2,0.',
      },
    ],
    tags: ['pH', 'calcul'],
  },
  {
    id: 'n8-tampons',
    level: 8,
    domain: 'Chimie générale',
    module: 'Acides et bases',
    chapter: 'Tampons et titrages',
    order: 1,
    title: 'Solutions tampons et Henderson-Hasselbalch',
    summary: 'Pourquoi un tampon résiste aux variations de pH.',
    duration: 18,
    prerequisites: ['n8-ph'],
    objectives: [
      'Écrire la relation d’Henderson-Hasselbalch',
      'Calculer le pH d’un tampon',
      'Expliquer le pouvoir tampon',
    ],
    intro:
      'Un tampon est un mélange d’un acide faible et de sa base conjuguée en quantités comparables. Il maintient un pH presque constant lors d’un ajout modéré d’acide ou de base.',
    sections: [
      {
        title: 'Relation et préparation',
        body: [
          'pH = pKa + log([base]/[acide]). Un tampon est efficace lorsque le rapport est compris entre 0,1 et 10, soit pH = pKa ± 1. Le pouvoir tampon est maximal quand [base] = [acide], c’est-à-dire pH = pKa.',
          'Le tampon acétique (CH₃COOH/CH₃COO⁻, pKa = 4,76) maintient un pH proche de 4,8 ; le tampon ammoniacal (NH₄⁺/NH₃, pKa = 9,25) un pH proche de 9,3. Le sang est tamponné autour de pH 7,4 par le couple H₂CO₃/HCO₃⁻.',
        ],
        formula: 'pH = pKa + log([A⁻]/[HA])',
      },
      {
        title: 'Mécanisme et limites',
        body: [
          'Un ajout de H₃O⁺ est neutralisé par la base conjuguée, un ajout de HO⁻ par l’acide. Le pH varie peu tant que les deux espèces restent présentes en quantité suffisante.',
          'Un tampon ne résiste pas indéfiniment : au-delà de sa capacité, l’une des espèces est épuisée et le pH varie brutalement. Il ne résiste pas non plus à une dilution extrême.',
        ],
        tip: 'Henderson-Hasselbalch est une conséquence de Ka, valable en solution suffisamment concentrée pour négliger la dissociation. Elle ne donne pas le pH d’un acide faible seul.',
      },
    ],
    examples: [
      {
        title: 'pH d’un tampon',
        statement: 'Calculer le pH d’un mélange 0,10 mol·L⁻¹ de CH₃COOH et 0,20 mol·L⁻¹ de CH₃COONa (pKa = 4,76).',
        steps: [
          'pH = 4,76 + log(0,20/0,10).',
          'log 2 = 0,30 → pH = 5,06.',
        ],
        result: 'pH = 5,06, dans la zone d’efficacité du tampon (4,76 ± 1).',
      },
    ],
    keyPoints: [
      'pH = pKa + log(base/acide).',
      'Efficacité maximale à pH = pKa.',
      'Zone utile : pKa ± 1.',
    ],
    quiz: [
      {
        prompt: 'Un tampon est le plus efficace quand :',
        choices: ['La base est en excès', 'pH = pKa', 'L’acide est 10 fois plus concentré', 'La solution est très diluée'],
        answer: 1,
        explanation: 'À pH = pKa, [acide] = [base] : le pouvoir tampon est maximal.',
      },
    ],
    tags: ['tampon', 'pH'],
  },
  {
    id: 'n8-titrages',
    level: 8,
    domain: 'Chimie générale',
    module: 'Acides et bases',
    chapter: 'Tampons et titrages',
    order: 2,
    title: 'Titrages acido-basiques',
    summary: 'Équivalence, indicateur coloré et allure de la courbe.',
    duration: 18,
    prerequisites: ['n8-tampons'],
    objectives: [
      'Déterminer l’équivalence d’un titrage',
      'Choisir un indicateur adapté',
      'Décrire l’allure de la courbe pH = f(V)',
    ],
    intro:
      'Un titrage consiste à ajouter progressivement une solution titrante de concentration connue pour déterminer la concentration de l’espèce titrée. L’équivalence est atteinte quand les quantités sont dans les proportions stœchiométriques.',
    sections: [
      {
        title: 'Équivalence',
        body: [
          'Pour un acide fort titré par une base forte : C_a·V_a = C_b·V_éq. Pour un acide faible, la relation reste valable à l’équivalence, mais le pH à l’équivalence est basique (hydrolyse de la base conjuguée).',
          'À la demi-équivalence d’un acide faible, [HA] = [A⁻] : le pH est égal au pKa. C’est la méthode la plus simple pour déterminer un pKa.',
        ],
        formula: 'C_a·V_a = C_b·V_éq',
      },
      {
        title: 'Indicateurs et courbes',
        body: [
          'Un indicateur coloré change de couleur dans une zone d’environ deux unités autour de son pKa. La phénolphtaléine (zone 8,2-10) convient pour un titrage acide faible/base forte ; l’hélianthine (3,1-4,4) pour une base faible titrée par un acide fort.',
          'La courbe présente un saut de pH d’autant plus marqué que les solutions sont concentrées. Pour un acide faible, un plateau tampon précède le saut.',
        ],
        tip: 'L’équivalence n’est pas le point d’inflexion dans tous les cas : pour un acide faible, le point d’inflexion est proche de l’équivalence mais ne coïncide pas exactement avec elle.',
      },
    ],
    examples: [
      {
        title: 'Concentration titrée',
        statement: 'On dose 20,0 mL de HCl par NaOH à 0,100 mol·L⁻¹. L’équivalence est atteinte pour 15,0 mL. Concentration de HCl ?',
        steps: [
          'n(NaOH) = 0,100 × 0,0150 = 1,50 × 10⁻³ mol.',
          'À l’équivalence, n(HCl) = n(NaOH).',
          'C = 1,50 × 10⁻³/0,0200 = 0,0750 mol·L⁻¹.',
        ],
        result: 'C(HCl) = 7,50 × 10⁻² mol·L⁻¹.',
      },
    ],
    keyPoints: [
      'À l’équivalence : proportions stœchiométriques.',
      'Demi-équivalence d’un acide faible : pH = pKa.',
      'L’indicateur doit changer dans la zone du saut de pH.',
    ],
    quiz: [
      {
        prompt: 'À la demi-équivalence d’un acide faible, le pH vaut :',
        choices: ['7', 'pKa', 'pKa + 1', '14 − pKa'],
        answer: 1,
        explanation: '[HA] = [A⁻] à la demi-équivalence, donc pH = pKa.',
      },
    ],
    tags: ['titrage', 'équivalence'],
  },
  {
    id: 'n8-equilibres',
    level: 8,
    domain: 'Chimie générale',
    module: 'Acides et bases',
    chapter: 'Équilibres chimiques',
    order: 3,
    title: 'Équilibre chimique et principe de Le Chatelier',
    summary: 'Constante d’équilibre et réponse d’un système à une perturbation.',
    duration: 18,
    prerequisites: ['n6-tableau-avancement'],
    objectives: [
      'Écrire une constante d’équilibre',
      'Prévoir le déplacement d’un équilibre',
      'Relier K et avancement',
    ],
    intro:
      'Un équilibre chimique est atteint lorsque les vitesses des réactions directe et inverse sont égales : les concentrations n’évoluent plus, mais les deux réactions continuent.',
    sections: [
      {
        title: 'Constante d’équilibre',
        body: [
          'Pour a A + b B ⇌ c C + d D en solution : K = [C]ᶜ[D]ᵈ/([A]ᵃ[B]ᵇ). Pour les gaz, on utilise les pressions partielles (Kp). Un solide n’apparaît pas dans l’expression.',
          'K ne dépend que de la température. Le quotient Q compare l’état instantané à l’équilibre : Q < K, la réaction avance dans le sens direct ; Q > K, elle recule ; Q = K, le système est à l’équilibre.',
        ],
        formula: 'K = Π(produits)^coeff / Π(réactifs)^coeff',
      },
      {
        title: 'Le Chatelier',
        body: [
          'Une augmentation de température déplace l’équilibre dans le sens endothermique. Une augmentation de pression déplace l’équilibre vers le côté qui compte le moins de moles gazeuses. L’ajout d’un réactif déplace l’équilibre vers les produits ; l’ajout d’un catalyseur ne modifie pas la position d’équilibre, seulement la vitesse d’accès.',
        ],
        tip: 'Un catalyseur ne change jamais K ni le rendement final : il accélère l’atteinte de l’équilibre. C’est une erreur classique en exercice.',
      },
    ],
    examples: [
      {
        title: 'Effet de la pression',
        statement: 'Pour N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g), quel est l’effet d’une compression ?',
        steps: [
          'Côté réactifs : 4 mol de gaz ; côté produits : 2 mol.',
          'Une compression favorise le côté comptant le moins de moles.',
        ],
        result: 'La compression déplace l’équilibre vers NH₃ : procédé Haber à haute pression.',
      },
    ],
    keyPoints: [
      'K dépend uniquement de la température.',
      'Q < K : sens direct.',
      'Le catalyseur ne modifie pas l’équilibre.',
    ],
    quiz: [
      {
        prompt: 'Un catalyseur modifie :',
        choices: ['La constante K', 'Le rendement final', 'La vitesse d’atteinte de l’équilibre', 'La stœchiométrie'],
        answer: 2,
        explanation: 'Il abaisse l’énergie d’activation et accélère les deux sens sans changer la position d’équilibre.',
      },
    ],
    tags: ['équilibre', 'Le Chatelier'],
  },
];
