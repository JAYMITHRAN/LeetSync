import { IExtensionMessage, IMessageResponse, MessageAction } from '../types/messaging.interface';
import { LoggerService } from '../logger/logger.service';

export class MessageBus {
  private static instance: MessageBus | null = null;
  private readonly logger: LoggerService;

  private constructor() {
    this.logger = LoggerService.getInstance();
  }

  public static getInstance(): MessageBus {
    if (!MessageBus.instance) {
      MessageBus.instance = new MessageBus();
    }
    return MessageBus.instance;
  }

  public createMessage<T>(action: MessageAction, payload?: T, sender = 'extension'): IExtensionMessage<T> {
    return {
      action,
      payload,
      sender,
      timestamp: Date.now(),
    };
  }

  public async sendToBackground<T, R>(action: MessageAction, payload?: T): Promise<IMessageResponse<R>> {
    const message = this.createMessage(action, payload, 'content/popup');
    try {
      if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
        return await chrome.runtime.sendMessage<IExtensionMessage<T>, IMessageResponse<R>>(message);
      }
      this.logger.debug('[MessageBus Simulation] Sending message to background service worker:', {
        action: message.action,
        timestamp: message.timestamp,
      });
      return { success: true, data: undefined };
    } catch (error) {
      this.logger.error('Failed to send message to background worker', error);
      return { success: false, error: String(error) };
    }
  }

  public async sendToTab<T, R>(tabId: number, action: MessageAction, payload?: T): Promise<IMessageResponse<R>> {
    const message = this.createMessage(action, payload, 'background');
    try {
      if (typeof chrome !== 'undefined' && chrome.tabs?.sendMessage) {
        return await chrome.tabs.sendMessage<IExtensionMessage<T>, IMessageResponse<R>>(tabId, message);
      }
      this.logger.debug(`[MessageBus Simulation] Sending message to tab ${tabId}:`, {
        action: message.action,
        timestamp: message.timestamp,
      });
      return { success: true, data: undefined };
    } catch (error) {
      this.logger.error(`Failed to send message to tab ${tabId}`, error);
      return { success: false, error: String(error) };
    }
  }
}

export const messageBus = MessageBus.getInstance();
