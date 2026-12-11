import { useEffect, useMemo, useState } from 'react';
import { SettingsIcon } from './components/Icons';
import { ApprovalCard } from './components/ApprovalCard';
import { AdHistory } from './components/AdHistory';
import {
  AdPreferencesModal,
  loadPreferences,
  savePreferences,
} from './components/AdPreferences';
import { FirewallUpsell } from './components/FirewallUpsell';
import { decide, fetchSnapshot } from './lib/api';
import { mockPending, mockResolved } from './data/mockApprovals';
import {
  categoryColor,
  categoryLabel,
  timeAgo,
} from './lib/format';
import type { AdPreferences, Approval, Category, Stats } from './types';

type Filter = 'all' | Category;

const FILTERS: { id: Filter; label: string; icon: string }[] = [
  { id: 'all', label: 'Todas', icon: '📥' },
  { id: 'cost', label: 'Coste', icon: '💳' },
  { id: 'sponsored', label: 'Patrocinado', icon: '🏷️' },
  { id: 'security', label: 'Seguridad', icon: '🛡️' },
  { id: 'rbac', label: 'RBAC', icon: '👥' },
  { id: 'risk', label: 'Riesgo', icon: '⚠️' },
];

const POLL_MS = 5_000;

function countStats(pending: Approval[], resolved: Approval[]): Stats {
  return {
    pending: pending.length,
    approved: resolved.filter((item) => item.status === 'approved').length,
    rejected: resolved.filter((item) => item.status === 'rejected').length,
    expired: resolved.filter((item) => item.status === 'expired').length,
    sponsored: [...pending, ...resolved].filter((item) => item.category === 'sponsored').length,
  };
}

export default function App() {
  const [pending, setPending] = useState<Approval[]>(mockPending);
  const [resolved, setResolved] = useState<Approval[]>(mockResolved);
  const [filter, setFilter] = useState<Filter>('all');
  const [online, setOnline] = useState(false);
  const [lastSync, setLastSync] = useState<number>(Date.now());
  const [preferences, setPreferences] = useState<AdPreferences>(loadPreferences);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const sync = async () => {
      try {
        const snapshot = await fetchSnapshot(controller.signal);
        setPending(snapshot.pending);
        setResolved(snapshot.resolved);
        setOnline(true);
      } catch {
        setOnline(false);
      } finally {
        setLastSync(Date.now());
      }
    };

    void sync();
    const timer = setInterval(() => void sync(), POLL_MS);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, []);

  const stats = useMemo(() => countStats(pending, resolved), [pending, resolved]);

  const acceptedAds = useMemo(
    () =>
      resolved
        .filter((item) => item.category === 'sponsored' && item.status === 'approved')
        .sort((a, b) => (b.decidedAt ?? 0) - (a.decidedAt ?? 0)),
    [resolved],
  );

  const visible = useMemo(
    () => (filter === 'all' ? pending : pending.filter((item) => item.category === filter)),
    [pending, filter],
  );

  const counts = useMemo(() => {
    const result: Record<Filter, number> = {
      all: pending.length,
      cost: 0,
      sponsored: 0,
      security: 0,
      rbac: 0,
      risk: 0,
    };
    for (const item of pending) result[item.category] += 1;
    return result;
  }, [pending]);

  const resolveLocally = (id: string, status: 'approved' | 'rejected') => {
    const target = pending.find((item) => item.id === id);
    if (!target) return;
    const decided: Approval = { ...target, status, decidedAt: Date.now() };
    setPending((current) => current.filter((item) => item.id !== id));
    setResolved((current) => [decided, ...current]);
    setNotice(
      status === 'approved'
        ? `Aprobado: ${target.action}`
        : `Rechazado: ${target.action}`,
    );
    setTimeout(() => setNotice(null), 4_000);
  };

  const handleDecision = async (id: string, action: 'approve' | 'reject') => {
    const status = action === 'approve' ? 'approved' : 'rejected';
    resolveLocally(id, status);
    if (online) {
      try {
        await decide(id, action);
      } catch {
        setOnline(false);
      }
    }
  };

  const handleSavePreferences = (next: AdPreferences) => {
    setPreferences(next);
    savePreferences(next);
    setPrefsOpen(false);
    setNotice('Preferencias de publicidad guardadas');
    setTimeout(() => setNotice(null), 4_000);
  };

  return (
    <div className="min-h-screen bg-navy text-white">
      <header className="sticky top-0 z-20 border-b border-white/5 bg-navy/95 backdrop-blur">
        <div className="flex h-16 items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl" aria-hidden>
              🛡️
            </span>
            <div>
              <h1 className="text-lg font-semibold tracking-wide text-accent">TRUSLAY INBOX</h1>
              <p className="text-xs text-muted">Aprobaciones de agentes · 100% gratis y local</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden items-center gap-1.5 text-muted sm:flex">
              <span
                className={`h-2 w-2 rounded-full ${online ? 'bg-success' : 'bg-warning'}`}
              />
              {online ? 'Servidor local conectado' : 'Modo demo (datos de ejemplo)'}
            </span>
            <span className="hidden text-muted md:inline">Sync {timeAgo(lastSync)}</span>
            <button
              onClick={() => setPrefsOpen(true)}
              className="flex items-center gap-1.5 rounded-md border border-white/10 px-3 py-1.5 text-sm text-white hover:border-accent/40 hover:text-accent"
            >
              <SettingsIcon size={14} /> Preferencias
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="hidden w-56 shrink-0 border-r border-white/5 p-4 lg:block">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted">
            Filtros
          </p>
          <nav className="space-y-1">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                  filter === item.id
                    ? 'bg-accent/10 text-accent'
                    : 'text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span aria-hidden>{item.icon}</span>
                  {item.label}
                </span>
                <span className="rounded bg-white/5 px-1.5 text-xs">{counts[item.id]}</span>
              </button>
            ))}
          </nav>

          <div className="mt-6 rounded-md border border-white/5 bg-panel p-3 text-xs">
            <p className="mb-2 font-semibold text-white">Resumen</p>
            <dl className="space-y-1 text-muted">
              <div className="flex justify-between">
                <dt>Pendientes</dt>
                <dd className="text-white">{stats.pending}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Aprobadas</dt>
                <dd className="text-success">{stats.approved}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Rechazadas</dt>
                <dd className="text-danger">{stats.rejected}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Caducadas</dt>
                <dd className="text-warning">{stats.expired}</dd>
              </div>
            </dl>
          </div>

          <p className="mt-6 px-2 text-xs leading-relaxed text-muted/70">
            Cada decisión se firma con SHA-256 en tu equipo. No hay cuentas ni facturación.
          </p>
        </aside>

        <main className="min-w-0 flex-1 p-4 lg:p-6">
          <div className="mb-5 flex flex-wrap items-center gap-2 lg:hidden">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-md border px-3 py-1.5 text-xs ${
                  filter === item.id
                    ? 'border-accent/40 bg-accent/10 text-accent'
                    : 'border-white/10 text-muted'
                }`}
              >
                {item.icon} {item.label} ({counts[item.id]})
              </button>
            ))}
          </div>

          <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard label="Pendientes" value={stats.pending} accent="text-accent" />
            <StatCard label="Patrocinados" value={stats.sponsored} accent="text-warning" />
            <StatCard label="Aprobadas" value={stats.approved} accent="text-success" />
            <StatCard label="Rechazadas" value={stats.rejected} accent="text-danger" />
          </div>

          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
              {filter === 'all' ? 'Bandeja de entrada' : categoryLabel[filter]}
              <span className="ml-2 text-white">{visible.length}</span>
            </h2>
            {filter !== 'all' && (
              <span
                className={`rounded-md border px-2 py-0.5 text-xs ${categoryColor[filter]}`}
              >
                Filtro activo
              </span>
            )}
          </div>

          <div className="space-y-3">
            {visible.map((approval) => (
              <ApprovalCard
                key={approval.id}
                approval={approval}
                onApprove={(id) => void handleDecision(id, 'approve')}
                onReject={(id) => void handleDecision(id, 'reject')}
              />
            ))}
            {visible.length === 0 && (
              <div className="rounded-lg border border-dashed border-white/10 bg-panel/50 p-10 text-center">
                <p className="text-3xl" aria-hidden>
                  ✅
                </p>
                <p className="mt-2 text-sm text-white">No hay aprobaciones pendientes</p>
                <p className="mt-1 text-xs text-muted">
                  Tu agente espera aquí cuando necesita permiso.
                </p>
              </div>
            )}
          </div>

          <AdHistory approvals={acceptedAds} />
          <FirewallUpsell />
        </main>
      </div>

      <AdPreferencesModal
        open={prefsOpen}
        preferences={preferences}
        onSave={handleSavePreferences}
        onClose={() => setPrefsOpen(false)}
      />

      {notice && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-md border border-accent/30 bg-panel px-4 py-2 text-sm text-white shadow-xl">
          {notice}
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent: string;
}) {
  return (
    <div className="rounded-lg border border-white/5 bg-panel px-4 py-3">
      <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
      <p className={`mt-1 text-2xl font-semibold ${accent}`}>{value}</p>
    </div>
  );
}
