import { LockIcon } from './Icons';

const FEATURES = [
  'ApprovalProof on Sui Blockchain',
  'SOX, GDPR, Dubai AI Sandbox Compliance',
  'Multi-agent Swarm Coordination',
  'SIEM Integration (Splunk, Datadog)',
];

export function FirewallUpsell() {
  return (
    <section className="mt-8 rounded-lg border border-accent/20 bg-gradient-to-br from-panel to-[#0d1230] p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-xl">
          <h2 className="text-lg font-semibold text-white">🔒 Upgrade to Truslay Firewall</h2>
          <p className="mt-1 text-sm text-muted">
            La bandeja es gratis y local. El firewall añade prueba criptográfica y cumplimiento
            para equipos.
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm text-muted/70"
                title="Disponible cuando termine la auditoría"
              >
                <LockIcon size={14} className="shrink-0 text-muted/50" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="https://truslay.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Coming Soon — Audit in Progress
        </a>
      </div>
    </section>
  );
}
