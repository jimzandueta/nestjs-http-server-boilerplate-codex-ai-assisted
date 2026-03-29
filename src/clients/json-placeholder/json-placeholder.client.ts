import { PublicApiResponseError, PublicApiValidationError } from '../../common/errors';
import { HttpClient } from '../../common/http';
import {
  JsonPlaceholderClientOptions,
  JsonPlaceholderPost,
} from './json-placeholder.types';

const DEFAULT_JSON_PLACEHOLDER_BASE_URL = 'https://jsonplaceholder.typicode.com';
const JSON_PLACEHOLDER_API_NAME = 'JSONPlaceholder';

/**
 * Public API client that fetches posts from JSONPlaceholder.
 */
export class JsonPlaceholderClient {
  private readonly httpClient: HttpClient;

  constructor(options: JsonPlaceholderClientOptions = {}) {
    this.httpClient = new HttpClient({
      apiName: JSON_PLACEHOLDER_API_NAME,
      baseUrl: options.baseUrl ?? DEFAULT_JSON_PLACEHOLDER_BASE_URL,
      defaultHeaders: options.defaultHeaders,
      fetchFn: options.fetchFn,
      maxRetries: options.maxRetries,
      retryDelayMs: options.retryDelayMs,
      timeoutMs: options.timeoutMs,
    });
  }

  /**
   * Fetches a single post and validates the upstream response contract.
   */
  public async getPost(postId: number): Promise<JsonPlaceholderPost> {
    if (!Number.isInteger(postId) || postId <= 0) {
      throw new PublicApiValidationError(
        'Failed to getPost from JSONPlaceholder: postId must be a positive integer. Provide a valid post identifier.',
        { apiName: JSON_PLACEHOLDER_API_NAME, operationName: 'getPost' },
      );
    }

    const response = await this.httpClient.requestJson<unknown>({
      operationName: 'getPost',
      path: `/posts/${postId}`,
    });

    return parseJsonPlaceholderPost(response);
  }
}

function parseJsonPlaceholderPost(value: unknown): JsonPlaceholderPost {
  if (!isRecord(value)) {
    throwInvalidResponse();
  }

  const { body, id, title, userId } = value;

  if (
    typeof body !== 'string' ||
    typeof title !== 'string' ||
    typeof id !== 'number' ||
    typeof userId !== 'number' ||
    !Number.isInteger(id) ||
    !Number.isInteger(userId)
  ) {
    throwInvalidResponse();
  }

  return { body, id, title, userId };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function throwInvalidResponse(): never {
  throw new PublicApiResponseError(
    'Failed to parse the getPost response from JSONPlaceholder: required fields are missing or invalid. Verify the API contract.',
    { apiName: JSON_PLACEHOLDER_API_NAME, operationName: 'getPost' },
  );
}
