import React, { useEffect, useRef, useState } from 'react';
import { Cloud, Database, Download, HardDrive, RefreshCw, Upload, X } from 'lucide-react';
import { downloadBackupJson, parseAndValidateBackup, restoreBackupBundle } from '../db/backup';
import type { PersistenceStatus } from '../db/database';
import { SCHEMA_VERSION } from '../schema/deckSchema';
import type { SyncAdapter, SyncStatus } from '../sync/adapter';

interface BackupDialogProps {
  open: boolean;
  persistenceStatus: PersistenceStatus;
  scryfallGeneratedAt: string;
  syncAdapter: SyncAdapter;
  onDataRestored: () => Promise<void>;
  onClose: () => void;
}

export const BackupDialog: React.FC<BackupDialogProps> = ({
  open,
  persistenceStatus,
  scryfallGeneratedAt,
  syncAdapter,
  onDataRestored,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus | null>(null);
  const [replaceOnRestore, setReplaceOnRestore] = useState(false);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
      void syncAdapter.getStatus().then(setSyncStatus);
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open, syncAdapter]);

  const handleExport = async () => {
    try {
      const filename = await downloadBackupJson();
      setStatusMessage(`Exported backup: ${filename}`);
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Export failed.');
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const bundle = parseAndValidateBackup(text);
      const res = await restoreBackupBundle(bundle, { replace: replaceOnRestore });
      await onDataRestored();
      setStatusMessage(`Restored ${res.metaRestored} deck settings and ${res.logsRestored} game logs.`);
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Restore failed.');
    } finally {
      e.target.value = '';
    }
  };

  const handleSync = async () => {
    const res = await syncAdapter.syncNow();
    setStatusMessage(
      res.message || `Sync complete: pushed ${res.pushed}, pulled ${res.pulled}, conflicts ${res.conflicts}.`,
    );
    setSyncStatus(await syncAdapter.getStatus());
    if (res.pulled > 0) {
      await onDataRestored();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="mtg-dialog max-h-[90dvh] overflow-y-auto"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label="Backup and sync settings"
    >
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold text-gold-400">Backup & Sync</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 bg-panel p-2 text-slate-300 hover:text-white"
            aria-label="Close backup dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="rounded-lg border border-slate-800 bg-obsidian/70 p-3 text-xs space-y-1.5">
          <div className="flex items-center gap-2 text-slate-200">
            <HardDrive className="h-4 w-4 text-gold-400" />
            <span>
              Offline storage persistence:{' '}
              <strong
                className={
                  persistenceStatus === 'granted'
                    ? 'text-emerald-300'
                    : persistenceStatus === 'denied'
                      ? 'text-amber-300'
                      : 'text-slate-300'
                }
              >
                {persistenceStatus}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Database className="h-4 w-4" />
            <span>
              Schema v{SCHEMA_VERSION}, Scryfall snapshot {new Date(scryfallGeneratedAt).toLocaleDateString()}
            </span>
          </div>
          {persistenceStatus === 'denied' && (
            <p className="text-amber-200">
              Your browser did not grant persistent storage. Export a JSON backup periodically so Android storage cleanup cannot wipe notes or game logs.
            </p>
          )}
        </div>

        {/* Export / Restore */}
        <div className="space-y-2.5 rounded-lg border border-slate-800 bg-panel/60 p-3.5">
          <button
            type="button"
            onClick={handleExport}
            className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-gold-500/50 bg-gold-500/20 px-4 py-2 text-sm font-semibold text-gold-400 hover:bg-gold-500/30"
          >
            <Download className="h-4 w-4 shrink-0" />
            Download backup JSON
          </button>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={replaceOnRestore}
              onChange={(e) => setReplaceOnRestore(e.target.checked)}
              className="h-3.5 w-3.5 rounded accent-gold-500"
            />
            Replace existing local data on restore (unchecked = merge)
          </label>

          <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-700 bg-obsidian px-4 py-2 text-xs font-medium text-slate-200 hover:border-sky-500/50">
            <Upload className="h-3.5 w-3.5" />
            Restore from Backup JSON
            <input type="file" accept="application/json,.json" onChange={handleImport} className="hidden" />
          </label>
        </div>

        {/* Sync Status */}
        <div className="rounded-lg border border-slate-800 bg-obsidian/70 p-3.5 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-semibold text-slate-200">
              <Cloud className="h-4 w-4 text-sky-400" />
              Cloud Sync ({syncStatus?.mode ?? syncAdapter.mode})
            </span>
            <span className="text-slate-400">
              Pending: <span className="font-mono tabular-nums">{syncStatus?.pendingOps ?? 0}</span>
            </span>
          </div>
          <p className="text-slate-400">
            {syncStatus?.message ||
              (syncStatus?.signedInEmail
                ? `Signed in as ${syncStatus.signedInEmail}`
                : 'Enable VITE_ENABLE_SUPABASE_SYNC in Stage 2 after creating your Supabase project.')}
          </p>
          {syncAdapter.mode === 'supabase' && (
            <button
              type="button"
              onClick={handleSync}
              className="inline-flex items-center gap-1.5 rounded-md border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-sky-300 hover:bg-sky-500/25"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Sync Now
            </button>
          )}
        </div>

        {statusMessage && (
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-3 py-2 text-xs text-emerald-200">
            {statusMessage}
          </div>
        )}
      </div>
    </dialog>
  );
};
