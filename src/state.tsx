import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import {
  DEFAULT_SETTINGS,
  EMPTY_PROGRESS,
  getProgress,
  loadSettings,
  saveSettings,
} from './lib/db';
import type { Progress, Settings } from './lib/db';
import { isPageKey } from './nav';
import type { PageKey } from './nav';

type ToastKind = 'ok' | 'error' | 'info';

interface Toast {
  id: number;
  message: string;
  kind: ToastKind;
}

interface AppState {
  page: PageKey;
  navigate: (page: PageKey) => void;
  theme: 'clair' | 'sombre';
  toggleTheme: () => void;
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  progress: Progress;
  refreshProgress: () => Promise<void>;
  notify: (message: string, kind?: ToastKind) => void;
  toasts: Toast[];
  online: boolean;
  sharedEquation: string;
  shareEquation: (equation: string, target: PageKey) => void;
  clearSharedEquation: () => void;
}

const AppContext = createContext<AppState | null>(null);

function resolveTheme(settings: Settings): 'clair' | 'sombre' {
  if (settings.theme === 'clair') return 'clair';
  if (settings.theme === 'sombre') return 'sombre';
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair';
  }
  return 'clair';
}

function readHashPage(): PageKey {
  if (typeof window === 'undefined') return 'accueil';
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  return isPageKey(raw) ? raw : 'accueil';
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageKey>(readHashPage);
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const [theme, setTheme] = useState<'clair' | 'sombre'>(() => resolveTheme(loadSettings()));
  const [progress, setProgress] = useState<Progress>(EMPTY_PROGRESS);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [online, setOnline] = useState<boolean>(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine,
  );
  const [sharedEquation, setSharedEquation] = useState('');
  const toastId = useRef(0);

  // Synchronisation du thème avec l'attribut data-theme du document.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'sombre' ? '#0b1418' : '#0f766e');
  }, [theme]);

  // Thème automatique : réaction aux préférences système.
  useEffect(() => {
    if (settings.theme !== 'auto' || !window.matchMedia) return;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => setTheme(query.matches ? 'sombre' : 'clair');
    query.addEventListener('change', handler);
    return () => query.removeEventListener('change', handler);
  }, [settings.theme]);

  // Navigation par ancre (#/page) : le rechargement conserve la page courante.
  useEffect(() => {
    const handler = () => setPage(readHashPage());
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const refreshProgress = useCallback(async () => {
    try {
      const value = await getProgress();
      setProgress(value);
    } catch {
      setProgress(EMPTY_PROGRESS);
    }
  }, []);

  useEffect(() => {
    void refreshProgress();
  }, [refreshProgress]);

  const notify = useCallback((message: string, kind: ToastKind = 'info') => {
    toastId.current += 1;
    const id = toastId.current;
    setToasts((current) => [...current.slice(-2), { id, message, kind }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  const navigate = useCallback((next: PageKey) => {
    setPage(next);
    if (typeof window !== 'undefined') {
      window.location.hash = `#/${next}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'clair' ? 'sombre' : 'clair';
      setSettings((prev) => {
        const updated: Settings = { ...prev, theme: next };
        saveSettings(updated);
        return updated;
      });
      return next;
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const updated: Settings = { ...prev, ...patch };
      saveSettings(updated);
      if (patch.theme) setTheme(resolveTheme(updated));
      return updated;
    });
  }, []);

  const shareEquation = useCallback(
    (equation: string, target: PageKey) => {
      setSharedEquation(equation);
      navigate(target);
    },
    [navigate],
  );

  const clearSharedEquation = useCallback(() => setSharedEquation(''), []);

  const value = useMemo<AppState>(
    () => ({
      page,
      navigate,
      theme,
      toggleTheme,
      settings: { ...DEFAULT_SETTINGS, ...settings },
      updateSettings,
      progress,
      refreshProgress,
      notify,
      toasts,
      online,
      sharedEquation,
      shareEquation,
      clearSharedEquation,
    }),
    [
      page,
      navigate,
      theme,
      toggleTheme,
      settings,
      updateSettings,
      progress,
      refreshProgress,
      notify,
      toasts,
      online,
      sharedEquation,
      shareEquation,
      clearSharedEquation,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp doit être utilisé dans AppProvider.');
  return context;
}
