export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

export interface ILogEntry {
  readonly timestamp: string;
  readonly level: LogLevel;
  readonly message: string;
  readonly context?: Readonly<Record<string, unknown>>;
}

export interface ILogger {
  info(message: string, context?: Readonly<Record<string, unknown>>): void;
  warn(message: string, error?: Error | unknown, context?: Readonly<Record<string, unknown>>): void;
  error(message: string, error?: Error | unknown, context?: Readonly<Record<string, unknown>>): void;
  debug(message: string, context?: Readonly<Record<string, unknown>>): void;
  setDebugMode(enabled: boolean): void;
  isDebugEnabled(): boolean;
}
