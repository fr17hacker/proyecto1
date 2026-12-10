import { Suspense, lazy, Fragment, useEffect, useRef, useState } from 'react';
import { Icon } from './components/Icon';
import { NAV_ITEMS, PAGE_MAP } from './nav';
import type { PageKey } from './nav';
import { useApp } from './state';
import Accueil from './pages/Accueil';
import Reactions from './pages/Reactions';
import Equilibrage from './pages/Equilibrage';
import Calculateur from './pages/Calculateur';
import TableauPeriodique from './pages/TableauPeriodique';
import Cours from './pages/Cours';
import Laboratoire from './pages/Laboratoire';
import Exercices from './pages/Exercices';
import Historique from './pages/Historique';
import Parametres from './pages/Parametres';

// La page de visualisation embarque Three.js : chargement différé pour alléger le démarrage.
const Visualisation = lazy(() => import('./pages/Visualisation'));

/** Sections toujours accessibles depuis la barre inférieure sur mobile. */
const PRIMARY_KEYS: PageKey[] = ['accueil', 'reactions', 'cours', 'exercices'];

/** Sections secondaires regroupées dans la feuille « Plus » sur mobile. */
const SECONDARY_ITEMS = NAV_ITEMS.filter((item) => !PRIMARY_KEYS.includes(item.key));

/** Regroupement de la barre latérale sur grand écran. */
const SIDEBAR_GROUPS: { title: string; keys: PageKey[] }[] = [
  { title: 'Apprendre', keys: ['accueil', 'cours', 'exercices'] },
  {
    title: 'Outils scientifiques',
    keys: ['reactions', 'equilibrage', 'visualisation', 'calculateur', 'tableau', 'laboratoire'],
  },
  { title: 'Mon espace', keys: ['historique', 'parametres'] },
];

function PageContent() {
  const { page } = useApp();
  switch (page) {
    case 'reactions':
      return <Reactions />;
    case 'equilibrage':
      return <Equilibrage />;
    case 'visualisation':
      return (
        <Suspense
          fallback={
            <div className="page">
              <div className="notice info">
                <span className="spinner" aria-hidden="true" />
                Chargement du moteur de visualisation moléculaire…
              </div>
            </div>
          }
        >
          <Visualisation />
        </Suspense>
      );
    case 'calculateur':
      return <Calculateur />;
    case 'tableau':
      return <TableauPeriodique />;
    case 'cours':
      return <Cours />;
    case 'laboratoire':
      return <Laboratoire />;
    case 'exercices':
      return <Exercices />;
    case 'historique':
      return <Historique />;
    case 'parametres':
      return <Parametres />;
    default:
      return <Accueil />;
  }
}

export function App() {
  const { page, navigate, theme, toggleTheme, toasts, online } = useApp();
  const current = PAGE_MAP[page];
  const [moreOpen, setMoreOpen] = useState(false);
  const moreButtonRef = useRef<HTMLButtonElement | null>(null);

  // La feuille « Plus » se referme dès qu'on change de section.
  useEffect(() => {
    setMoreOpen(false);
  }, [page]);

  // Fermeture au clavier, verrouillage du défilement derrière la feuille.
  useEffect(() => {
    if (!moreOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [moreOpen]);

  const closeMore = () => {
    setMoreOpen(false);
    moreButtonRef.current?.focus();
  };

  const goTo = (target: PageKey) => {
    setMoreOpen(false);
    navigate(target);
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            Ci
          </span>
          <div className="brand-text">
            <strong>Chimie Interactive</strong>
            <span>Plateforme éducative</span>
          </div>
        </div>

        <nav className="side-nav" aria-label="Sections de l’application">
          {SIDEBAR_GROUPS.map((group) => (
            <Fragment key={group.title}>
              <p className="side-group">{group.title}</p>
              {group.keys.map((key) => {
                const item = PAGE_MAP[key];
                return (
                  <button
                    key={key}
                    type="button"
                    className="nav-item"
                    aria-current={page === key ? 'page' : undefined}
                    onClick={() => navigate(key)}
                  >
                    <span className="nav-icon">
                      <Icon name={item.icon} size={18} />
                    </span>
                    {item.label}
                  </button>
                );
              })}
            </Fragment>
          ))}
        </nav>

        <div className="nav-foot">
          <span className="badge primary">100 % gratuit</span>
          <span>
            {online
              ? 'Vos données restent sur cet appareil.'
              : 'Mode hors ligne : tout reste utilisable.'}
          </span>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-brand">
            <span className="brand-mark" aria-hidden="true">
              Ci
            </span>
            <div className="topbar-title">
              <strong>{current.label}</strong>
              <span>{current.subtitle}</span>
            </div>
          </div>

          <div className="topbar-actions">
            {!online && (
              <span className="badge warn">
                <Icon name="etiquette" size={13} /> Hors ligne
              </span>
            )}
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'sombre' ? 'Activer le mode clair' : 'Activer le mode sombre'}
              title={theme === 'sombre' ? 'Mode clair' : 'Mode sombre'}
            >
              <Icon name={theme === 'sombre' ? 'soleil' : 'lune'} size={18} />
            </button>
          </div>
        </header>

        <main id="contenu">
          <PageContent />
        </main>

        <nav className="bottom-nav" aria-label="Navigation principale">
          {PRIMARY_KEYS.map((key) => {
            const item = PAGE_MAP[key];
            return (
              <button
                key={key}
                type="button"
                aria-current={page === key ? 'page' : undefined}
                onClick={() => navigate(key)}
              >
                <Icon name={item.icon} size={21} />
                <span>{item.short}</span>
              </button>
            );
          })}
          <button
            ref={moreButtonRef}
            type="button"
            className="nav-plus"
            aria-expanded={moreOpen}
            aria-controls="menu-plus"
            onClick={() => setMoreOpen((open) => !open)}
          >
            <Icon name={moreOpen ? 'croix' : 'plus'} size={21} />
            <span>{moreOpen ? 'Fermer' : 'Plus'}</span>
          </button>
        </nav>
      </div>

      {moreOpen && (
        <div
          className="sheet-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeMore();
          }}
        >
          <div className="sheet" id="menu-plus" role="dialog" aria-modal="true" aria-labelledby="menu-plus-titre">
            <div className="sheet-handle" aria-hidden="true" />
            <div className="sheet-head">
              <h2 id="menu-plus-titre">Toutes les sections</h2>
              <button type="button" className="icon-btn" onClick={closeMore} aria-label="Fermer le menu">
                <Icon name="croix" size={18} />
              </button>
            </div>
            <div className="more-grid">
              {SECONDARY_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className="more-item"
                  aria-current={page === item.key ? 'page' : undefined}
                  onClick={() => goTo(item.key)}
                >
                  <span className="more-icon">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <span className="more-text">
                    <strong>{item.label}</strong>
                    <span>{item.subtitle}</span>
                  </span>
                </button>
              ))}
            </div>
            <p className="foot-note">
              Toutes les sections restent accessibles sans connexion, une fois l’application
              ouverte au moins une fois.
            </p>
          </div>
        </div>
      )}

      <div className="toast-host" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.kind}`}>
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
