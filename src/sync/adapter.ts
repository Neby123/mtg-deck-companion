export interface SyncStatus {
  mode: 'local-only' | 'supabase';
  signedInEmail: string | null;
  pendingOps: number;
  conflicts: number;
  lastSyncedAt: string | null;
  message?: string;
}

export interface SyncResult {
  pushed: number;
  pulled: number;
  conflicts: number;
  status: 'ok' | 'offline' | 'unauthenticated' | 'disabled' | 'error';
  message?: string;
}

export interface SyncAdapter {
  readonly mode: 'local-only' | 'supabase';
  getStatus(): Promise<SyncStatus>;
  sendMagicOtp?(email: string): Promise<void>;
  verifyOtp?(email: string, token: string): Promise<void>;
  signOut?(): Promise<void>;
  syncNow(): Promise<SyncResult>;
}
