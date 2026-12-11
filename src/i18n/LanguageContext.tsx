import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { dictionaries, LANGS, type Dictionary, type Lang } from './translations';

interface LanguageValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageValue | null>(null);

/** Misma clave que usa el landing para la elección del visitante. */
const STORAGE_KEY = 'truslay-lang';

const isLang = (value: unknown): value is Lang =>
  typeof value === 'string' && value in dictionaries;

/** Elección guardada, después el idioma del navegador, después español. */
export function detectLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    // El modo privado puede bloquear el almacenamiento.
  }
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = tag.toLowerCase().split('-')[0];
    // El navegador usa `el` para griego; la URL y la clave guardada usan `gr`.
    const id = base === 'el' ? 'gr' : base;
    if (isLang(id)) return id;
  }
  return 'es';
}

function rememberLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // La elección sigue valiendo para esta sesión.
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);

  useEffect(() => {
    const html = LANGS.find((item) => item.id === lang)?.html ?? 'en';
    document.documentElement.lang = html;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    rememberLang(next);
  }, []);

  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider');
  return ctx;
}
