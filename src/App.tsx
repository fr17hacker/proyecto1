import { Suspense, lazy } from 'react';
import { Icon } from './components/Icon';
import { NAV_ITEMS, PAGE_MAP } from './nav';
import { useApp } from './state';
import Accueil from './pages/Accueil';
import Reactions from './pages/Reactions';
import Equilibrage from './pages/Equilibrage';
import Calculateur from './pages/Calculateur';
import TableauPeriodique from './pages/TableauPeriodique';
import Cours from './pages/Cours';
import Exercices from './pages/Exercices';
import Historique from './pages/Historique';
import Parametres from './pages/Parametres';

// La page de visualisation embarque Three.js : chargement différé pour alléger le démarrage.
const Visualisation = lazy(() => import('./pages/Visualisation'));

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

export default function App() {
  const { page, navigate, theme, toggleTheme, online, toasts } = useApp();
  const current = PAGE_MAP[page];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            Ci
          </div>
          <div className="brand-text">
            <strong>Chimie Interactive</strong>
            <span>Apprendre la chimie autrement</span>
          </div>
        </div>

        <nav className="nav" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              className="nav-item"
              aria-current={page === item.key ? 'page' : undefined}
              onClick={() => navigate(item.key)}
            >
              <span className="nav-icon">
                <Icon name={item.icon} />
              </span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-foot">
          <span className="badge ok">100 % gratuit</span>
          <span>
            Toutes les données restent sur votre appareil. Aucun compte, aucune publicité.
          </span>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-title">
            <strong>{current.title}</strong>
            <span>{current.subtitle}</span>
          </div>
          <div className="topbar-actions">
            <span className={`badge ${online ? 'ok' : 'warn'}`} title="État de la connexion">
              {online ? 'En ligne' : 'Hors ligne'}
            </span>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'clair' ? 'Activer le mode sombre' : 'Activer le mode clair'}
              title={theme === 'clair' ? 'Mode sombre' : 'Mode clair'}
            >
              <Icon name={theme === 'clair' ? 'lune' : 'soleil'} />
            </button>
          </div>
        </header>

        <main id="contenu">
          <PageContent />
        </main>

        <nav className="mobile-nav" aria-label="Navigation mobile">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-current={page === item.key ? 'page' : undefined}
              onClick={() => navigate(item.key)}
            >
              <Icon name={item.icon} size={20} />
              {item.short}
            </button>
          ))}
        </nav>
      </div>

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
