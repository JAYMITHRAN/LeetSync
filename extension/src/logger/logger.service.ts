import { ILogger, LogLevel } from '../types/logger.interface';

export class LoggerService implements ILogger {
  private static instance: LoggerService | null = null;
  private debugEnabled: boolean;
  private readonly prefix: string;

  private constructor(prefix = '[LeetSync]', debugEnabled = false) {
    this.prefix = prefix;
    this.debugEnabled = debugEnabled;
  }

  public static getInstance(prefix = '[LeetSync]', debugEnabled = false): LoggerService {
    if (!LoggerService.instance) {
      LoggerService.instance = new LoggerService(prefix, debugEnabled);
    }
    return LoggerService.instance;
  }

  public setDebugMode(enabled: boolean): void {
    this.debugEnabled = enabled;
  }

  public isDebugEnabled(): boolean {
    return this.debugEnabled;
  }

  public info(message: string, context?: Readonly<Record<string, unknown>>): void {
    this.log(LogLevel.INFO, message, context);
  }

  public warn(
    message: string,
    error?: Error | unknown,
    context?: Readonly<Record<string, unknown>>
  ): void {
    const errorDetails = error !== undefined
      ? (error instanceof Error ? { error: error.message } : { error: String(error) })
      : {};
    this.log(LogLevel.WARN, message, { ...context, ...errorDetails });
  }

  public error(
    message: string,
    error?: Error | unknown,
    context?: Readonly<Record<string, unknown>>
  ): void {
    const errorDetails = error instanceof Error
      ? { name: error.name, message: error.message, stack: error.stack }
      : { rawError: String(error) };

    const combinedContext: Record<string, unknown> = {
      ...context,
      ...errorDetails,
    };

    this.log(LogLevel.ERROR, message, combinedContext);
  }

  public debug(message: string, context?: Readonly<Record<string, unknown>>): void {
    if (this.debugEnabled) {
      this.log(LogLevel.DEBUG, message, context);
    }
  }

  private log(
    level: LogLevel,
    message: string,
    context?: Readonly<Record<string, unknown>>
  ): void {
    const timestamp = new Date().toISOString();
    const levelLabel = LogLevel[level];
    const formattedMessage = `${this.prefix} [${timestamp}] [${levelLabel}]: ${message}`;

    switch (level) {
      case LogLevel.DEBUG:
        console.debug(formattedMessage, context ?? '');
        break;
      case LogLevel.INFO:
        console.info(formattedMessage, context ?? '');
        break;
      case LogLevel.WARN:
        console.warn(formattedMessage, context ?? '');
        break;
      case LogLevel.ERROR:
        console.error(formattedMessage, context ?? '');
        break;
    }
  }
}

export const logger = LoggerService.getInstance();
