import { useI18n } from '../i18n/LanguageContext';
import type { Dictionary, Lang } from '../i18n/translations';

/**
 * Hook ligero de i18n, sin librerías externas.
 * `t` es el diccionario activo y `setLanguage` guarda la elección en
 * localStorage (`truslay-lang`). Idioma por defecto: español.
 */
export function useLanguage(): {
  language: Lang;
  lang: Lang;
  setLanguage: (lang: Lang) => void;
  setLang: (lang: Lang) => void;
  t: Dictionary;
} {
  const { lang, setLang, t } = useI18n();
  return { language: lang, lang, setLanguage: setLang, setLang, t };
}
