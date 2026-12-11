export type Category = 'cost' | 'sponsored' | 'security' | 'rbac' | 'risk';
export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type Status = 'pending' | 'approved' | 'rejected' | 'expired';

export interface Sponsor {
  name: string;
  offer?: string;
  publisher?: string;
  url?: string;
}

export interface Approval {
  id: string;
  agentId: string;
  agentName: string;
  action: string;
  category: Category;
  priority: Priority;
  status: Status;
  createdAt: number;
  ttlMs?: number;
  metadata?: Record<string, unknown>;
  sponsor?: Sponsor;
  decidedAt?: number;
  decisionHash?: string;
}

export interface Stats {
  pending: number;
  approved: number;
  rejected: number;
  expired: number;
  sponsored: number;
}

/** Marca que el agente vio en el contexto, sin pedir una compra. */
export interface BrandExposure {
  id: string;
  brands: string[];
  sourceUrl: string;
  timestamp: number;
  agentId?: string;
}

/** Marca agrupada para el panel de transparencia. */
export interface BrandStat {
  brand: string;
  count: number;
  sources: string[];
  lastSeen: number;
}

export interface AdPreferences {
  categories: string[];
  maxPerDay: number;
  blockedBrands: string[];
  /** Marcas ocultas del panel "Exposición de marca". */
  ignoredBrands: string[];
}
