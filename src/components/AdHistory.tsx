import type { Approval } from '../types';
import { formatTime, shortHash } from '../lib/format';

interface Props {
  approvals: Approval[];
}

export function AdHistory({ approvals }: Props) {
  return (
    <section className="mt-8 rounded-lg border border-white/5 bg-panel">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
          🏷️ PUBLICIDAD ACEPTADA <span className="text-muted">(Historial)</span>
        </h2>
        <span className="rounded-md bg-warning/15 px-2 py-0.5 text-xs text-warning">
          {approvals.length}
        </span>
      </div>

      {approvals.length === 0 ? (
        <p className="px-4 py-6 text-sm text-muted">
          Todavía no has aceptado publicidad. Cuando aceptes una oferta, aparecerá aquí con su
          hash de decisión.
        </p>
      ) : (
        <ul className="divide-y divide-white/5">
          {approvals.map((approval) => (
            <li key={approval.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <span className="rounded-md bg-warning/15 px-2 py-0.5 text-xs font-medium text-warning">
                🏷️ Patrocinado
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-white">
                  {approval.sponsor?.name ?? 'Anunciante'} ·{' '}
                  <span className="font-mono text-xs text-accent">
                    {approval.sponsor?.publisher ?? '—'}
                  </span>
                </p>
                <p className="truncate text-xs text-muted">{approval.action}</p>
              </div>
              <div className="text-right text-xs text-muted">
                <p>{formatTime(approval.decidedAt ?? approval.createdAt)}</p>
                <p className="font-mono">{shortHash(approval.decisionHash)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
