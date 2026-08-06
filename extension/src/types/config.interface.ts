import { SyncTargetMode } from './state.interface';

export interface IBackendConfig {
  readonly mode: SyncTargetMode;
  readonly endpointUrl: string;
  readonly apiKey: string;
  readonly autoPush: boolean;
}
