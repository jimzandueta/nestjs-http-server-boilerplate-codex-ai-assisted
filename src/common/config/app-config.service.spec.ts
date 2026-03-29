import { AppConfigService } from './app-config.service';

describe('AppConfigService', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('should load default values when env vars are unset', () => {
    delete process.env.HOST;
    delete process.env.PORT;
    delete process.env.NODE_ENV;
    delete process.env.LOG_LEVEL;

    const config = new AppConfigService();

    expect(config.host).toBe('127.0.0.1');
    expect(config.port).toBe(3000);
    expect(config.nodeEnv).toBe('development');
    expect(config.logLevel).toBe('log');
  });

  it('should throw for an invalid port value', () => {
    process.env.PORT = 'not-a-number';

    expect(() => new AppConfigService()).toThrow(
      'Invalid PORT value "not-a-number". Use an integer between 1 and 65535.',
    );
  });

  it('should load and normalize explicit env values', () => {
    process.env.HOST = ' 0.0.0.0 ';
    process.env.PORT = '8080';
    process.env.NODE_ENV = ' production ';
    process.env.LOG_LEVEL = 'DEBUG';

    const config = new AppConfigService();

    expect(config.host).toBe('0.0.0.0');
    expect(config.port).toBe(8080);
    expect(config.nodeEnv).toBe('production');
    expect(config.logLevel).toBe('debug');
  });

  it('should throw for an out-of-range port value', () => {
    process.env.PORT = '65536';

    expect(() => new AppConfigService()).toThrow(
      'Invalid PORT value "65536". Use an integer between 1 and 65535.',
    );
  });

  it('should throw for an invalid log level value', () => {
    process.env.LOG_LEVEL = 'trace';

    expect(() => new AppConfigService()).toThrow(
      'Invalid LOG_LEVEL value "trace". Use one of: error, warn, log, debug, verbose.',
    );
  });
});
