import Dexie, { type Table } from 'dexie';
import {
  SCHEMA_VERSION,
  type GameLogEntry,
  type SyncOutboxOp,
  type SyncRecordType,
  type UserPilotingMeta,
} from '../schema/deckSchema';

export interface MetaRow {
  key: string;
  value: string;
}

class SpellbookDatabase extends Dexie {
  pilotingMeta!: Table<UserPilotingMeta, string>;
  gameLogs!: Table<GameLogEntry, string>;
  syncOutbox!: Table<SyncOutboxOp, string>;
  meta!: Table<MetaRow, string>;

  constructor(name = 'spellbook-pilot-db') {
    super(name);
    this.version(SCHEMA_VERSION).stores({
      pilotingMeta: 'deckId, updatedAt',
      gameLogs: 'id, deckId, playedAt, updatedAt',
      syncOutbox: 'opId, recordKey, status, createdAt',
      meta: 'key',
    });
  }
}

export const db = new SpellbookDatabase();

export function createUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    throw new Error('Secure cryptographic RNG (crypto.getRandomValues) is unavailable.');
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export async function getOrCreateDeviceId(database: SpellbookDatabase = db): Promise<string> {
  return database.transaction('rw', database.meta, async () => {
    const row = await database.meta.get('deviceId');
    if (row?.value) return row.value;
    const id = createUuid();
    await database.meta.put({ key: 'deviceId', value: id });
    await database.meta.put({ key: 'schemaVersion', value: String(SCHEMA_VERSION) });
    return id;
  });
}

export type PersistenceStatus = 'granted' | 'denied' | 'unsupported';

export async function ensureStoragePersistence(database: SpellbookDatabase = db): Promise<PersistenceStatus> {
  let status: PersistenceStatus = 'unsupported';
  try {
    if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.persist === 'function') {
      const persisted = await navigator.storage.persisted?.();
      if (persisted) {
        status = 'granted';
      } else {
        status = (await navigator.storage.persist()) ? 'granted' : 'denied';
      }
    }
  } catch {
    status = 'denied';
  }
  await database.meta.put({ key: 'storagePersisted', value: status });
  return status;
}

export async function checkSchemaCompatibility(database: SpellbookDatabase = db): Promise<{
  ok: boolean;
  storedVersion: number | null;
  appVersion: number;
}> {
  const row = await database.meta.get('schemaVersion');
  const storedVersion = row?.value ? parseInt(row.value, 10) : null;
  if (storedVersion !== null && storedVersion > SCHEMA_VERSION) {
    return { ok: false, storedVersion, appVersion: SCHEMA_VERSION };
  }
  await database.meta.put({ key: 'schemaVersion', value: String(SCHEMA_VERSION) });
  return { ok: true, storedVersion, appVersion: SCHEMA_VERSION };
}

async function enqueueOutboxOp(
  database: SpellbookDatabase,
  recordKey: string,
  recordType: SyncRecordType,
  payload: Record<string, unknown>,
  deleted: boolean,
  baseRevision: number | null,
): Promise<void> {
  await database.syncOutbox.put({
    opId: createUuid(),
    recordKey,
    recordType,
    payload,
    deleted,
    baseRevision,
    createdAt: new Date().toISOString(),
    status: 'pending',
  });
}

export function defaultPilotingMeta(deckId: string): UserPilotingMeta {
  return {
    deckId,
    personalNotes: '',
    customBestCards: [],
    customTurnReminders: [],
    appliedUpgradeKeys: [],
    previewUpgradesEnabled: false,
    revision: null,
    updatedAt: new Date().toISOString(),
  };
}

export async function savePilotingMeta(
  meta: UserPilotingMeta,
  database: SpellbookDatabase = db,
): Promise<UserPilotingMeta> {
  const updated: UserPilotingMeta = {
    ...meta,
    updatedAt: new Date().toISOString(),
  };
  await database.transaction('rw', database.pilotingMeta, database.syncOutbox, async () => {
    await database.pilotingMeta.put(updated);
    await enqueueOutboxOp(
      database,
      `meta:${updated.deckId}`,
      'piloting_meta',
      updated as unknown as Record<string, unknown>,
      false,
      updated.revision,
    );
  });
  return updated;
}

export async function saveGameLog(
  entry: Omit<GameLogEntry, 'id' | 'deleted' | 'revision' | 'updatedAt'> & { id?: string; revision?: number | null },
  database: SpellbookDatabase = db,
): Promise<GameLogEntry> {
  const saved: GameLogEntry = {
    id: entry.id ?? createUuid(),
    deckId: entry.deckId,
    playedAt: entry.playedAt,
    result: entry.result,
    opponents: entry.opponents,
    turnCount: entry.turnCount,
    mvpCard: entry.mvpCard,
    notes: entry.notes,
    deleted: false,
    revision: entry.revision ?? null,
    updatedAt: new Date().toISOString(),
  };
  await database.transaction('rw', database.gameLogs, database.syncOutbox, async () => {
    await database.gameLogs.put(saved);
    await enqueueOutboxOp(
      database,
      `log:${saved.id}`,
      'game_log',
      saved as unknown as Record<string, unknown>,
      false,
      saved.revision,
    );
  });
  return saved;
}

export async function deleteGameLog(id: string, database: SpellbookDatabase = db): Promise<void> {
  await database.transaction('rw', database.gameLogs, database.syncOutbox, async () => {
    const existing = await database.gameLogs.get(id);
    if (!existing) return;
    const tombstone: GameLogEntry = {
      ...existing,
      deleted: true,
      updatedAt: new Date().toISOString(),
    };
    await database.gameLogs.put(tombstone);
    await enqueueOutboxOp(
      database,
      `log:${id}`,
      'game_log',
      tombstone as unknown as Record<string, unknown>,
      true,
      existing.revision,
    );
  });
}

export type { SpellbookDatabase };
