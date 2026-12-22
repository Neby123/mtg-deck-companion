import {
  SCHEMA_VERSION,
  type BackupBundle,
  type BestCardEntry,
  type GameLogEntry,
  type UserPilotingMeta,
} from '../schema/deckSchema';
import { createUuid, db, getOrCreateDeviceId, type SpellbookDatabase } from './database';

export const LOCAL_MIRROR_KEY = 'spellbook-pilot:last-mirror';
const MAX_BACKUP_BYTES = 5 * 1024 * 1024;

export async function buildBackupBundle(database: SpellbookDatabase = db): Promise<BackupBundle> {
  const [deviceId, pilotingMeta, gameLogs] = await Promise.all([
    getOrCreateDeviceId(database),
    database.pilotingMeta.toArray(),
    database.gameLogs.toArray(),
  ]);
  return {
    app: 'spellbook-pilot',
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    deviceId,
    pilotingMeta,
    gameLogs,
  };
}

export function formatBackupFilename(exportedAt = new Date()): string {
  const stamp = exportedAt.toISOString().replace(/[:.]/g, '-');
  return `spellbook-pilot-backup-v${SCHEMA_VERSION}-${stamp}.json`;
}

export async function downloadBackupJson(database: SpellbookDatabase = db): Promise<string> {
  const bundle = await buildBackupBundle(database);
  const filename = formatBackupFilename(new Date(bundle.exportedAt));
  const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  await database.meta.put({ key: 'lastBackupAt', value: bundle.exportedAt });
  return filename;
}

export async function saveLocalMirrorSnapshot(database: SpellbookDatabase = db): Promise<void> {
  try {
    const bundle = await buildBackupBundle(database);
    const { deviceId: _omitDeviceId, ...portable } = bundle;
    void _omitDeviceId;
    localStorage.setItem(LOCAL_MIRROR_KEY, JSON.stringify(portable));
    await database.meta.put({ key: 'lastAutoMirrorAt', value: bundle.exportedAt });
  } catch {
    // Graceful no-op when localStorage quota is unavailable
  }
}

export function clearLocalMirrorSnapshot(): void {
  try {
    localStorage.removeItem(LOCAL_MIRROR_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

function isValidBestCard(item: unknown): item is BestCardEntry {
  if (!item || typeof item !== 'object') return false;
  const obj = item as Record<string, unknown>;
  return (
    typeof obj.cardName === 'string' &&
    typeof obj.why === 'string' &&
    ['MVP', 'Engine', 'Finisher', 'Utility'].includes(String(obj.tier))
  );
}

export function sanitizePilotingMeta(item: unknown): UserPilotingMeta | null {
  if (!item || typeof item !== 'object') return null;
  const m = item as Record<string, unknown>;
  if (typeof m.deckId !== 'string' || !m.deckId.trim()) return null;
  return {
    deckId: m.deckId.trim(),
    ratingsOverride:
      m.ratingsOverride && typeof m.ratingsOverride === 'object'
        ? (m.ratingsOverride as UserPilotingMeta['ratingsOverride'])
        : undefined,
    personalNotes: typeof m.personalNotes === 'string' ? m.personalNotes.slice(0, 10000) : '',
    customBestCards: Array.isArray(m.customBestCards) ? m.customBestCards.filter(isValidBestCard) : [],
    customTurnReminders: Array.isArray(m.customTurnReminders)
      ? m.customTurnReminders.filter((x): x is string => typeof x === 'string')
      : [],
    appliedUpgradeKeys: Array.isArray(m.appliedUpgradeKeys)
      ? m.appliedUpgradeKeys.filter((x): x is string => typeof x === 'string')
      : [],
    previewUpgradesEnabled: Boolean(m.previewUpgradesEnabled),
    revision: null,
    updatedAt: typeof m.updatedAt === 'string' ? m.updatedAt : new Date().toISOString(),
  };
}

export function sanitizeGameLog(item: unknown): GameLogEntry | null {
  if (!item || typeof item !== 'object') return null;
  const g = item as Record<string, unknown>;
  if (typeof g.id !== 'string' || typeof g.deckId !== 'string') return null;
  const result = g.result === 'win' || g.result === 'loss' || g.result === 'draw' ? g.result : 'loss';
  const opponents =
    typeof g.opponents === 'number' && Number.isFinite(g.opponents) && g.opponents >= 1
      ? Math.min(10, Math.floor(g.opponents))
      : 3;
  return {
    id: g.id,
    deckId: g.deckId,
    playedAt: typeof g.playedAt === 'string' ? g.playedAt : new Date().toISOString(),
    result,
    opponents,
    turnCount:
      typeof g.turnCount === 'number' && Number.isFinite(g.turnCount) ? Math.floor(g.turnCount) : undefined,
    mvpCard: typeof g.mvpCard === 'string' ? g.mvpCard.slice(0, 200) : undefined,
    notes: typeof g.notes === 'string' ? g.notes.slice(0, 10000) : '',
    deleted: Boolean(g.deleted),
    revision: null,
    updatedAt: typeof g.updatedAt === 'string' ? g.updatedAt : new Date().toISOString(),
  };
}

export function parseAndValidateBackup(rawJson: string): BackupBundle {
  const byteLen =
    typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(rawJson).byteLength : rawJson.length * 2;
  if (byteLen > MAX_BACKUP_BYTES) {
    throw new Error('Backup file exceeds maximum supported size (5 MB).');
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error('Backup file is not valid JSON.');
  }
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Backup file root must be a JSON object.');
  }
  const obj = parsed as Record<string, unknown>;
  if (obj.app !== 'spellbook-pilot') {
    throw new Error('Unrecognized backup format (expected app="spellbook-pilot").');
  }
  if (typeof obj.schemaVersion !== 'number' || obj.schemaVersion > SCHEMA_VERSION) {
    throw new Error(
      `Unsupported backup schema version (${String(obj.schemaVersion)}). Update Spellbook Pilot first.`,
    );
  }
  if (!Array.isArray(obj.pilotingMeta) || !Array.isArray(obj.gameLogs)) {
    throw new Error('Backup is missing pilotingMeta or gameLogs arrays.');
  }

  const pilotingMeta = obj.pilotingMeta.map(sanitizePilotingMeta).filter((x): x is UserPilotingMeta => x !== null);
  const gameLogs = obj.gameLogs.map(sanitizeGameLog).filter((x): x is GameLogEntry => x !== null);

  return {
    app: 'spellbook-pilot',
    schemaVersion: obj.schemaVersion,
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
    deviceId: typeof obj.deviceId === 'string' ? obj.deviceId : 'unknown',
    pilotingMeta,
    gameLogs,
  };
}

export async function restoreBackupBundle(
  bundle: BackupBundle,
  { replace = false }: { replace?: boolean } = {},
  database: SpellbookDatabase = db,
): Promise<{ metaRestored: number; logsRestored: number }> {
  const now = new Date().toISOString();
  await database.transaction(
    'rw',
    database.pilotingMeta,
    database.gameLogs,
    database.syncOutbox,
    database.meta,
    async () => {
      if (replace) {
        await database.pilotingMeta.clear();
        await database.gameLogs.clear();
        await database.syncOutbox.clear();
      }
      if (bundle.pilotingMeta.length > 0) {
        const sanitizedMeta = bundle.pilotingMeta.map((m) => ({ ...m, revision: null }));
        await database.pilotingMeta.bulkPut(sanitizedMeta);
        for (const m of sanitizedMeta) {
          await database.syncOutbox.put({
            opId: createUuid(),
            recordKey: `meta:${m.deckId}`,
            recordType: 'piloting_meta',
            payload: m as unknown as Record<string, unknown>,
            deleted: false,
            baseRevision: null,
            createdAt: now,
            status: 'pending',
          });
        }
      }
      if (bundle.gameLogs.length > 0) {
        const sanitizedLogs = bundle.gameLogs.map((g) => ({ ...g, revision: null }));
        await database.gameLogs.bulkPut(sanitizedLogs);
        for (const g of sanitizedLogs) {
          await database.syncOutbox.put({
            opId: createUuid(),
            recordKey: `log:${g.id}`,
            recordType: 'game_log',
            payload: g as unknown as Record<string, unknown>,
            deleted: Boolean(g.deleted),
            baseRevision: null,
            createdAt: now,
            status: 'pending',
          });
        }
      }
      await database.meta.put({ key: 'lastRestoredAt', value: now });
    },
  );
  return {
    metaRestored: bundle.pilotingMeta.length,
    logsRestored: bundle.gameLogs.length,
  };
}
