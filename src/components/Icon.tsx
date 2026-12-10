import type { ReactElement } from 'react';

export type IconName =
  | 'accueil'
  | 'reactions'
  | 'equilibrage'
  | 'visualisation'
  | 'calculateur'
  | 'tableau'
  | 'cours'
  | 'exercices'
  | 'historique'
  | 'parametres'
  | 'soleil'
  | 'lune'
  | 'fleche'
  | 'plus'
  | 'check'
  | 'croix'
  | 'image'
  | 'poubelle'
  | 'telecharger'
  | 'etiquette';

const PATHS: Record<IconName, ReactElement> = {
  accueil: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.6V21h14V9.6" />
      <path d="M9.5 21v-6h5v6" />
    </>
  ),
  reactions: (
    <>
      <path d="M9 3h6" />
      <path d="M10 3v5.2L5.4 18A2.6 2.6 0 0 0 7.7 22h8.6a2.6 2.6 0 0 0 2.3-4L14 8.2V3" />
      <path d="M7.2 14h9.6" />
    </>
  ),
  equilibrage: (
    <>
      <path d="M12 4v16" />
      <path d="M5 8h14" />
      <path d="M5 8 2.5 14h5L5 8Z" />
      <path d="M19 8l-2.5 6h5L19 8Z" />
      <path d="M8 20h8" />
    </>
  ),
  visualisation: (
    <>
      <circle cx="12" cy="12" r="2.4" />
      <ellipse cx="12" cy="12" rx="9.4" ry="4.4" />
      <ellipse cx="12" cy="12" rx="9.4" ry="4.4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.4" ry="4.4" transform="rotate(120 12 12)" />
    </>
  ),
  calculateur: (
    <>
      <rect x="4" y="2.6" width="16" height="18.8" rx="2.6" />
      <path d="M8 7h8" />
      <path d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
    </>
  ),
  tableau: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
    </>
  ),
  cours: (
    <>
      <path d="M4 4.5A2 2 0 0 1 6 2.5h13v19H6a2 2 0 0 1-2-2v-15Z" />
      <path d="M8 7h7M8 11h7M8 15h4" />
    </>
  ),
  exercices: (
    <>
      <path d="M4 20l4-1 10-10a2.5 2.5 0 0 0-3.5-3.5L4.5 15.5 4 20Z" />
      <path d="M13.5 6.5 17 10" />
    </>
  ),
  historique: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3.2 2" />
    </>
  ),
  parametres: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-2.9-1.2l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 3 15H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.2-2.9l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 10 4.6V4a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 2.9 1.2l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 21 11h.09a2 2 0 1 1 0 4H21Z" />
    </>
  ),
  soleil: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </>
  ),
  lune: <path d="M21 13.2A8.6 8.6 0 1 1 10.8 3a6.9 6.9 0 0 0 10.2 10.2Z" />,
  fleche: <path d="M5 12h13M13 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="M4.5 12.5 9 17l10.5-10.5" />,
  croix: <path d="M6 6l12 12M18 6 6 18" />,
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5" />
    </>
  ),
  poubelle: (
    <>
      <path d="M4 7h16" />
      <path d="M9 7V4.5h6V7" />
      <path d="M6 7l1 13h10l1-13" />
    </>
  ),
  telecharger: (
    <>
      <path d="M12 3v11" />
      <path d="m7.5 10 4.5 4.5L16.5 10" />
      <path d="M4 20h16" />
    </>
  ),
  etiquette: (
    <>
      <path d="M3 12.5 12.5 3H21v8.5L11.5 21 3 12.5Z" />
      <circle cx="16.5" cy="7.5" r="1.4" />
    </>
  ),
};

export function Icon({
  name,
  size = 18,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
