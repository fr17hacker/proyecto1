# Chimie Interactive

Plateforme éducative de chimie en français, gratuite, sans compte et utilisable hors ligne.
Elle s'adresse aux élèves du secondaire : analyse de réactions, équilibrage automatique,
calculs stœchiométriques, tableau périodique, visualisation moléculaire, cours et exercices.

Tous les résultats sont produits par des algorithmes déterministes écrits en TypeScript :
aucun calcul, aucun corrigé et aucune masse molaire ne sont générés par une IA.

## Démarrage rapide

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm test           # tests unitaires des moteurs chimiques (Vitest)
npm run typecheck  # vérification TypeScript stricte
npm run build      # build de production dans dist/
npm start          # sert dist/ (serveur Node minimal, port 3000 ou $PORT)
```

## Fonctionnalités

| Module | Contenu |
| --- | --- |
| **Accueil** | Tableau de bord : progression, activités récentes, accès rapide aux modules. |
| **Réactions** | Saisie manuelle d'une équation **ou** import d'une image (PNG/JPG/JPEG) avec reconnaissance locale, équation proposée puis **validée ou corrigée** par l'élève avant analyse. Pour chaque substance : formule, nom scientifique, nom usuel, éléments, nombre d'atomes, masse molaire, état physique, composition massique. |
| **Équilibrage** | Moteur algébrique (système linéaire sur les coefficients) : détection des éléments, comparaison des atomes de part et d'autre, coefficients entiers minimaux, vérification de la conservation, rejet des équations impossibles, tableau comparatif et démarche pédagogique. |
| **Visualisation** | Modèles 2D (SVG) et 3D (projection perspective, rotation, zoom, sélection d'atome), code couleur CPK, légende, animation de réorganisation des atomes. |
| **Calculateur** | Masse atomique et molaire, quantité de matière, nombre de particules, concentration, volume molaire, dilution, stœchiométrie (rapports, masses, réactif limitant, excès, rendement théorique et expérimental). Chaque calcul affiche données, formule, substitution, étapes, résultat avec unité et explication. |
| **Tableau périodique** | Les 118 éléments : symbole, nom français, numéro atomique, masse, groupe, période, famille, configuration électronique, protons, électrons, neutrons. Recherche, filtres par famille, fiche détaillée. |
| **Cours** | Bibliothèque structurée par niveau (objectifs, explications, formules, exemples résolus, résumé, points clés). |
| **Exercices** | QCM, équilibrage, identification d'éléments, masses molaires, stœchiométrie, reconnaissance de molécules. Correction automatique avec méthode détaillée, score, série en cours, meilleure série, historique. |
| **Historique** | Journal local (IndexedDB) des analyses, calculs et sessions d'exercices, filtrable et supprimable. |
| **Paramètres** | Thème clair/sombre/automatique, chiffres significatifs, animations, réduction des mouvements, gestion des données locales. |

## Architecture

```
src/
  lib/            moteurs indépendants de l'interface (testables isolément)
    formula.ts        analyse des formules, masses molaires, composition, parsing d'équations
    balance.ts        équilibrage algébrique + étapes pédagogiques
    stoichiometry.ts  conversions, solutions, gaz, réactif limitant, rendements
    elements.ts       base des 118 éléments (masses, configurations, familles)
    nomenclature.ts   noms français, noms usuels, états physiques
    molecules.ts      géométries VSEPR / disposition 3D approximative
    exercises.ts      banque d'exercices et génération de sessions
    lessons.ts        contenu des cours
    reactions.ts      exemples de réactions classées
    ocr.ts            reconnaissance d'image locale (moteur chargé à la demande)
    db.ts             persistance IndexedDB (+ repli localStorage)
  components/     composants réutilisables (formules, étapes, schémas 2D/3D)
  pages/          une page par entrée du menu
  state.tsx       état global (page, thème, réglages, progression, notifications)
public/           manifeste PWA, service worker, icônes
```

Les moteurs ne dépendent jamais de React : ils sont appelés par l'interface et vérifiés par
les tests.

## Fonctionnement hors ligne

- **Service worker** (`public/sw.js`) : navigation réseau d'abord avec repli sur la coquille en
  cache, ressources statiques en cache d'abord.
- **IndexedDB** pour l'historique, la progression et les réglages (repli `localStorage` si
  IndexedDB est indisponible).
- **Disponibles sans connexion** : application, cours, tableau périodique, calculs, équilibrage,
  exercices, visualisations, historique.
- **Reconnaissance d'image** : le moteur OCR est téléchargé à la demande lors du premier usage
  (connexion requise une fois), puis servi depuis le cache. La saisie manuelle reste toujours
  disponible, et une reconnaissance incertaine doit être validée ou corrigée par l'élève.

## Exemples de réactions fournis

`H2 + O2 -> H2O`, `CH4 + 2 O2 -> CO2 + 2 H2O`, `Fe + O2 -> Fe2O3`,
`C3H8 + O2 -> CO2 + H2O`, `Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O`,
`KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2`, `NaOH + HCl -> NaCl + H2O`, etc.
La liste complète (classée par catégorie et niveau) se trouve dans `src/lib/reactions.ts` et
est proposée en un clic dans les pages Réactions et Équilibrage.

## Tests

`npm test` exécute 25 tests couvrant :

- analyse de formules simples, avec parenthèses et invalides ;
- masses molaires de référence (H₂O, C₆H₁₂O₆, Fe₂(SO₄)₃, NaCl) ;
- équilibrage d'équations simples, complexes, à parenthèses, d'oxydoréduction, coefficients
  entiers minimaux, conservation de chaque élément, équations impossibles ;
- stœchiométrie : réactif limitant, masse de produit, rendement, volume molaire, dilution ;
- intégrité du tableau périodique (118 éléments, unicité des symboles) ;
- modèles moléculaires ; correction des exercices (réponses justes et fausses).

## Sources scientifiques

- Masses atomiques standard : IUPAC (valeurs usuelles arrondies, [masse] pour les éléments
  sans isotope stable).
- Configurations électroniques : ordre de remplissage (Klechkowski) avec les exceptions
  connues (Cr, Cu, Nb, Mo, Ru, Rh, Pd, Ag, La, Ce, Gd, Pt, Au, Ac, Th, Pa, U, Np, Cm).
- Nomenclatures et noms usuels : nomenclature IUPAC en français, usages scolaires courants.
- Géométries moléculaires : théorie VSEPR pour les petites molécules ; disposition 3D estimée
  et **signalée comme approximative** dans l'interface pour les autres.

## Limites assumées

- La reconnaissance d'image est une aide à la saisie : elle peut se tromper, l'élève valide
  toujours l'équation extraite.
- L'animation de réorganisation est pédagogique (conservation des atomes) et ne simule pas la
  cinétique ni les mécanismes réactionnels.
- Les modèles 3D ne sont pas des structures cristallographiques expérimentales.
- Aucune donnée n'est envoyée à un serveur : tout reste dans le navigateur de l'élève.

## Licence et modèle économique

Application entièrement gratuite : pas d'abonnement, pas de paiement, pas de fonctionnalité
premium, pas de limite artificielle d'usage, pas de publicité.
