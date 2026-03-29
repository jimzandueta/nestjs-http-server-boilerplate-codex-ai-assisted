/**
 * Represents a post returned by the JSONPlaceholder posts endpoint.
 */
export interface JsonPlaceholderPost {
  body: string;
  id: number;
  title: string;
  userId: number;
}

export interface JsonPlaceholderClientOptions {
  baseUrl?: string;
  defaultHeaders?: Record<string, string>;
  fetchFn?: typeof fetch;
  maxRetries?: number;
  retryDelayMs?: number;
  timeoutMs?: number;
}
