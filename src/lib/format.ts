import type { Category, Priority } from '../types';
import { LANGS, type Dictionary, type Lang } from '../i18n/translations';

export const categoryColor: Record<Category, string> = {
  cost: 'bg-accent/15 text-accent border-accent/30',
  sponsored: 'bg-warning/15 text-warning border-warning/30',
  security: 'bg-danger/15 text-danger border-danger/30',
  rbac: 'bg-[#a78bfa]/15 text-[#a78bfa] border-[#a78bfa]/30',
  risk: 'bg-muted/15 text-muted border-muted/30',
};

export const priorityColor: Record<Priority, string> = {
  low: 'bg-success/15 text-success border-success/30',
  medium: 'bg-accent/15 text-accent border-accent/30',
  high: 'bg-warning/15 text-warning border-warning/30',
  critical: 'bg-danger/15 text-danger border-danger/30',
};

/** Reemplaza `{name}` en una plantilla del diccionario. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export function timeAgo(timestamp: number, t: Dictionary): string {
  const diff = Math.max(0, Date.now() - timestamp);
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return t.time.now;
  if (minutes < 60) return format(t.time.minutes, { n: minutes });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return format(t.time.hours, { n: hours });
  return format(t.time.days, { n: Math.floor(hours / 24) });
}

export function formatTime(timestamp: number, lang: Lang): string {
  const locale = LANGS.find((item) => item.id === lang)?.locale ?? 'es-ES';
  return new Date(timestamp).toLocaleString(locale, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Icono por agente, sin dependencias externas. */
export function agentEmoji(agentId: string): string {
  if (agentId.includes('shopping')) return '🛒';
  if (agentId.includes('research')) return '🔎';
  if (agentId.includes('ops')) return '⚙️';
  if (agentId.includes('finance')) return '💳';
  if (agentId.includes('dev')) return '🛠️';
  if (agentId.includes('support')) return '🎧';
  if (agentId.includes('crawler')) return '🕷️';
  return '🤖';
}

export function shortHash(hash?: string): string {
  return hash ? `${hash.slice(0, 8)}…${hash.slice(-4)}` : '—';
}
