import type { IconName } from './components/Icon';

export type PageKey =
  | 'accueil'
  | 'reactions'
  | 'equilibrage'
  | 'visualisation'
  | 'calculateur'
  | 'tableau'
  | 'cours'
  | 'laboratoire'
  | 'exercices'
  | 'historique'
  | 'parametres';

export interface NavItem {
  key: PageKey;
  label: string;
  short: string;
  icon: IconName;
  title: string;
  subtitle: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    key: 'accueil',
    label: 'Accueil',
    short: 'Accueil',
    icon: 'accueil',
    title: 'Tableau de bord',
    subtitle: 'Votre progression et vos dernières activités',
  },
  {
    key: 'reactions',
    label: 'Réactions chimiques',
    short: 'Réactions',
    icon: 'reactions',
    title: 'Analyse des réactions',
    subtitle: 'Saisie manuelle ou importation d’une photographie',
  },
  {
    key: 'equilibrage',
    label: 'Équilibrage',
    short: 'Équilibrage',
    icon: 'equilibrage',
    title: 'Équilibrage automatique',
    subtitle: 'Coefficients stœchiométriques et vérification atome par atome',
  },
  {
    key: 'visualisation',
    label: 'Visualisation moléculaire',
    short: 'Molécules',
    icon: 'visualisation',
    title: 'Visualisation moléculaire',
    subtitle: 'Modèles 2D et 3D interactifs, réorganisation des atomes',
  },
  {
    key: 'calculateur',
    label: 'Calculateur',
    short: 'Calculs',
    icon: 'calculateur',
    title: 'Calculateur chimique',
    subtitle: 'Masse molaire, quantité de matière, concentrations, stœchiométrie',
  },
  {
    key: 'tableau',
    label: 'Tableau périodique',
    short: 'Tableau',
    icon: 'tableau',
    title: 'Tableau périodique',
    subtitle: 'Les 118 éléments et leurs propriétés',
  },
  {
    key: 'cours',
    label: 'Cours',
    short: 'Cours',
    icon: 'cours',
    title: 'Cours de chimie',
    subtitle: 'Programme complet en 20 niveaux, de l’initiation au niveau universitaire',
  },
  {
    key: 'laboratoire',
    label: 'Laboratoire organique',
    short: 'Laboratoire',
    icon: 'visualisation',
    title: 'Laboratoire de chimie organique',
    subtitle: 'Construire une molécule, générer ou lire un nom IUPAC',
  },
  {
    key: 'exercices',
    label: 'Exercices',
    short: 'Exercices',
    icon: 'exercices',
    title: 'Exercices et évaluations',
    subtitle: 'Correction détaillée et progression enregistrée',
  },
  {
    key: 'historique',
    label: 'Historique',
    short: 'Historique',
    icon: 'historique',
    title: 'Historique',
    subtitle: 'Toutes vos activités enregistrées sur cet appareil',
  },
  {
    key: 'parametres',
    label: 'Paramètres',
    short: 'Réglages',
    icon: 'parametres',
    title: 'Paramètres',
    subtitle: 'Apparence, précision et données locales',
  },
];

export const PAGE_MAP: Record<PageKey, NavItem> = NAV_ITEMS.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<PageKey, NavItem>,
);

export function isPageKey(value: string): value is PageKey {
  return NAV_ITEMS.some((item) => item.key === value);
}
