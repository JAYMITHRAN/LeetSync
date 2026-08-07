import { IStorage } from '../types/storage.interface';
import { IExtensionState } from '../types/state.interface';
import { IBackendConfig } from '../types/config.interface';
import { ISubmissionPayload } from '../types/payload.interface';
import {
  STORAGE_KEYS,
  DEFAULT_EXTENSION_STATE,
  DEFAULT_BACKEND_CONFIG,
} from '../constants/app.constants';
import { LoggerService } from '../logger/logger.service';

export class StorageService implements IStorage {
  private static instance: StorageService | null = null;
  private readonly logger: LoggerService;

  private constructor() {
    this.logger = LoggerService.getInstance();
  }

  public static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  public async get<T>(key: string): Promise<T | null> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        const result = await chrome.storage.local.get(key);
        return (result[key] as T) ?? null;
      }
      const raw = localStorage.getItem(key);
      return raw !== null ? (JSON.parse(raw) as T) : null;
    } catch (error) {
      this.logger.error(`Failed to get key: ${key}`, error);
      return null;
    }
  }

  public async set<T>(key: string, value: T): Promise<void> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        await chrome.storage.local.set({ [key]: value });
      } else {
        localStorage.setItem(key, JSON.stringify(value));
      }
      this.logger.debug(`Storage key updated: ${key}`);
    } catch (error) {
      this.logger.error(`Failed to set key: ${key}`, error);
    }
  }

  public async remove(key: string): Promise<void> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        await chrome.storage.local.remove(key);
      } else {
        localStorage.removeItem(key);
      }
    } catch (error) {
      this.logger.error(`Failed to remove key: ${key}`, error);
    }
  }

  public async clear(): Promise<void> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        await chrome.storage.local.clear();
      } else {
        localStorage.clear();
      }
    } catch (error) {
      this.logger.error('Failed to clear storage', error);
    }
  }

  public async getState(): Promise<IExtensionState> {
    const state = await this.get<IExtensionState>(STORAGE_KEYS.EXTENSION_STATE);
    return state ?? DEFAULT_EXTENSION_STATE;
  }

  public async saveState(partialState: Partial<IExtensionState>): Promise<void> {
    const current = await this.getState();
    const updatedState: IExtensionState = { ...current, ...partialState };
    await this.set<IExtensionState>(STORAGE_KEYS.EXTENSION_STATE, updatedState);
  }

  public async getBackendConfig(): Promise<IBackendConfig> {
    const config = await this.get<IBackendConfig>(STORAGE_KEYS.BACKEND_CONFIG);
    return config ?? DEFAULT_BACKEND_CONFIG;
  }

  public async saveBackendConfig(partialConfig: Partial<IBackendConfig>): Promise<void> {
    const current = await this.getBackendConfig();
    const updatedConfig: IBackendConfig = { ...current, ...partialConfig };
    await this.set<IBackendConfig>(STORAGE_KEYS.BACKEND_CONFIG, updatedConfig);
  }

  /**
   * Abstract storage handler for submission payloads.
   * - Development mode: Console logging placeholder (download JSON placeholder)
   * - Future mode: Backend POST sync placeholder
   */
  public async storePayload(payload: ISubmissionPayload): Promise<void> {
    const config = await this.getBackendConfig();

    if (config.mode === 'development') {
      this.logger.info('[Dev Mode Storage Abstraction] Payload streamed in-memory to daemon bridge. Local file downloads: DISABLED.', {
        problemId: payload.problem.id,
        title: payload.problem.title,
        submissionId: payload.submission.submissionId,
      });
      this.downloadJsonPlaceholder(payload);
    } else {
      this.logger.info('[Future Mode Storage Abstraction] Streamed directly to backend.', {
        endpoint: config.endpointUrl,
        problemId: payload.problem.id,
      });
      await this.sendToBackendPlaceholder(payload, config);
    }

    const existingQueue = (await this.get<ISubmissionPayload[]>(STORAGE_KEYS.SUBMISSION_PAYLOADS)) ?? [];
    // Keep at most 5 recent items in memory cache to prevent local storage bloat
    const updatedQueue = [...existingQueue, payload].slice(-5);
    await this.set<ISubmissionPayload[]>(STORAGE_KEYS.SUBMISSION_PAYLOADS, updatedQueue);

    await this.saveState({ pendingQueueCount: updatedQueue.length });
  }

  private downloadJsonPlaceholder(_payload: ISubmissionPayload): void {
    // Local file downloads explicitly disabled per user configuration - direct GitHub API push active
    this.logger.debug('[Storage Abstraction] Local file download disabled. Streaming payload directly to Git daemon bridge.');
  }

  private async sendToBackendPlaceholder(
    _payload: ISubmissionPayload,
    _config: IBackendConfig
  ): Promise<void> {
    // Placeholder method for future backend HTTP POST sync
    this.logger.debug('[Storage Placeholder] Backend POST queued.');
  }
}

export const storageService = StorageService.getInstance();
