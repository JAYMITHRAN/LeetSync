import { StorageService } from '../storage/storage.abstraction';
import { LoggerService } from '../logger/logger.service';

class PopupController {
  private readonly storage: StorageService;
  private readonly logger: LoggerService;

  constructor() {
    this.storage = StorageService.getInstance();
    this.logger = LoggerService.getInstance('[LeetSync Popup]');
  }

  public async initialize(): Promise<void> {
    this.logger.info('Popup initialized');
    const state = await this.storage.getState();

    const daemonStatusEl = document.getElementById('daemonStatus');
    const syncTargetModeEl = document.getElementById('syncTargetMode');

    if (daemonStatusEl) {
      daemonStatusEl.textContent = state.isEnabled ? 'Active' : 'Disabled';
      daemonStatusEl.style.color = state.isEnabled ? '#10b981' : '#f43f5e';
    }

    if (syncTargetModeEl) {
      syncTargetModeEl.textContent = state.syncTarget;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const popup = new PopupController();
  popup.initialize().catch(console.error);
});
