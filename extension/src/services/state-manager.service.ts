import { IExtensionState, SyncTargetMode } from '../types/state.interface';
import { StorageService } from '../storage/storage.abstraction';
import { LoggerService } from '../logger/logger.service';

export class StateManagerService {
  private static instance: StateManagerService | null = null;
  private readonly storage: StorageService;
  private readonly logger: LoggerService;

  private constructor() {
    this.storage = StorageService.getInstance();
    this.logger = LoggerService.getInstance();
  }

  public static getInstance(): StateManagerService {
    if (!StateManagerService.instance) {
      StateManagerService.instance = new StateManagerService();
    }
    return StateManagerService.instance;
  }

  public async getState(): Promise<IExtensionState> {
    return await this.storage.getState();
  }

  public async toggleExtension(enabled: boolean): Promise<void> {
    await this.storage.saveState({ isEnabled: enabled });
    this.logger.info(`Extension state toggled: ${enabled ? 'ENABLED' : 'DISABLED'}`);
  }

  public async setAutoSync(enabled: boolean): Promise<void> {
    await this.storage.saveState({ autoSync: enabled });
    this.logger.info(`Auto sync toggled: ${enabled ? 'ENABLED' : 'DISABLED'}`);
  }

  public async setDebugMode(enabled: boolean): Promise<void> {
    await this.storage.saveState({ debugMode: enabled });
    this.logger.setDebugMode(enabled);
    this.logger.info(`Debug mode toggled: ${enabled ? 'ENABLED' : 'DISABLED'}`);
  }

  public async setSyncTarget(mode: SyncTargetMode): Promise<void> {
    await this.storage.saveState({ syncTarget: mode });
    await this.storage.saveBackendConfig({ mode });
    this.logger.info(`Sync target mode set to: ${mode}`);
  }

  public async updateLastSynced(timestamp: number): Promise<void> {
    await this.storage.saveState({ lastSyncedTimestamp: timestamp });
  }

  public async updateQueueCount(count: number): Promise<void> {
    await this.storage.saveState({ pendingQueueCount: count });
  }
}

export const stateManagerService = StateManagerService.getInstance();
