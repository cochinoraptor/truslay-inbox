import { useEffect, useMemo, useState } from 'react';
import { SettingsIcon } from './components/Icons';
import { ApprovalCard } from './components/ApprovalCard';
import { AdHistory } from './components/AdHistory';
import {
  AdPreferencesModal,
  loadPreferences,
  savePreferences,
} from './components/AdPreferences';
import { BrandExposureFeed, groupByBrand } from './components/BrandExposureFeed';
import { FirewallUpsell } from './components/FirewallUpsell';
import { HowItWorks } from './components/HowItWorks';
import { LangSwitch } from './components/LangSwitch';
import { TruslayMark } from './components/TruslayMark';
import { useI18n } from './i18n/LanguageContext';
import { decide, fetchSnapshot } from './lib/api';
import { mockExposures, mockPending, mockResolved } from './data/mockApprovals';
import { categoryColor, format, timeAgo } from './lib/format';
import type { AdPreferences, Approval, BrandExposure, Category, Stats } from './types';

type Filter = 'all' | Category;
type View = 'approvals' | 'exposure';

const FILTERS: { id: Filter; icon: string }[] = [
  { id: 'all', icon: '📥' },
  { id: 'cost', icon: '💳' },
  { id: 'sponsored', icon: '🏷️' },
  { id: 'security', icon: '🛡️' },
  { id: 'rbac', icon: '👥' },
  { id: 'risk', icon: '⚠️' },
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
  const { t } = useI18n();
  const [pending, setPending] = useState<Approval[]>(mockPending);
  const [resolved, setResolved] = useState<Approval[]>(mockResolved);
  const [exposures, setExposures] = useState<BrandExposure[]>(mockExposures);
  const [view, setView] = useState<View>('approvals');
  const [filter, setFilter] = useState<Filter>('all');
  const [online, setOnline] = useState(false);
  const [lastSync, setLastSync] = useState<number>(Date.now());
  const [preferences, setPreferences] = useState<AdPreferences>(loadPreferences);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [howOpen, setHowOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const sync = async () => {
      try {
        const snapshot = await fetchSnapshot(controller.signal);
        setPending(snapshot.pending);
        setResolved(snapshot.resolved);
        setExposures(snapshot.exposures);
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

  const ignoredBrands = preferences.ignoredBrands;
  const exposureStats = useMemo(() => groupByBrand(exposures), [exposures]);
  const ignoredSet = useMemo(
    () => new Set(ignoredBrands.map((brand) => brand.trim().toLowerCase())),
    [ignoredBrands],
  );
  const visibleBrands = exposureStats.filter(
    (item) => !ignoredSet.has(item.brand.toLowerCase()),
  );
  const totalMentions = visibleBrands.reduce((sum, item) => sum + item.count, 0);
  const totalSources = new Set(
    exposures
      .filter((item) => item.brands.some((brand) => !ignoredSet.has(brand.toLowerCase())))
      .map((item) => item.sourceUrl),
  ).size;

  const filterLabel = (id: Filter) => (id === 'all' ? t.all : t.category[id]);

  const resolveLocally = (id: string, status: 'approved' | 'rejected') => {
    const target = pending.find((item) => item.id === id);
    if (!target) return;
    const decided: Approval = { ...target, status, decidedAt: Date.now() };
    setPending((current) => current.filter((item) => item.id !== id));
    setResolved((current) => [decided, ...current]);
    setNotice(
      format(status === 'approved' ? t.notices.approved : t.notices.rejected, {
        action: target.action,
      }),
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
    setNotice(t.notices.preferencesSaved);
    setTimeout(() => setNotice(null), 4_000);
  };

  return (
    <div className="min-h-screen bg-navy text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-navy/80 backdrop-blur-md">
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-4 lg:px-6">
          <div className="flex min-w-[150px] flex-1 items-center gap-3">
            <TruslayMark className="h-9 w-9 shrink-0" title="Truslay" />
            <div className="min-w-0">
              <h1 className="truncate text-xs font-semibold uppercase tracking-[0.06em] text-white sm:text-lg sm:tracking-[0.16em]">
                Truslay <span className="text-accent">Inbox</span>
              </h1>
              <p className="hidden truncate text-[11px] text-muted sm:block">{t.tagline}</p>
            </div>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2 text-xs sm:gap-3">
            <span className="hidden items-center gap-1.5 whitespace-nowrap text-muted xl:flex">
              <span className={`h-2 w-2 rounded-full ${online ? 'bg-success' : 'bg-warning'}`} />
              {online ? t.serverOnline : t.demoMode}
            </span>
            <span className="hidden whitespace-nowrap text-muted 2xl:inline">
              {t.sync} {timeAgo(lastSync, t)}
            </span>
            <LangSwitch />
            <button
              onClick={() => setPrefsOpen(true)}
              aria-label={t.preferences}
              className="flex whitespace-nowrap items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-1.5 text-sm text-white transition-colors hover:border-accent/40 hover:text-accent sm:px-3"
            >
              <SettingsIcon size={14} />
              <span className="hidden sm:inline">{t.preferences}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="hidden w-60 shrink-0 border-r border-white/5 p-4 lg:block">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted">
            {t.views}
          </p>
          <nav className="mb-6 space-y-1">
            <button
              onClick={() => setView('approvals')}
              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                view === 'approvals'
                  ? 'bg-accent/10 text-accent'
                  : 'text-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <span aria-hidden>📥</span> {t.approvals}
              </span>
              <span className="rounded bg-white/5 px-1.5 text-xs">{pending.length}</span>
            </button>
            <button
              onClick={() => setView('exposure')}
              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                view === 'exposure'
                  ? 'bg-[#a78bfa]/10 text-[#a78bfa]'
                  : 'text-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <span aria-hidden>📢</span> {t.brandExposure}
              </span>
              <span className="rounded bg-white/5 px-1.5 text-xs">{exposures.length}</span>
            </button>
          </nav>

          {view === 'approvals' && (
            <>
              <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted">
                {t.filters}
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
                      {filterLabel(item.id)}
                    </span>
                    <span className="rounded bg-white/5 px-1.5 text-xs">{counts[item.id]}</span>
                  </button>
                ))}
              </nav>
            </>
          )}

          <div className="mt-6 rounded-md border border-white/5 bg-panel p-3 text-xs">
            <p className="mb-2 font-semibold text-white">{t.summary}</p>
            <dl className="space-y-1 text-muted">
              <div className="flex justify-between">
                <dt>{t.stats.pending}</dt>
                <dd className="text-white">{stats.pending}</dd>
              </div>
              <div className="flex justify-between">
                <dt>{t.stats.approved}</dt>
                <dd className="text-success">{stats.approved}</dd>
              </div>
              <div className="flex justify-between">
                <dt>{t.stats.rejected}</dt>
                <dd className="text-danger">{stats.rejected}</dd>
              </div>
              <div className="flex justify-between">
                <dt>{t.stats.expired}</dt>
                <dd className="text-warning">{stats.expired}</dd>
              </div>
              <div className="flex justify-between">
                <dt>{t.stats.brandsSeen}</dt>
                <dd className="text-[#a78bfa]">{visibleBrands.length}</dd>
              </div>
            </dl>
          </div>

          <p className="mt-6 px-2 text-xs leading-relaxed text-muted/70">{t.signatureNote}</p>

          <button
            onClick={() => setHowOpen(true)}
            className="mt-4 flex w-full items-center justify-between rounded-md border border-white/10 px-3 py-2 text-sm text-muted transition-colors hover:border-accent/40 hover:text-accent"
          >
            <span className="flex items-center gap-2">
              <span aria-hidden>❓</span> {t.howItWorks}
            </span>
            <span aria-hidden>→</span>
          </button>
        </aside>

        <main className="min-w-0 flex-1 p-4 lg:p-6">
          <div className="mb-5 flex flex-wrap items-center gap-2 lg:hidden">
            <button
              onClick={() => setView('approvals')}
              className={`rounded-md border px-3 py-1.5 text-xs ${
                view === 'approvals'
                  ? 'border-accent/40 bg-accent/10 text-accent'
                  : 'border-white/10 text-muted'
              }`}
            >
              📥 {t.approvals} ({pending.length})
            </button>
            <button
              onClick={() => setView('exposure')}
              className={`rounded-md border px-3 py-1.5 text-xs ${
                view === 'exposure'
                  ? 'border-[#a78bfa]/40 bg-[#a78bfa]/10 text-[#a78bfa]'
                  : 'border-white/10 text-muted'
              }`}
            >
              📢 {t.brandExposure} ({exposures.length})
            </button>
            <button
              onClick={() => setHowOpen(true)}
              className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              ❓ {t.howItWorks}
            </button>
          </div>

          {view === 'approvals' && (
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
                  {item.icon} {filterLabel(item.id)} ({counts[item.id]})
                </button>
              ))}
            </div>
          )}

          {view === 'approvals' ? (
            <>
              <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <StatCard label={t.stats.pending} value={stats.pending} accent="text-accent" />
                <StatCard
                  label={t.stats.sponsored}
                  value={stats.sponsored}
                  accent="text-warning"
                />
                <StatCard label={t.stats.approved} value={stats.approved} accent="text-success" />
                <StatCard label={t.stats.rejected} value={stats.rejected} accent="text-danger" />
              </div>

              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
                  {filter === 'all' ? t.inbox : t.category[filter]}
                  <span className="ml-2 text-white">{visible.length}</span>
                </h2>
                {filter !== 'all' && (
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs ${categoryColor[filter]}`}
                  >
                    {t.activeFilter}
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
                    <p className="mt-2 text-sm text-white">{t.emptyApprovalsTitle}</p>
                    <p className="mt-1 text-xs text-muted">{t.emptyApprovalsBody}</p>
                  </div>
                )}
              </div>

              <AdHistory approvals={acceptedAds} />
            </>
          ) : (
            <>
              <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <StatCard label={t.stats.brands} value={visibleBrands.length} accent="text-[#a78bfa]" />
                <StatCard label={t.stats.mentions} value={totalMentions} accent="text-[#a78bfa]" />
                <StatCard label={t.stats.sources} value={totalSources} accent="text-[#93a5ff]" />
                <StatCard label={t.stats.hidden} value={ignoredSet.size} accent="text-muted" />
              </div>

              <BrandExposureFeed
                exposures={exposures}
                ignoredBrands={ignoredBrands}
                onOpenPreferences={() => setPrefsOpen(true)}
              />
            </>
          )}

          <FirewallUpsell />
        </main>
      </div>

      <HowItWorks open={howOpen} onClose={() => setHowOpen(false)} />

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
