import { IExtensionState } from '../types/state.interface';
import { IBackendConfig } from '../types/config.interface';

export const STORAGE_KEYS = {
  EXTENSION_STATE: 'leetsync_extension_state',
  BACKEND_CONFIG: 'leetsync_backend_config',
  SUBMISSION_PAYLOADS: 'leetsync_payloads_queue',
} as const;

export const DEFAULT_EXTENSION_STATE: Readonly<IExtensionState> = {
  isEnabled: true,
  autoSync: true,
  debugMode: false,
  syncTarget: 'development',
  lastSyncedTimestamp: null,
  pendingQueueCount: 0,
};

export const DEFAULT_BACKEND_CONFIG: Readonly<IBackendConfig> = {
  mode: 'development',
  endpointUrl: 'http://localhost:9422/api/sync',
  apiKey: '',
  autoPush: true,
};

export const APP_INFO = {
  NAME: 'LeetSync',
  VERSION: '1.0.0',
  LEETCODE_HOSTS: ['leetcode.com', 'leetcode.cn'],
} as const;
