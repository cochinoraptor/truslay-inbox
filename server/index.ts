/**
 * server/index.ts — puente local entre el SDK y la UI de la bandeja.
 *
 * Escucha en el puerto 3002 y sirve las aprobaciones que el SDK guarda en su
 * base SQLite local. Si el SDK no se puede cargar, usa un almacén en memoria
 * sembrado con los datos de ejemplo, para que la UI funcione igual.
 *
 * No hay cuentas, ni facturación, ni red externa: solo 127.0.0.1.
 */

import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import cors from 'cors';
import express from 'express';
import { mockExposures, mockPending, mockResolved } from '../src/data/mockApprovals.ts';
import type { Approval, BrandExposure, Stats } from '../src/types.ts';

const requestedPort = Number(process.env.PORT);
const PORT = Number.isInteger(requestedPort) && requestedPort > 0 ? requestedPort : 3002;
const DAY_MS = 86_400_000;

interface Bridge {
  readonly driver: string;
  submit(approval: unknown): Promise<string>;
  listPending(): Promise<Approval[]>;
  listResolved(): Promise<Approval[]>;
  listExposures(): Promise<BrandExposure[]>;
  logExposure(exposure: BrandExposure): void;
  approve(id: string): void;
  reject(id: string): void;
}

/** Intenta cargar la bandeja real del SDK (`TruslayInbox`). */
async function loadSdkBridge(): Promise<Bridge | null> {
  const sdkPath =
    process.env.TRUSLAY_SDK_INBOX ??
    resolve(process.cwd(), '..', 'WebMCPcss_V2', 'src', 'truslay', 'inbox.ts');
  if (!existsSync(sdkPath)) return null;

  try {
    const module = (await import(pathToFileURL(sdkPath).href)) as {
      TruslayInbox: new (config: Record<string, unknown>) => Bridge;
    };
    const inbox = new module.TruslayInbox({
      dbPath: process.env.TRUSLAY_INBOX_DB ?? join(tmpdir(), 'truslay-inbox.sqlite'),
      defaultTtlMs: DAY_MS,
    });

    const seeded = (await inbox.listPending()).length + (await inbox.listResolved()).length;
    if (seeded === 0) {
      for (const item of mockPending) {
        const id = await inbox.submit({ ...item, ttlMs: DAY_MS });
        void id;
      }
      for (const item of mockResolved) {
        const id = await inbox.submit({ ...item, ttlMs: DAY_MS });
        try {
          if (item.status === 'approved') inbox.approve(id);
          else if (item.status === 'rejected') inbox.reject(id);
        } catch {
          // Una semilla ya vencida no debe detener el arranque.
        }
      }
    }

    if ((await inbox.listExposures()).length === 0) {
      for (const item of mockExposures) inbox.logExposure(item);
    }
    return inbox;
  } catch (error) {
    console.warn('[inbox-server] SDK no disponible, uso memoria:', (error as Error).message);
    return null;
  }
}

/** Almacén de respaldo: los mismos datos, sin disco. */
function memoryBridge(): Bridge {
  let pending: Approval[] = mockPending.map((item) => ({ ...item }));
  let resolved: Approval[] = mockResolved.map((item) => ({ ...item }));
  let exposures: BrandExposure[] = mockExposures.map((item) => ({ ...item }));

  return {
    driver: 'memory',
    async listExposures() {
      return exposures;
    },
    logExposure(exposure: BrandExposure) {
      exposures = [{ ...exposure, id: exposure.id ?? `exp_${Date.now()}` }, ...exposures];
    },
    async submit(approval: unknown) {
      const record = approval as Approval;
      const id = record.id ?? `mem_${Date.now()}`;
      pending = [{ ...record, id, status: 'pending' }, ...pending];
      return id;
    },
    async listPending() {
      return pending;
    },
    async listResolved() {
      return resolved;
    },
    approve(id: string) {
      const target = pending.find((item) => item.id === id);
      if (!target) throw new Error(`not found: ${id}`);
      pending = pending.filter((item) => item.id !== id);
      resolved = [{ ...target, status: 'approved', decidedAt: Date.now() }, ...resolved];
    },
    reject(id: string) {
      const target = pending.find((item) => item.id === id);
      if (!target) throw new Error(`not found: ${id}`);
      pending = pending.filter((item) => item.id !== id);
      resolved = [{ ...target, status: 'rejected', decidedAt: Date.now() }, ...resolved];
    },
  };
}

function computeStats(pending: Approval[], resolved: Approval[]): Stats {
  return {
    pending: pending.length,
    approved: resolved.filter((item) => item.status === 'approved').length,
    rejected: resolved.filter((item) => item.status === 'rejected').length,
    expired: resolved.filter((item) => item.status === 'expired').length,
    sponsored: [...pending, ...resolved].filter((item) => item.category === 'sponsored').length,
  };
}

async function main(): Promise<void> {
  const app = express();
  app.use(cors({ origin: true }));
  app.use(express.json({ limit: '1mb' }));

  const sdk = await loadSdkBridge();
  const bridge = sdk ?? memoryBridge();

  app.get('/api/health', (_request, response) => {
    response.json({ ok: true, driver: bridge.driver });
  });

  app.get('/api/approvals/pending', async (_request, response) => {
    response.json(await bridge.listPending());
  });

  app.get('/api/approvals/resolved', async (_request, response) => {
    response.json(await bridge.listResolved());
  });

  app.get('/api/exposures', async (_request, response) => {
    response.json(await bridge.listExposures());
  });

  app.get('/api/stats', async (_request, response) => {
    const [pending, resolved] = await Promise.all([
      bridge.listPending(),
      bridge.listResolved(),
    ]);
    response.json(computeStats(pending, resolved));
  });

  app.post('/api/approvals/:id/approve', (request, response) => {
    try {
      bridge.approve(request.params.id);
      response.json({ ok: true, id: request.params.id, status: 'approved' });
    } catch (error) {
      response.status(409).json({ ok: false, error: (error as Error).message });
    }
  });

  app.post('/api/approvals/:id/reject', (request, response) => {
    try {
      bridge.reject(request.params.id);
      response.json({ ok: true, id: request.params.id, status: 'rejected' });
    } catch (error) {
      response.status(409).json({ ok: false, error: (error as Error).message });
    }
  });

  app.listen(PORT, '127.0.0.1', () => {
    console.log(`[inbox-server] http://localhost:${PORT}/api (driver: ${bridge.driver})`);
  });
}

void main();
