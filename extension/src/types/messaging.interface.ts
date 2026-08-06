export enum MessageAction {
  GET_STATE = 'GET_STATE',
  UPDATE_STATE = 'UPDATE_STATE',
  SUBMISSION_DETECTED = 'SUBMISSION_DETECTED',
  SYNC_PAYLOAD = 'SYNC_PAYLOAD',
  LOG_EVENT = 'LOG_EVENT',
}

export interface IExtensionMessage<T = unknown> {
  readonly action: MessageAction;
  readonly payload?: T;
  readonly sender?: string;
  readonly timestamp: number;
}

export interface IMessageResponse<T = unknown> {
  readonly success: boolean;
  readonly data?: T;
  readonly error?: string;
}
