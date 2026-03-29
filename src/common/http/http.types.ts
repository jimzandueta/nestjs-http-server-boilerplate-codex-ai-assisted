export type HttpMethod = 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT';

export type QueryValue = boolean | number | string | null | undefined;

export type FetchFunction = (
  input: RequestInfo | URL,
  init?: RequestInit,
) => Promise<Response>;

/**
 * Configures the shared HTTP client used by an API adapter.
 */
export interface PublicApiClientOptions {
  apiName: string;
  baseUrl: string;
  defaultHeaders?: Record<string, string>;
  fetchFn?: FetchFunction;
  maxRetries?: number;
  retryDelayMs?: number;
  timeoutMs?: number;
}

/**
 * Describes a JSON request made through the shared HTTP client.
 */
export interface JsonRequestOptions {
  body?: unknown;
  headers?: Record<string, string>;
  method?: HttpMethod;
  operationName: string;
  path: string;
  query?: Record<string, QueryValue>;
}
