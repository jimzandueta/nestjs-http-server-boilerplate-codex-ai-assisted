import { AppConfigService } from '../config';
import { AppLoggerService } from './app-logger.service';

describe('AppLoggerService', () => {
  const originalLog = console.log;
  const originalWarn = console.warn;
  const originalError = console.error;

  beforeEach(() => {
    console.log = jest.fn();
    console.warn = jest.fn();
    console.error = jest.fn();
  });

  afterAll(() => {
    console.log = originalLog;
    console.warn = originalWarn;
    console.error = originalError;
  });

  it('should emit structured logs when the level is enabled', () => {
    const config = {
      logLevel: 'log',
    } as AppConfigService;
    const logger = new AppLoggerService(config);

    logger.log('service started', 'Bootstrap');

    expect(console.log).toHaveBeenCalledTimes(1);
    const payload = JSON.parse((console.log as jest.Mock).mock.calls[0][0]);

    expect(payload).toMatchObject({
      context: 'Bootstrap',
      level: 'log',
      message: 'service started',
    });
    expect(typeof payload.timestamp).toBe('string');
  });

  it('should skip debug logs when threshold is warn', () => {
    const config = {
      logLevel: 'warn',
    } as AppConfigService;
    const logger = new AppLoggerService(config);

    logger.debug('debug message', 'Bootstrap');

    expect(console.log).not.toHaveBeenCalled();
  });

  it('should route warn logs to console.warn', () => {
    const config = {
      logLevel: 'warn',
    } as AppConfigService;
    const logger = new AppLoggerService(config);

    logger.warn('warning message', 'Runtime');

    expect(console.warn).toHaveBeenCalledTimes(1);
    const payload = JSON.parse((console.warn as jest.Mock).mock.calls[0][0]);

    expect(payload).toMatchObject({
      context: 'Runtime',
      level: 'warn',
      message: 'warning message',
    });
  });

  it('should route error logs to console.error and include the trace', () => {
    const config = {
      logLevel: 'error',
    } as AppConfigService;
    const logger = new AppLoggerService(config);

    logger.error('error message', 'stack trace', 'Runtime');

    expect(console.error).toHaveBeenCalledTimes(1);
    const payload = JSON.parse((console.error as jest.Mock).mock.calls[0][0]);

    expect(payload).toMatchObject({
      context: 'Runtime',
      level: 'error',
      message: 'error message',
      trace: 'stack trace',
    });
  });

  it('should emit verbose logs when threshold allows it', () => {
    const config = {
      logLevel: 'verbose',
    } as AppConfigService;
    const logger = new AppLoggerService(config);

    logger.verbose('verbose message', 'Runtime');

    expect(console.log).toHaveBeenCalledTimes(1);
    const payload = JSON.parse((console.log as jest.Mock).mock.calls[0][0]);

    expect(payload).toMatchObject({
      context: 'Runtime',
      level: 'verbose',
      message: 'verbose message',
    });
  });
});
