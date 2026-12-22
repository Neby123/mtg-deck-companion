import { describe, expect, it } from 'vitest';
import {
  buildBackupBundle,
  parseAndValidateBackup,
  restoreBackupBundle,
} from './backup';
import {
  checkSchemaCompatibility,
  db,
  defaultPilotingMeta,
  deleteGameLog,
  saveGameLog,
  savePilotingMeta,
} from './database';

describe('Dexie persistence, outbox tombstones, and backup/restore round-trip', () => {
  it('persists piloting meta, game logs, tombstones, and restores cleanly after wipe', async () => {
    await db.delete();
    await db.open();

    const compat = await checkSchemaCompatibility(db);
    expect(compat.ok).toBe(true);

    await savePilotingMeta(
      {
        ...defaultPilotingMeta('alela'),
        personalNotes: 'Save Teferi Protection for wipes.',
        ratingsOverride: { overall: 9 },
        appliedUpgradeKeys: ['talion, the kindly lord'],
      },
      db,
    );

    const log1 = await saveGameLog(
      {
        deckId: 'alela',
        playedAt: '2026-12-22T20:00:00.000Z',
        result: 'win',
        opponents: 3,
        turnCount: 8,
        mvpCard: 'Alela, Artful Provocateur',
        notes: 'Closed with anthem + swarm.',
      },
      db,
    );

    const log2 = await saveGameLog(
      {
        deckId: 'kaalia',
        playedAt: '2026-12-22T21:00:00.000Z',
        result: 'loss',
        opponents: 3,
        notes: 'Mana screwed.',
      },
      db,
    );

    await deleteGameLog(log2.id, db);

    const outbox = await db.syncOutbox.toArray();
    expect(outbox.length).toBe(4);
    expect(outbox.some((op) => op.deleted === true && op.recordKey === `log:${log2.id}`)).toBe(true);

    const bundle = await buildBackupBundle(db);
    const json = JSON.stringify(bundle);
    const validated = parseAndValidateBackup(json);
    expect(validated.app).toBe('spellbook-pilot');
    expect(validated.pilotingMeta).toHaveLength(1);
    expect(validated.gameLogs).toHaveLength(2);

    // Wipe database completely and restore from exported JSON
    await db.pilotingMeta.clear();
    await db.gameLogs.clear();
    expect(await db.pilotingMeta.count()).toBe(0);

    const restored = await restoreBackupBundle(validated, { replace: true }, db);
    expect(restored).toEqual({ metaRestored: 1, logsRestored: 2 });

    const meta = await db.pilotingMeta.get('alela');
    expect(meta?.personalNotes).toBe('Save Teferi Protection for wipes.');
    expect(meta?.ratingsOverride?.overall).toBe(9);

    const rLog1 = await db.gameLogs.get(log1.id);
    const rLog2 = await db.gameLogs.get(log2.id);
    expect(rLog1?.deleted).toBe(false);
    expect(rLog2?.deleted).toBe(true);

    expect(() => parseAndValidateBackup('{"app":"other","schemaVersion":1}')).toThrow();
    expect(() => parseAndValidateBackup('{"app":"spellbook-pilot","schemaVersion":999,"pilotingMeta":[],"gameLogs":[]}')).toThrow();
  });
});
