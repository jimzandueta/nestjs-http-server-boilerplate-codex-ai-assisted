import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import {
  PublicApiClientError,
  PublicApiConfigurationError,
  PublicApiRequestError,
  PublicApiResponseError,
  PublicApiValidationError,
} from '../common/errors';

interface ErrorResponseBody {
  errorCode: string;
  message: string;
  path: string;
  statusCode: number;
  timestamp: string;
}

interface RequestLike {
  url: string;
}

interface ResponseLike {
  status(code: number): {
    json(body: ErrorResponseBody): void;
  };
}

/**
 * Maps public API client errors into stable HTTP responses.
 */
@Catch(PublicApiClientError)
export class PublicApiExceptionFilter implements ExceptionFilter {
  public catch(exception: PublicApiClientError, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const request = context.getRequest<RequestLike>();
    const response = context.getResponse<ResponseLike>();

    const statusCode = resolveStatusCode(exception);
    const errorCode = resolveErrorCode(exception);

    const body: ErrorResponseBody = {
      errorCode,
      message: exception.message,
      path: request.url,
      statusCode,
      timestamp: new Date().toISOString(),
    };

    response.status(statusCode).json(body);
  }
}

function resolveStatusCode(error: PublicApiClientError): number {
  if (error instanceof PublicApiValidationError) {
    return HttpStatus.BAD_REQUEST;
  }

  if (error instanceof PublicApiRequestError) {
    if (error.statusCode === HttpStatus.NOT_FOUND) {
      return HttpStatus.NOT_FOUND;
    }

    return HttpStatus.BAD_GATEWAY;
  }

  if (error instanceof PublicApiResponseError) {
    return HttpStatus.BAD_GATEWAY;
  }

  if (error instanceof PublicApiConfigurationError) {
    return HttpStatus.INTERNAL_SERVER_ERROR;
  }

  return HttpStatus.INTERNAL_SERVER_ERROR;
}

function resolveErrorCode(error: PublicApiClientError): string {
  if (error instanceof PublicApiValidationError) {
    return 'PUBLIC_API_VALIDATION_ERROR';
  }

  if (error instanceof PublicApiRequestError) {
    return 'PUBLIC_API_REQUEST_ERROR';
  }

  if (error instanceof PublicApiResponseError) {
    return 'PUBLIC_API_RESPONSE_ERROR';
  }

  if (error instanceof PublicApiConfigurationError) {
    return 'PUBLIC_API_CONFIGURATION_ERROR';
  }

  return 'PUBLIC_API_CLIENT_ERROR';
}
