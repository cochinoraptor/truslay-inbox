import { useMemo } from 'react';
import type { BrandExposure, BrandStat } from '../types';
import { useI18n } from '../i18n/LanguageContext';
import { format, formatTime, timeAgo } from '../lib/format';

interface Props {
  exposures: BrandExposure[];
  ignoredBrands: string[];
  onOpenPreferences: () => void;
}

/** Agrupa las exposiciones por marca, sin distinguir mayúsculas. */
export function groupByBrand(exposures: BrandExposure[]): BrandStat[] {
  const groups = new Map<string, BrandStat>();

  for (const exposure of exposures) {
    for (const raw of exposure.brands) {
      const brand = raw.trim();
      if (!brand) continue;
      const key = brand.toLowerCase();
      const current = groups.get(key);
      if (current) {
        current.count += 1;
        if (!current.sources.includes(exposure.sourceUrl)) {
          current.sources.push(exposure.sourceUrl);
        }
        current.lastSeen = Math.max(current.lastSeen, exposure.timestamp);
      } else {
        groups.set(key, {
          brand,
          count: 1,
          sources: [exposure.sourceUrl],
          lastSeen: exposure.timestamp,
        });
      }
    }
  }

  return [...groups.values()].sort(
    (a, b) => b.count - a.count || b.lastSeen - a.lastSeen,
  );
}

export function BrandExposureFeed({ exposures, ignoredBrands, onOpenPreferences }: Props) {
  const { lang, t } = useI18n();
  const ignored = useMemo(
    () => new Set(ignoredBrands.map((brand) => brand.trim().toLowerCase())),
    [ignoredBrands],
  );

  const stats = useMemo(
    () => groupByBrand(exposures).filter((item) => !ignored.has(item.brand.toLowerCase())),
    [exposures, ignored],
  );

  const totalMentions = stats.reduce((sum, item) => sum + item.count, 0);

  return (
    <section className="rounded-lg border border-[#a78bfa]/20 bg-panel">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/5 px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
            📢 {t.exposure.title}
          </h2>
          <p className="mt-1 text-xs text-muted">{t.exposure.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-md border border-[#a78bfa]/30 bg-[#a78bfa]/10 px-2 py-1 text-xs text-[#a78bfa]">
            {format(t.exposure.badge, { brands: stats.length, mentions: totalMentions })}
          </span>
          <button
            onClick={onOpenPreferences}
            className="rounded-md border border-white/10 px-2 py-1 text-xs text-muted hover:border-[#a78bfa]/40 hover:text-[#a78bfa]"
          >
            ⚙️ {t.exposure.preferences}
          </button>
        </div>
      </div>

      {stats.length === 0 ? (
        <div className="px-4 py-10 text-center">
          <p className="text-2xl" aria-hidden>
            🫧
          </p>
          <p className="mt-2 text-sm text-white">{t.exposure.emptyTitle}</p>
          <p className="mt-1 text-xs text-muted">{t.exposure.emptyBody}</p>
        </div>
      ) : (
        <ul className="divide-y divide-white/5">
          {stats.map((item) => (
            <li key={item.brand} className="px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#a78bfa]/30 bg-[#a78bfa]/10 text-sm font-semibold text-[#a78bfa]">
                    {item.brand.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{item.brand}</p>
                    <p className="text-xs text-muted">
                      {item.count} {item.count === 1 ? t.time.mentionOne : t.time.mentionMany} ·{' '}
                      {format(t.exposure.lastSeen, { time: timeAgo(item.lastSeen, t) })}
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-[#a78bfa]/30 bg-[#a78bfa]/10 px-2 py-0.5 text-xs text-[#a78bfa]">
                  {item.count}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap gap-2 pl-0 sm:pl-12">
                {item.sources.slice(0, 4).map((source) => (
                  <span
                    key={source}
                    className="max-w-full truncate rounded-md bg-navy/60 px-2 py-0.5 font-mono text-xs text-muted"
                    title={source}
                  >
                    {source.replace(/^https?:\/\//, '')}
                  </span>
                ))}
                {item.sources.length > 4 && (
                  <span className="text-xs text-muted">+{item.sources.length - 4}</span>
                )}
                <span className="text-xs text-muted/60">{formatTime(item.lastSeen, lang)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {ignored.size > 0 && (
        <p className="border-t border-white/5 px-4 py-2 text-xs text-muted">
          {format(t.exposure.hidden, {
            count: ignored.size,
            brands: ignored.size === 1 ? t.time.hiddenOne : t.time.hiddenMany,
          })}
        </p>
      )}
    </section>
  );
}
