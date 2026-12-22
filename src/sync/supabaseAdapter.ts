import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { clearLocalMirrorSnapshot, sanitizeGameLog, sanitizePilotingMeta } from '../db/backup';
import { db, type SpellbookDatabase } from '../db/database';
import type { SyncAdapter, SyncResult, SyncStatus } from './adapter';

export class LocalOnlySyncAdapter implements SyncAdapter {
  readonly mode = 'local-only' as const;

  constructor(private readonly database: SpellbookDatabase = db) {}

  async getStatus(): Promise<SyncStatus> {
    const pendingOps = await this.database.syncOutbox.where('status').equals('pending').count();
    return {
      mode: 'local-only',
      signedInEmail: null,
      pendingOps,
      conflicts: 0,
      lastSyncedAt: null,
      message: 'Local-only mode active (all edits saved securely in IndexedDB on this device).',
    };
  }

  async syncNow(): Promise<SyncResult> {
    return {
      pushed: 0,
      pulled: 0,
      conflicts: 0,
      status: 'disabled',
      message: 'Cloud sync is disabled behind VITE_ENABLE_SUPABASE_SYNC feature flag.',
    };
  }
}

export class SupabaseSyncAdapter implements SyncAdapter {
  readonly mode = 'supabase' as const;
  private readonly client: SupabaseClient;
  private syncInFlight: Promise<SyncResult> | null = null;

  constructor(
    url: string,
    anonKey: string,
    private readonly database: SpellbookDatabase = db,
  ) {
    if (!url.startsWith('https://')) {
      throw new Error('VITE_SUPABASE_URL must use https:// for transport security.');
    }
    this.client = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }

  async getStatus(): Promise<SyncStatus> {
    const [pendingOps, conflicts, lastRow] = await Promise.all([
      this.database.syncOutbox.where('status').equals('pending').count(),
      this.database.syncOutbox.where('status').equals('conflict').count(),
      this.database.meta.get('lastSyncedAt'),
    ]);
    let email: string | null = null;
    try {
      const { data } = await this.client.auth.getUser();
      email = data.user?.email ?? null;
    } catch {
      email = null;
    }
    return {
      mode: 'supabase',
      signedInEmail: email,
      pendingOps,
      conflicts,
      lastSyncedAt: lastRow?.value ?? null,
    };
  }

  async sendMagicOtp(email: string): Promise<void> {
    const { error } = await this.client.auth.signInWithOtp({ email });
    if (error) throw new Error('Unable to send sign-in code. Check email address and connection.');
  }

  async verifyOtp(email: string, token: string): Promise<void> {
    const { error } = await this.client.auth.verifyOtp({ email, token, type: 'email' });
    if (error) throw new Error('Invalid or expired verification code.');
  }

  async signOut(): Promise<void> {
    clearLocalMirrorSnapshot();
    await this.database.transaction(
      'rw',
      this.database.syncOutbox,
      this.database.meta,
      async () => {
        await this.database.syncOutbox.clear();
        await this.database.meta.delete('lastSyncCursor');
        await this.database.meta.delete('lastSyncedAt');
        await this.database.meta.delete('syncOwnerUserId');
      },
    );
    await this.client.auth.signOut();
  }

  async syncNow(): Promise<SyncResult> {
    if (this.syncInFlight) {
      return this.syncInFlight;
    }
    this.syncInFlight = this.runSyncCycle().finally(() => {
      this.syncInFlight = null;
    });
    return this.syncInFlight;
  }

  private async runSyncCycle(): Promise<SyncResult> {
    let pushed = 0;
    let conflicts = 0;
    let pulled = 0;

    try {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        return {
          pushed: 0,
          pulled: 0,
          conflicts: 0,
          status: 'offline',
          message: 'Device is offline; local writes queued.',
        };
      }
      const { data: userData } = await this.client.auth.getUser();
      if (!userData.user) {
        return {
          pushed: 0,
          pulled: 0,
          conflicts: 0,
          status: 'unauthenticated',
          message: 'Sign in required to sync (local data stays usable).',
        };
      }

      // Guard against cross-account outbox/cursor reuse
      const ownerRow = await this.database.meta.get('syncOwnerUserId');
      if (ownerRow?.value && ownerRow.value !== userData.user.id) {
        return {
          pushed: 0,
          pulled: 0,
          conflicts: 0,
          status: 'error',
          message: 'Signed-in account differs from local sync owner; sign out or reset sync state first.',
        };
      }
      if (!ownerRow?.value) {
        await this.database.meta.put({ key: 'syncOwnerUserId', value: userData.user.id });
      }

      // 1. Push pending outbox ops idempotently with isolated per-op error handling
      const pending = await this.database.syncOutbox.where('status').equals('pending').sortBy('createdAt');
      const advancedBases = new Map<string, number>();
      for (const op of pending) {
        const effectiveBase = advancedBases.get(op.recordKey) ?? op.baseRevision;
        try {
          const { data, error } = await this.client.rpc('mtg_apply_sync_op', {
            p_op_id: op.opId,
            p_record_key: op.recordKey,
            p_record_type: op.recordType,
            p_payload: op.payload,
            p_deleted: op.deleted,
            p_base_revision: effectiveBase,
          });
          if (error) throw error;
          const row = Array.isArray(data) ? data[0] : data;
          if (!row) continue;

          if (row.status === 'conflict') {
            await this.database.syncOutbox.update(op.opId, {
              status: 'conflict',
              errorMessage: `Server revision ${row.new_revision} diverged from local base ${effectiveBase}.`,
            });
            conflicts += 1;
            continue;
          }

          // Combine outbox mark + local revision bump + chaining baseRevision on subsequent queued ops for same key
          const newRev = Number(row.new_revision);
          advancedBases.set(op.recordKey, newRev);
          await this.database.transaction(
            'rw',
            this.database.syncOutbox,
            this.database.pilotingMeta,
            this.database.gameLogs,
            async () => {
              await this.database.syncOutbox.update(op.opId, { status: 'synced' });
              const siblingOps = await this.database.syncOutbox
                .where('recordKey')
                .equals(op.recordKey)
                .and((s) => s.status === 'pending' && s.opId !== op.opId)
                .toArray();
              for (const sib of siblingOps) {
                await this.database.syncOutbox.update(sib.opId, { baseRevision: newRev });
              }
              if (op.recordType === 'piloting_meta') {
                const deckId = op.recordKey.replace(/^meta:/, '');
                const current = await this.database.pilotingMeta.get(deckId);
                if (current && current.updatedAt === (op.payload.updatedAt as string | undefined)) {
                  await this.database.pilotingMeta.update(deckId, { revision: newRev });
                }
              } else if (op.recordType === 'game_log') {
                const logId = op.recordKey.replace(/^log:/, '');
                const current = await this.database.gameLogs.get(logId);
                if (current && current.updatedAt === (op.payload.updatedAt as string | undefined)) {
                  await this.database.gameLogs.update(logId, { revision: newRev });
                }
              }
            },
          );
          pushed += 1;
        } catch {
          // Leave op pending for next retry without blocking remaining ops or pull phase
          await this.database.syncOutbox.update(op.opId, {
            errorMessage: 'Transient sync failure; will retry.',
          });
        }
      }

      // 2. Pull remote global revisions newer than local cursor (advance cursor only over contiguous applied rows)
      const cursorRow = await this.database.meta.get('lastSyncCursor');
      const cursor = cursorRow?.value ? Number(cursorRow.value) : 0;
      const { data: remoteRows, error: pullError } = await this.client
        .from('mtg_piloting_records')
        .select('record_key, record_type, payload, deleted, revision')
        .gt('revision', cursor)
        .order('revision', { ascending: true });
      if (pullError) throw pullError;

      let committedCursor = cursor;
      let canAdvanceCursor = true;
      await this.database.transaction(
        'rw',
        this.database.syncOutbox,
        this.database.pilotingMeta,
        this.database.gameLogs,
        this.database.meta,
        async () => {
          const unresolvedOps = await this.database.syncOutbox
            .where('status')
            .anyOf(['pending', 'conflict'])
            .toArray();
          const dirtyKeys = new Set(unresolvedOps.map((o) => o.recordKey));

          for (const r of remoteRows ?? []) {
            const rev = Number(r.revision);
            if (!Number.isFinite(rev)) {
              canAdvanceCursor = false;
              continue;
            }

            const rKey = String(r.record_key ?? '');
            if (dirtyKeys.has(rKey)) {
              canAdvanceCursor = false;
              conflicts += 1;
              continue;
            }

            let applied = false;
            if (r.record_type === 'piloting_meta') {
              if (r.deleted) {
                await this.database.pilotingMeta.delete(rKey.replace(/^meta:/, ''));
                applied = true;
              } else {
                const sanitized = sanitizePilotingMeta(r.payload);
                if (sanitized) {
                  await this.database.pilotingMeta.put({ ...sanitized, revision: rev });
                  applied = true;
                }
              }
            } else if (r.record_type === 'game_log') {
              const sanitized = sanitizeGameLog(r.payload);
              if (sanitized) {
                await this.database.gameLogs.put({ ...sanitized, deleted: Boolean(r.deleted), revision: rev });
                applied = true;
              }
            }

            if (applied) {
              pulled += 1;
              if (canAdvanceCursor && rev > committedCursor) {
                committedCursor = rev;
              }
            } else {
              canAdvanceCursor = false;
            }
          }

          await this.database.meta.put({ key: 'lastSyncCursor', value: String(committedCursor) });
          await this.database.meta.put({ key: 'lastSyncedAt', value: new Date().toISOString() });
        },
      );

      return { pushed, pulled, conflicts, status: 'ok' };
    } catch {
      return {
        pushed,
        pulled,
        conflicts,
        status: 'error',
        message: 'Sync failed; local data preserved safely on device.',
      };
    }
  }
}

export function createSyncAdapter(database: SpellbookDatabase = db): SyncAdapter {
  const enabled = import.meta.env.VITE_ENABLE_SUPABASE_SYNC === 'true';
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  if (enabled && url && anonKey && url.startsWith('https://')) {
    return new SupabaseSyncAdapter(url, anonKey, database);
  }
  return new LocalOnlySyncAdapter(database);
}
