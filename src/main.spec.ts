describe('main bootstrap', () => {
  afterEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
  });

  it('should bootstrap Nest with config, logger, and global filters', async () => {
    const config = { host: '127.0.0.1', port: 4100 };
    const logger = { log: jest.fn() };
    const app = {
      get: jest.fn().mockReturnValueOnce(config).mockReturnValueOnce(logger),
      listen: jest.fn().mockResolvedValue(undefined),
      useGlobalFilters: jest.fn(),
      useLogger: jest.fn(),
    };

    const create = jest.fn().mockResolvedValue(app);

    jest.doMock('@nestjs/core', () => ({
      NestFactory: {
        create,
      },
    }));

    await import('./main');
    await new Promise((resolve) => setImmediate(resolve));

    expect(create).toHaveBeenCalledWith(expect.any(Function), {
      bufferLogs: true,
    });
    expect(app.useLogger).toHaveBeenCalledWith(logger);
    expect(app.useGlobalFilters).toHaveBeenCalledTimes(1);
    const filterArg = (app.useGlobalFilters as jest.Mock).mock.calls[0][0];
    expect(filterArg.constructor.name).toBe('PublicApiExceptionFilter');
    expect(app.listen).toHaveBeenCalledWith(4100, '127.0.0.1');
  });
});
