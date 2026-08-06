import { IExtensionState } from './state.interface';
import { IBackendConfig } from './config.interface';
import { ISubmissionPayload } from './payload.interface';

export interface IStorage {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  clear(): Promise<void>;
  getState(): Promise<IExtensionState>;
  saveState(state: Partial<IExtensionState>): Promise<void>;
  getBackendConfig(): Promise<IBackendConfig>;
  saveBackendConfig(config: Partial<IBackendConfig>): Promise<void>;
  storePayload(payload: ISubmissionPayload): Promise<void>;
}
