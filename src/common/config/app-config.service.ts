import { Injectable } from '@nestjs/common';

export type AppLogLevel = 'debug' | 'error' | 'log' | 'verbose' | 'warn';

export interface AppConfig {
  host: string;
  logLevel: AppLogLevel;
  nodeEnv: string;
  port: number;
}

const VALID_LOG_LEVELS: AppLogLevel[] = ['error', 'warn', 'log', 'debug', 'verbose'];
const DEFAULT_HOST = '127.0.0.1';
const DEFAULT_LOG_LEVEL: AppLogLevel = 'log';
const DEFAULT_NODE_ENV = 'development';
const DEFAULT_PORT = 3000;

/**
 * Loads and validates process-level application configuration.
 */
@Injectable()
export class AppConfigService {
  private readonly config: AppConfig;

  constructor() {
    this.config = loadConfigFromEnv(process.env);
  }

  /**
   * Returns the configured host binding for the HTTP server.
   */
  public get host(): string {
    return this.config.host;
  }

  /**
   * Returns the configured log level threshold.
   */
  public get logLevel(): AppLogLevel {
    return this.config.logLevel;
  }

  /**
   * Returns the current node environment identifier.
   */
  public get nodeEnv(): string {
    return this.config.nodeEnv;
  }

  /**
   * Returns the configured HTTP port.
   */
  public get port(): number {
    return this.config.port;
  }
}

function loadConfigFromEnv(env: NodeJS.ProcessEnv): AppConfig {
  const host = normalizeHost(env.HOST);
  const port = normalizePort(env.PORT);
  const nodeEnv = normalizeNodeEnv(env.NODE_ENV);
  const logLevel = normalizeLogLevel(env.LOG_LEVEL);

  return {
    host,
    logLevel,
    nodeEnv,
    port,
  };
}

function normalizeHost(rawHost: string | undefined): string {
  if (rawHost === undefined || rawHost.trim().length === 0) {
    return DEFAULT_HOST;
  }

  return rawHost.trim();
}

function normalizePort(rawPort: string | undefined): number {
  if (rawPort === undefined || rawPort.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const parsedPort = Number(rawPort);

  if (!Number.isInteger(parsedPort) || parsedPort <= 0 || parsedPort > 65535) {
    throw new Error(
      `Invalid PORT value "${rawPort}". Use an integer between 1 and 65535.`,
    );
  }

  return parsedPort;
}

function normalizeNodeEnv(rawNodeEnv: string | undefined): string {
  if (rawNodeEnv === undefined || rawNodeEnv.trim().length === 0) {
    return DEFAULT_NODE_ENV;
  }

  return rawNodeEnv.trim();
}

function normalizeLogLevel(rawLogLevel: string | undefined): AppLogLevel {
  if (rawLogLevel === undefined || rawLogLevel.trim().length === 0) {
    return DEFAULT_LOG_LEVEL;
  }

  const value = rawLogLevel.trim().toLowerCase();

  if (!VALID_LOG_LEVELS.includes(value as AppLogLevel)) {
    throw new Error(
      `Invalid LOG_LEVEL value "${rawLogLevel}". Use one of: ${VALID_LOG_LEVELS.join(', ')}.`,
    );
  }

  return value as AppLogLevel;
}
