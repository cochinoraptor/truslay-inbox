import { useI18n } from '../i18n/LanguageContext';
import { LANGS } from '../i18n/translations';

/**
 * Selector de idioma del header: dos botones compactos, un clic por idioma.
 * El idioma activo lleva fondo cian (#00e5ff); el inactivo, solo borde.
 */
export function LangSwitch() {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.langLabel}
      className="flex items-center gap-1 rounded-md"
    >
      {LANGS.map((item) => {
        const active = lang === item.id;
        return (
          <button
            key={item.id}
            type="button"
            lang={item.html}
            title={item.name}
            aria-pressed={active}
            onClick={() => setLang(item.id)}
            className={`inline-flex min-h-8 min-w-7 items-center justify-center rounded-md border px-1 text-[10px] font-semibold tracking-[0.1em] transition-colors sm:min-w-9 sm:px-2 sm:text-[11px] sm:tracking-[0.14em] ${
              active
                ? 'border-[#00e5ff] bg-[#00e5ff] text-black'
                : 'border-[#00e5ff]/40 bg-transparent text-[#00e5ff] hover:bg-[#00e5ff]/10'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
