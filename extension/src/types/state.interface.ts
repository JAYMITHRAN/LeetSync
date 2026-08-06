export type SyncTargetMode = 'development' | 'backend';

export interface IExtensionState {
  readonly isEnabled: boolean;
  readonly autoSync: boolean;
  readonly debugMode: boolean;
  readonly syncTarget: SyncTargetMode;
  readonly lastSyncedTimestamp: number | null;
  readonly pendingQueueCount: number;
}
