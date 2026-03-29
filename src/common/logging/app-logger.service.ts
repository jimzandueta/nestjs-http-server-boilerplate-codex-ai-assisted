import { Injectable, LoggerService } from '@nestjs/common';
import { AppConfigService, AppLogLevel } from '../config';

interface LogPayload {
  context?: string;
  level: AppLogLevel;
  message: unknown;
  timestamp: string;
  trace?: string;
}

const LOG_LEVEL_PRIORITY: Record<AppLogLevel, number> = {
  error: 0,
  warn: 1,
  log: 2,
  debug: 3,
  verbose: 4,
};

/**
 * Emits structured JSON logs and respects configured log-level thresholds.
 */
@Injectable()
export class AppLoggerService implements LoggerService {
  constructor(private readonly config: AppConfigService) {}

  /**
   * Writes a standard log message.
   */
  public log(message: unknown, context?: string): void {
    this.write('log', message, context);
  }

  /**
   * Writes an error log message.
   */
  public error(message: unknown, trace?: string, context?: string): void {
    this.write('error', message, context, trace);
  }

  /**
   * Writes a warning log message.
   */
  public warn(message: unknown, context?: string): void {
    this.write('warn', message, context);
  }

  /**
   * Writes a debug log message.
   */
  public debug(message: unknown, context?: string): void {
    this.write('debug', message, context);
  }

  /**
   * Writes a verbose log message.
   */
  public verbose(message: unknown, context?: string): void {
    this.write('verbose', message, context);
  }

  private write(
    level: AppLogLevel,
    message: unknown,
    context?: string,
    trace?: string,
  ): void {
    if (!shouldLog(this.config.logLevel, level)) {
      return;
    }

    const payload: LogPayload = {
      context,
      level,
      message,
      timestamp: new Date().toISOString(),
      trace,
    };

    const serializedPayload = JSON.stringify(payload);

    if (level === 'error') {
      console.error(serializedPayload);
      return;
    }

    if (level === 'warn') {
      console.warn(serializedPayload);
      return;
    }

    console.log(serializedPayload);
  }
}

function shouldLog(configuredLevel: AppLogLevel, messageLevel: AppLogLevel): boolean {
  return LOG_LEVEL_PRIORITY[messageLevel] <= LOG_LEVEL_PRIORITY[configuredLevel];
}
