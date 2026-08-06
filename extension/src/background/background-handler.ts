import { LoggerService } from '../logger/logger.service';
import { StorageService } from '../storage/storage.abstraction';
import { IExtensionMessage, IMessageResponse, MessageAction } from '../types/messaging.interface';

export class BackgroundHandler {
  private readonly logger: LoggerService;
  private readonly storage: StorageService;

  constructor() {
    this.logger = LoggerService.getInstance('[LeetSync Background]');
    this.storage = StorageService.getInstance();
  }

  public initialize(): void {
    this.logger.info('Initializing LeetSync Service Worker Architecture...');
    this.setupLifecycleListeners();
    this.setupMessageListener();
  }

  private setupLifecycleListeners(): void {
    if (typeof chrome !== 'undefined' && chrome.runtime?.onInstalled) {
      chrome.runtime.onInstalled.addListener((details) => {
        this.logger.info(`Extension installed/updated. Reason: ${details.reason}`);
      });
    }
  }

  private setupMessageListener(): void {
    if (typeof chrome !== 'undefined' && chrome.runtime?.onMessage) {
      chrome.runtime.onMessage.addListener(
        (
          message: IExtensionMessage<unknown>,
          _sender: chrome.runtime.MessageSender,
          sendResponse: (response: IMessageResponse<unknown>) => void
        ) => {
          this.handleMessage(message)
            .then((res) => sendResponse(res))
            .catch((err) => {
              this.logger.error('Message handler failed', err);
              sendResponse({ success: false, error: String(err) });
            });
          return true; // Keep channel open for async response
        }
      );
    }
  }

  public async handleMessage(message: IExtensionMessage<unknown>): Promise<IMessageResponse<unknown>> {
    this.logger.debug(`Received message action: ${message.action}`, { action: message.action, timestamp: message.timestamp });

    switch (message.action) {
      case MessageAction.GET_STATE: {
        const state = await this.storage.getState();
        return { success: true, data: state };
      }
      case MessageAction.SYNC_PAYLOAD: {
        this.logger.info('Sync payload message received in background worker.');
        return { success: true, data: { status: 'acknowledged' } };
      }
      default:
        return { success: true, data: { status: 'unhandled_action' } };
    }
  }
}
