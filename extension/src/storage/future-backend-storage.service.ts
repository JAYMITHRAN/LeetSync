import { LoggerService } from '../logger/logger.service';
import { ISubmissionPayload } from '../types/payload.interface';

/**
 * FutureBackendStorageService Architecture Placeholder.
 * No implementation per specifications (reserved for future backend HTTP POST API sync).
 */
export class FutureBackendStorageService {
  private static instance: FutureBackendStorageService | null = null;
  private readonly logger: LoggerService;

  private constructor() {
    this.logger = LoggerService.getInstance('[LeetSync FutureBackendStorage]');
  }

  public static getInstance(): FutureBackendStorageService {
    if (!FutureBackendStorageService.instance) {
      FutureBackendStorageService.instance = new FutureBackendStorageService();
    }
    return FutureBackendStorageService.instance;
  }

  public async savePayload(_payload: ISubmissionPayload): Promise<void> {
    // Placeholder method - No backend implementation per specifications
    this.logger.info('[Placeholder] FutureBackendStorageService.savePayload invoked.');
    return Promise.resolve();
  }
}

export const futureBackendStorageService = FutureBackendStorageService.getInstance();
