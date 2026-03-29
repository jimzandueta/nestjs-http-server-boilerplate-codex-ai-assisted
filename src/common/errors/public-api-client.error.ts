export interface PublicApiErrorContext {
  apiName: string;
  operationName: string;
}

export interface PublicApiRequestErrorOptions {
  cause?: unknown;
  retryable?: boolean;
  statusCode?: number;
}

/**
 * Base error for failures raised while working with a public API client.
 */
export class PublicApiClientError extends Error {
  public readonly apiName: string;
  public readonly operationName: string;

  constructor(message: string, context: PublicApiErrorContext, cause?: unknown) {
    super(message, { cause });
    this.name = new.target.name;
    this.apiName = context.apiName;
    this.operationName = context.operationName;
  }
}

/**
 * Raised when the client is created with invalid configuration.
 */
export class PublicApiConfigurationError extends PublicApiClientError {}

/**
 * Raised when the caller supplies invalid input to a client method.
 */
export class PublicApiValidationError extends PublicApiClientError {}

/**
 * Raised when an HTTP request fails or the upstream API returns an error response.
 */
export class PublicApiRequestError extends PublicApiClientError {
  public readonly retryable: boolean;
  public readonly statusCode?: number;

  constructor(
    message: string,
    context: PublicApiErrorContext,
    options: PublicApiRequestErrorOptions = {},
  ) {
    super(message, context, options.cause);
    this.retryable = options.retryable ?? false;
    this.statusCode = options.statusCode;
  }
}

/**
 * Raised when a response cannot be parsed or does not match the expected contract.
 */
export class PublicApiResponseError extends PublicApiClientError {}
