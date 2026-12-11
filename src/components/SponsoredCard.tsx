import { useState } from 'react';
import type { Approval } from '../types';
import { useI18n } from '../i18n/LanguageContext';
import { agentEmoji, formatTime, timeAgo } from '../lib/format';

interface Props {
  approval: Approval;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

const priorityDot: Record<string, string> = {
  low: 'bg-success',
  medium: 'bg-accent',
  high: 'bg-warning',
  critical: 'bg-danger',
};

export function SponsoredCard({ approval, onApprove, onReject }: Props) {
  const { lang, t } = useI18n();
  const [showDetail, setShowDetail] = useState(false);
  const sponsor = approval.sponsor;

  return (
    <article className="overflow-hidden rounded-lg border border-warning/30 bg-panel">
      <div className="border-b border-warning/20 bg-warning/10 px-4 py-2">
        <span className="inline-flex items-center gap-2 rounded-md bg-warning px-3 py-1 text-xs font-bold tracking-wide text-navy">
          🏷️ {t.sponsoredBadge}
        </span>
      </div>

      <div className="p-4">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm text-muted">
            <span className="text-xl" aria-hidden>
              {agentEmoji(approval.agentId)}
            </span>
            <span className="font-medium text-white">{approval.agentName}</span>
            <span>·</span>
            <span>{timeAgo(approval.createdAt, t)}</span>
          </div>
          <span className="flex items-center gap-1.5 whitespace-nowrap text-xs text-muted">
            <span className={`h-2 w-2 rounded-full ${priorityDot[approval.priority] ?? 'bg-muted'}`} />
            {t.priority[approval.priority]}
          </span>
        </div>

        <p className="mb-3 text-base text-white">{approval.action}</p>

        <div className="mb-4 rounded-md border border-white/5 bg-navy/60 p-3">
          <p className="text-xs uppercase tracking-wide text-muted">{t.advertiser}</p>
          <p className="mt-0.5 text-sm font-semibold text-warning">{sponsor?.name ?? t.noData}</p>
          {sponsor?.offer && <p className="mt-2 text-sm text-white">{sponsor.offer}</p>}
          <p className="mt-2 text-xs text-muted">
            {t.publishedIn}{' '}
            <span className="font-mono text-accent">
              {sponsor?.publisher ?? t.unknownDomain}
            </span>
          </p>
        </div>

        {showDetail && (
          <dl className="mb-4 grid grid-cols-2 gap-x-4 gap-y-2 rounded-md border border-white/5 bg-navy/40 p-3 text-xs">
            <dt className="text-muted">{t.categoryLabel}</dt>
            <dd className="text-white">{t.category[approval.category]}</dd>
            <dt className="text-muted">{t.received}</dt>
            <dd className="text-white">{formatTime(approval.createdAt, lang)}</dd>
            <dt className="text-muted">{t.agent}</dt>
            <dd className="text-white">{approval.agentId}</dd>
            <dt className="text-muted">{t.score}</dt>
            <dd className="text-white">
              {typeof approval.metadata?.score === 'number' ? `${approval.metadata.score}/100` : '—'}
            </dd>
            <dt className="text-muted">{t.signals}</dt>
            <dd className="text-white">
              {Array.isArray(approval.metadata?.signals)
                ? (approval.metadata?.signals as string[]).join(', ')
                : '—'}
            </dd>
            <dt className="text-muted">{t.id}</dt>
            <dd className="truncate font-mono text-white">{approval.id}</dd>
          </dl>
        )}

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setShowDetail((value) => !value);
              if (sponsor?.url) window.open(sponsor.url, '_blank', 'noopener,noreferrer');
            }}
            className="rounded-md border border-white/10 px-3 py-2 text-sm text-white hover:border-accent/40 hover:text-accent"
          >
            🔍 {t.viewOffer}
          </button>
          <button
            onClick={() => onApprove(approval.id)}
            className="rounded-md border border-success/40 bg-success/15 px-3 py-2 text-sm font-medium text-success hover:bg-success/25"
          >
            ✅ {t.acceptAndRun}
          </button>
          <button
            onClick={() => onReject(approval.id)}
            className="rounded-md border border-danger/40 bg-danger/15 px-3 py-2 text-sm font-medium text-danger hover:bg-danger/25"
          >
            ❌ {t.reject}
          </button>
        </div>
      </div>
    </article>
  );
}
