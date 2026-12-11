import { useState } from 'react';
import type { Approval } from '../types';
import { SponsoredCard } from './SponsoredCard';
import { useI18n } from '../i18n/LanguageContext';
import {
  agentEmoji,
  categoryColor,
  formatTime,
  priorityColor,
  timeAgo,
} from '../lib/format';

interface Props {
  approval: Approval;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export function ApprovalCard({ approval, onApprove, onReject }: Props) {
  const { lang, t } = useI18n();
  const [showDetail, setShowDetail] = useState(false);

  if (approval.category === 'sponsored') {
    return <SponsoredCard approval={approval} onApprove={onApprove} onReject={onReject} />;
  }

  return (
    <article className="rounded-lg border border-white/5 bg-panel p-4 transition-colors hover:border-accent/20">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
          <span className="text-xl" aria-hidden>
            {agentEmoji(approval.agentId)}
          </span>
          <span className="font-medium text-white">{approval.agentName}</span>
          <span className="text-muted">·</span>
          <span className="text-muted">{timeAgo(approval.createdAt, t)}</span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <span
            className={`rounded-md border px-2 py-0.5 text-xs ${priorityColor[approval.priority]}`}
          >
            {t.priority[approval.priority]}
          </span>
          <span
            className={`rounded-md border px-2 py-0.5 text-xs ${categoryColor[approval.category]}`}
          >
            {t.category[approval.category]}
          </span>
        </div>
      </div>

      <p className="mb-3 text-base text-white">{approval.action}</p>

      {showDetail && (
        <dl className="mb-3 grid grid-cols-2 gap-x-4 gap-y-2 rounded-md border border-white/5 bg-navy/50 p-3 text-xs">
          <dt className="text-muted">{t.received}</dt>
          <dd className="text-white">{formatTime(approval.createdAt, lang)}</dd>
          <dt className="text-muted">{t.agent}</dt>
          <dd className="text-white">{approval.agentId}</dd>
          <dt className="text-muted">{t.id}</dt>
          <dd className="truncate font-mono text-white">{approval.id}</dd>
          {Object.entries(approval.metadata ?? {}).map(([key, value]) => (
            <div key={key} className="contents">
              <dt className="text-muted">{key}</dt>
              <dd className="truncate text-white">
                {typeof value === 'object' ? JSON.stringify(value) : String(value)}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setShowDetail((value) => !value)}
          className="rounded-md border border-white/10 px-3 py-2 text-sm text-white hover:border-accent/40 hover:text-accent"
        >
          {t.detail}
        </button>
        <button
          onClick={() => onApprove(approval.id)}
          className="rounded-md border border-success/40 bg-success/15 px-3 py-2 text-sm font-medium text-success hover:bg-success/25"
        >
          {t.approve}
        </button>
        <button
          onClick={() => onReject(approval.id)}
          className="rounded-md border border-danger/40 bg-danger/15 px-3 py-2 text-sm font-medium text-danger hover:bg-danger/25"
        >
          {t.reject}
        </button>
      </div>
    </article>
  );
}
