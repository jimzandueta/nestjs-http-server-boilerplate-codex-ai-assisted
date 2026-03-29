import {
  PublicApiConfigurationError,
  PublicApiRequestError,
  PublicApiResponseError,
} from '../errors';
import {
  FetchFunction,
  JsonRequestOptions,
  PublicApiClientOptions,
  QueryValue,
} from './http.types';

const DEFAULT_MAX_RETRIES = 2;
const DEFAULT_RETRY_DELAY_MS = 250;
const DEFAULT_TIMEOUT_MS = 5_000;
const RETRYABLE_STATUS_CODES = new Set([408, 429, 500, 502, 503, 504]);

/**
 * Executes JSON requests against a public API with timeout and retry handling.
 */
export class HttpClient {
  private readonly apiName: string;
  private readonly baseUrl: string;
  private readonly defaultHeaders: Record<string, string>;
  private readonly fetchFn: FetchFunction;
  private readonly maxRetries: number;
  private readonly retryDelayMs: number;
  private readonly timeoutMs: number;

  constructor(options: PublicApiClientOptions) {
    this.apiName = typeof options.apiName === 'string' ? options.apiName.trim() : '';

    if (this.apiName.length === 0) {
      throw new PublicApiConfigurationError(
        'Failed to create public API client: apiName is required. Provide a non-empty API name.',
        { apiName: 'unknown-api', operationName: 'constructor' },
      );
    }

    this.baseUrl = normalizeBaseUrl(options.baseUrl, this.apiName);
    this.defaultHeaders = options.defaultHeaders ?? {};
    this.fetchFn = options.fetchFn ?? fetch;
    this.maxRetries = assertNonNegativeInteger(
      options.maxRetries ?? DEFAULT_MAX_RETRIES,
      this.apiName,
      'maxRetries',
    );
    this.retryDelayMs = assertNonNegativeInteger(
      options.retryDelayMs ?? DEFAULT_RETRY_DELAY_MS,
      this.apiName,
      'retryDelayMs',
    );
    this.timeoutMs = assertPositiveInteger(
      options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      this.apiName,
      'timeoutMs',
    );
  }

  /**
   * Sends a JSON request and returns the parsed response body.
   */
  public async requestJson<TResponse>(
    options: JsonRequestOptions,
  ): Promise<TResponse> {
    const method = options.method ?? 'GET';
    const url = buildUrl(this.baseUrl, options.path, options.query);
    const headers = buildHeaders(this.defaultHeaders, options.headers, options.body);

    for (let attempt = 0; attempt <= this.maxRetries; attempt += 1) {
      const controller = new AbortController();
      const timeoutHandle = setTimeout(() => controller.abort(), this.timeoutMs);

      try {
        const response = await this.fetchFn(url, {
          body: stringifyBody(options.body),
          headers,
          method,
          signal: controller.signal,
        });

        if (!response.ok) {
          const retryable = RETRYABLE_STATUS_CODES.has(response.status);

          if (retryable && attempt < this.maxRetries) {
            await wait(this.retryDelayMs * (attempt + 1));
            continue;
          }

          throw new PublicApiRequestError(
            `Failed to ${options.operationName} from ${this.apiName}: upstream returned ${response.status}. Check the upstream API or retry later.`,
            { apiName: this.apiName, operationName: options.operationName },
            {
              retryable,
              statusCode: response.status,
            },
          );
        }

        return (await response.json()) as TResponse;
      } catch (error) {
        if (error instanceof PublicApiRequestError) {
          throw error;
        }

        if (error instanceof SyntaxError) {
          throw new PublicApiResponseError(
            `Failed to parse the ${options.operationName} response from ${this.apiName}: upstream returned invalid JSON. Verify the API contract.`,
            { apiName: this.apiName, operationName: options.operationName },
            error,
          );
        }

        const isAbortError = error instanceof Error && error.name === 'AbortError';
        const isRetryableTransportError = isAbortError || error instanceof TypeError;

        if (isRetryableTransportError && attempt < this.maxRetries) {
          await wait(this.retryDelayMs * (attempt + 1));
          continue;
        }

        if (isAbortError) {
          throw new PublicApiRequestError(
            `Failed to ${options.operationName} from ${this.apiName}: request timed out after ${this.timeoutMs}ms. Increase the timeout or retry later.`,
            { apiName: this.apiName, operationName: options.operationName },
            {
              cause: error,
              retryable: true,
            },
          );
        }

        throw new PublicApiRequestError(
          `Failed to ${options.operationName} from ${this.apiName}: request could not be completed. Check the upstream API or your network connection.`,
          { apiName: this.apiName, operationName: options.operationName },
          {
            cause: error,
            retryable: isRetryableTransportError,
          },
        );
      } finally {
        clearTimeout(timeoutHandle);
      }
    }

    throw new PublicApiRequestError(
      `Failed to ${options.operationName} from ${this.apiName}: request retries were exhausted. Check the upstream API health.`,
      { apiName: this.apiName, operationName: options.operationName },
      {
        retryable: true,
      },
    );
  }
}

function assertPositiveInteger(
  value: number,
  apiName: string,
  fieldName: string,
): number {
  if (!Number.isInteger(value) || value <= 0) {
    throw new PublicApiConfigurationError(
      `Failed to create public API client: ${fieldName} must be a positive integer. Update the client configuration.`,
      { apiName, operationName: 'constructor' },
    );
  }

  return value;
}

function assertNonNegativeInteger(
  value: number,
  apiName: string,
  fieldName: string,
): number {
  if (!Number.isInteger(value) || value < 0) {
    throw new PublicApiConfigurationError(
      `Failed to create public API client: ${fieldName} must be a non-negative integer. Update the client configuration.`,
      { apiName, operationName: 'constructor' },
    );
  }

  return value;
}

function normalizeBaseUrl(baseUrl: string, apiName: string): string {
  try {
    if (typeof baseUrl !== 'string' || baseUrl.trim().length === 0) {
      throw new Error('Invalid baseUrl');
    }

    const parsedUrl = new URL(baseUrl);

    return parsedUrl.toString().endsWith('/')
      ? parsedUrl.toString()
      : `${parsedUrl.toString()}/`;
  } catch {
    throw new PublicApiConfigurationError(
      'Failed to create public API client: baseUrl must be a valid absolute URL. Update the client configuration.',
      { apiName, operationName: 'constructor' },
    );
  }
}

function buildUrl(
  baseUrl: string,
  path: string,
  query?: Record<string, QueryValue>,
): URL {
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  const url = new URL(normalizedPath, baseUrl);

  for (const [key, value] of Object.entries(query ?? {})) {
    if (value === undefined || value === null) {
      continue;
    }

    url.searchParams.set(key, String(value));
  }

  return url;
}

function buildHeaders(
  defaultHeaders: Record<string, string>,
  requestHeaders: Record<string, string> | undefined,
  body: unknown,
): Headers {
  const headers = new Headers(defaultHeaders);

  for (const [key, value] of Object.entries(requestHeaders ?? {})) {
    headers.set(key, value);
  }

  if (body !== undefined && !headers.has('content-type')) {
    headers.set('content-type', 'application/json');
  }

  if (!headers.has('accept')) {
    headers.set('accept', 'application/json');
  }

  return headers;
}

function stringifyBody(body: unknown): string | undefined {
  if (body === undefined) {
    return undefined;
  }

  return JSON.stringify(body);
}

async function wait(delayMs: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, delayMs));
}
