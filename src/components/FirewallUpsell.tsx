import { LockIcon } from './Icons';
import { useI18n } from '../i18n/LanguageContext';

/**
 * Tarjeta de ascenso al Console (tier de pago). Solo es un enlace externo:
 * no hace llamadas a la API, ni rutas, ni estado.
 */
export function FirewallUpsell() {
  const { t } = useI18n();
  const u = t.upsell;

  return (
    <section className="mt-8 overflow-hidden rounded-lg border border-accent/25 bg-gradient-to-br from-panel via-panel to-[#0d1230]">
      <div className="h-1 w-full bg-gradient-to-r from-accent via-accent/40 to-transparent" />

      <div className="flex flex-wrap items-start justify-between gap-6 p-6">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-white">🔒 {u.title}</h2>
            <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-accent">
              {u.badge}
            </span>
          </div>

          <p className="mt-2 text-sm text-muted">{u.body}</p>

          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {u.features.map((feature) => (
              <li key={feature.title} className="flex items-start gap-2.5">
                <LockIcon size={14} className="mt-0.5 shrink-0 text-accent/60" />
                <span className="text-sm leading-tight">
                  <span className="text-white/90">{feature.title}</span>
                  <span className="block text-xs text-muted/70">{feature.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex w-full flex-col items-start gap-3 sm:w-auto sm:items-end">
          <a
            href="https://console.truslay.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
          >
            {u.upgrade} →
          </a>

          <span className="inline-flex items-center gap-2 rounded-full border border-warning/30 bg-warning/10 px-3 py-1 text-xs font-medium text-warning">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warning opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-warning" />
            </span>
            {u.comingSoon}
          </span>

          <p className="max-w-[220px] text-right text-[11px] leading-snug text-muted/60">
            {u.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}
