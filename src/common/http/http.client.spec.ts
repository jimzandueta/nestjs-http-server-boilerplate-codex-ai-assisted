import {
  PublicApiConfigurationError,
  PublicApiRequestError,
  PublicApiResponseError,
} from '../errors';
import { HttpClient } from './http.client';
import { FetchFunction } from './http.types';

describe('HttpClient', () => {
  it('should return parsed JSON for a successful request', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ id: 1, name: 'example' }), {
        status: 200,
      }),
    );

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com',
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await expect(
      client.requestJson<{ id: number; name: string }>({
        operationName: 'getExample',
        path: '/resources/1',
        query: {
          include: 'metadata',
        },
      }),
    ).resolves.toEqual({ id: 1, name: 'example' });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0].toString()).toBe(
      'https://api.example.com/resources/1?include=metadata',
    );
  });

  it('should retry transient failures and raise a typed request error', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ message: 'service unavailable' }), {
        status: 503,
      }),
    );

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com',
      fetchFn: fetchMock,
      maxRetries: 1,
      retryDelayMs: 0,
      timeoutMs: 1_000,
    });

    await expect(
      client.requestJson({
        operationName: 'getExample',
        path: '/resources/1',
      }),
    ).rejects.toMatchObject({
      apiName: 'Example API',
      name: 'PublicApiRequestError',
      operationName: 'getExample',
      retryable: true,
      statusCode: 503,
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('should reject a blank api name', () => {
    expect(
      () =>
        new HttpClient({
          apiName: '   ',
          baseUrl: 'https://api.example.com',
        }),
    ).toThrow(PublicApiConfigurationError);
  });

  it('should reject non-string api names at runtime', () => {
    expect(
      () =>
        new HttpClient({
          apiName: 123 as unknown as string,
          baseUrl: 'https://api.example.com',
        }),
    ).toThrow(PublicApiConfigurationError);
  });

  it('should reject an invalid base URL', () => {
    expect(
      () =>
        new HttpClient({
          apiName: 'Example API',
          baseUrl: '   ',
        }),
    ).toThrow(PublicApiConfigurationError);
  });

  it('should accept base URLs that already end with a slash', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
      }),
    );

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com/',
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await client.requestJson({
      operationName: 'getExample',
      path: '/resources/1',
    });

    expect(fetchMock.mock.calls[0][0].toString()).toBe(
      'https://api.example.com/resources/1',
    );
  });

  it('should normalize base URLs that contain a non-slash path suffix', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
      }),
    );

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com/v1',
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await client.requestJson({
      operationName: 'getExample',
      path: '/resources/1',
    });

    expect(fetchMock.mock.calls[0][0].toString()).toBe(
      'https://api.example.com/v1/resources/1',
    );
  });

  it('should reject invalid numeric constructor settings', () => {
    expect(
      () =>
        new HttpClient({
          apiName: 'Example API',
          baseUrl: 'https://api.example.com',
          maxRetries: -1,
        }),
    ).toThrow(PublicApiConfigurationError);

    expect(
      () =>
        new HttpClient({
          apiName: 'Example API',
          baseUrl: 'https://api.example.com',
          timeoutMs: 0,
        }),
    ).toThrow(PublicApiConfigurationError);
  });

  it('should serialize request bodies and preserve explicit headers', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
      }),
    );

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com',
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await client.requestJson({
      operationName: 'createExample',
      method: 'POST',
      path: 'resources',
      query: {
        flag: true,
        empty: undefined,
        nil: null,
      },
      headers: {
        accept: 'application/vnd.api+json',
        'content-type': 'application/vnd.api+json',
      },
      body: { name: 'example' },
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0].toString()).toBe(
      'https://api.example.com/resources?flag=true',
    );
    const init = fetchMock.mock.calls[0][1] as RequestInit;
    const headers = init.headers as Headers;

    expect(init.method).toBe('POST');
    expect(init.body).toBe(JSON.stringify({ name: 'example' }));
    expect(headers.get('accept')).toBe('application/vnd.api+json');
    expect(headers.get('content-type')).toBe('application/vnd.api+json');
  });

  it('should set default JSON content-type when a body is present', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
      }),
    );

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com',
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await client.requestJson({
      operationName: 'createExample',
      method: 'POST',
      path: '/resources',
      body: { name: 'example' },
    });

    const init = fetchMock.mock.calls[0][1] as RequestInit;
    const headers = init.headers as Headers;

    expect(headers.get('content-type')).toBe('application/json');
    expect(headers.get('accept')).toBe('application/json');
  });

  it('should throw a non-retryable request error for 400 responses', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ message: 'bad request' }), {
        status: 400,
      }),
    );

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com',
      fetchFn: fetchMock,
      maxRetries: 1,
      retryDelayMs: 0,
      timeoutMs: 1_000,
    });

    await expect(
      client.requestJson({
        operationName: 'getExample',
        path: '/resources/1',
      }),
    ).rejects.toMatchObject<Partial<PublicApiRequestError>>({
      retryable: false,
      statusCode: 400,
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('should wrap invalid JSON responses in a response error', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    const invalidJsonResponse = {
      ok: true,
      status: 200,
      json: async () => {
        throw new SyntaxError('Unexpected token');
      },
    } as unknown as Response;
    fetchMock.mockResolvedValue(invalidJsonResponse);

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com',
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await expect(
      client.requestJson({
        operationName: 'getExample',
        path: '/resources/1',
      }),
    ).rejects.toBeInstanceOf(PublicApiResponseError);
  });

  it('should throw a timeout-flavored request error for abort failures', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    const abortError = new Error('aborted');
    abortError.name = 'AbortError';
    fetchMock.mockRejectedValue(abortError);

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com',
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await expect(
      client.requestJson({
        operationName: 'getExample',
        path: '/resources/1',
      }),
    ).rejects.toMatchObject<Partial<PublicApiRequestError>>({
      retryable: true,
    });
  });

  it('should trigger abort via timeout when the request hangs', async () => {
    jest.useFakeTimers();

    try {
      const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
      fetchMock.mockImplementation(
        (_input, init) =>
          new Promise((_resolve, reject) => {
            const signal = init?.signal as AbortSignal;
            signal.addEventListener('abort', () => {
              const abortError = new Error('aborted');
              abortError.name = 'AbortError';
              reject(abortError);
            });
          }),
      );

      const client = new HttpClient({
        apiName: 'Example API',
        baseUrl: 'https://api.example.com',
        fetchFn: fetchMock,
        maxRetries: 0,
        timeoutMs: 10,
      });

      const pendingRequest = client.requestJson({
        operationName: 'getExample',
        path: '/resources/1',
      });
      const pendingExpectation = expect(pendingRequest).rejects.toBeInstanceOf(
        PublicApiRequestError,
      );

      await jest.advanceTimersByTimeAsync(25);
      await pendingExpectation;
    } finally {
      jest.useRealTimers();
    }
  });

  it('should retry retryable transport errors and then succeed', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    fetchMock
      .mockRejectedValueOnce(new TypeError('network failed'))
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: 1, name: 'retry-success' }), {
          status: 200,
        }),
      );

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com',
      fetchFn: fetchMock,
      maxRetries: 1,
      retryDelayMs: 0,
      timeoutMs: 1_000,
    });

    await expect(
      client.requestJson<{ id: number; name: string }>({
        operationName: 'getExample',
        path: '/resources/1',
      }),
    ).resolves.toEqual({
      id: 1,
      name: 'retry-success',
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('should throw non-retryable request errors for generic transport failures', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();
    fetchMock.mockRejectedValue(new Error('generic transport failure'));

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com',
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await expect(
      client.requestJson({
        operationName: 'getExample',
        path: '/resources/1',
      }),
    ).rejects.toMatchObject<Partial<PublicApiRequestError>>({
      retryable: false,
    });
  });

  it('should throw retries-exhausted error when loop is skipped unexpectedly', async () => {
    const fetchMock = jest.fn<ReturnType<FetchFunction>, Parameters<FetchFunction>>();

    const client = new HttpClient({
      apiName: 'Example API',
      baseUrl: 'https://api.example.com',
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    (client as unknown as { maxRetries: number }).maxRetries = -1;

    await expect(
      client.requestJson({
        operationName: 'getExample',
        path: '/resources/1',
      }),
    ).rejects.toThrow('request retries were exhausted');
  });
});
