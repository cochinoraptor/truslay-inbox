import { useEffect } from 'react';
import { useI18n } from '../i18n/LanguageContext';

interface Props {
  open: boolean;
  onClose: () => void;
}

interface Card {
  emoji: string;
  title: string;
  body: string;
  bullets?: string[];
}

function Step({ index, card, paid }: { index: number; card: Card; paid?: boolean }) {
  return (
    <li
      className={`rounded-lg border p-3 sm:p-4 ${
        paid ? 'border-accent/20 bg-[#0d1230]' : 'border-white/10 bg-panel'
      }`}
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        <span
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold ${
            paid
              ? 'border-accent/30 bg-accent/10 text-accent'
              : 'border-white/10 bg-white/5 text-muted'
          }`}
        >
          {index}
        </span>
        <div className="min-w-0">
          <h4 className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
            <span aria-hidden>{card.emoji}</span>
            {card.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">{card.body}</p>
          {card.bullets && (
            <ul className="mt-2 space-y-1.5">
              {card.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </li>
  );
}

export function HowItWorks({ open, onClose }: Props) {
  const { t } = useI18n();
  const how = t.how;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col border-l border-white/10 bg-navy"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
          <div>
            <h2 id="how-title" className="text-lg font-semibold text-white">
              ❓ {how.title}
            </h2>
            <p className="mt-1 text-xs text-muted">{how.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            aria-label={how.close}
            className="rounded-md border border-white/10 px-2.5 py-1 text-lg leading-none text-muted transition-colors hover:border-accent/40 hover:text-accent"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          <section aria-labelledby="free-title">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h3 id="free-title" className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                🆓 {how.freeTitle}
              </h3>
              <span className="rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
                {how.active}
              </span>
            </div>
            <ol className="space-y-3">
              {how.free.map((card, index) => (
                <Step key={card.title} index={index + 1} card={card} />
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="paid-title"
            className="relative mt-8 rounded-xl border border-accent/30 bg-[#0d1230] p-3 shadow-[0_0_40px_-12px_rgba(0,229,255,0.45)] sm:p-4"
          >
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h3
                id="paid-title"
                className="text-sm font-semibold uppercase tracking-[0.14em] text-white"
              >
                🔒 {how.paidTitle}
              </h3>
              <span className="rounded-full border border-warning/30 bg-warning/10 px-2 py-0.5 text-[11px] font-medium text-warning">
                {how.inProgress}
              </span>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-muted">{how.paidIntro}</p>
            <ol className="space-y-3">
              {how.paid.map((card, index) => (
                <Step key={card.title} index={index + 4} card={card} paid />
              ))}
            </ol>

            <div className="mt-5 rounded-lg border border-accent/40 bg-gradient-to-br from-accent/15 via-transparent to-transparent p-4">
              <h4 className="text-base font-semibold text-white">🔒 {how.ctaTitle}</h4>
              <p className="mt-1 text-sm text-muted">{how.ctaBody}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href="https://console.truslay.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-accent/50 bg-accent/15 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/25"
                >
                  {how.upgrade} →
                </a>
                <span className="inline-flex items-center gap-2 rounded-full border border-warning/30 bg-warning/10 px-3 py-1 text-xs font-medium text-warning">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warning opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-warning" />
                  </span>
                  {how.comingSoon}
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
