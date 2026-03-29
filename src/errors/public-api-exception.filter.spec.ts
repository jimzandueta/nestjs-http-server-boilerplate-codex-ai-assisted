import { ArgumentsHost } from '@nestjs/common';
import {
  PublicApiClientError,
  PublicApiConfigurationError,
  PublicApiRequestError,
  PublicApiResponseError,
  PublicApiValidationError,
} from '../common/errors';
import { PublicApiExceptionFilter } from './public-api-exception.filter';

describe('PublicApiExceptionFilter', () => {
  it('should map validation errors to 400', () => {
    const filter = new PublicApiExceptionFilter();
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });

    const host = createHttpHost('/posts/abc', status);
    const error = new PublicApiValidationError(
      'Invalid post id',
      { apiName: 'JSONPlaceholder', operationName: 'getPost' },
    );

    filter.catch(error, host);

    expect(status).toHaveBeenCalledWith(400);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        errorCode: 'PUBLIC_API_VALIDATION_ERROR',
        message: 'Invalid post id',
        path: '/posts/abc',
        statusCode: 400,
      }),
    );
  });

  it('should map upstream request errors to 502 by default', () => {
    const filter = new PublicApiExceptionFilter();
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });

    const host = createHttpHost('/posts/1', status);
    const error = new PublicApiRequestError(
      'Upstream unavailable',
      { apiName: 'JSONPlaceholder', operationName: 'getPost' },
      { statusCode: 503, retryable: true },
    );

    filter.catch(error, host);

    expect(status).toHaveBeenCalledWith(502);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        errorCode: 'PUBLIC_API_REQUEST_ERROR',
        message: 'Upstream unavailable',
        path: '/posts/1',
        statusCode: 502,
      }),
    );
  });

  it('should map upstream 404 errors to 404', () => {
    const filter = new PublicApiExceptionFilter();
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });

    const host = createHttpHost('/posts/999', status);
    const error = new PublicApiRequestError(
      'Not found',
      { apiName: 'JSONPlaceholder', operationName: 'getPost' },
      { statusCode: 404, retryable: false },
    );

    filter.catch(error, host);

    expect(status).toHaveBeenCalledWith(404);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        errorCode: 'PUBLIC_API_REQUEST_ERROR',
        statusCode: 404,
      }),
    );
  });

  it('should map response errors to 502', () => {
    const filter = new PublicApiExceptionFilter();
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });

    const host = createHttpHost('/posts/1', status);
    const error = new PublicApiResponseError(
      'Invalid payload',
      { apiName: 'JSONPlaceholder', operationName: 'getPost' },
    );

    filter.catch(error, host);

    expect(status).toHaveBeenCalledWith(502);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        errorCode: 'PUBLIC_API_RESPONSE_ERROR',
        statusCode: 502,
      }),
    );
  });

  it('should map configuration errors to 500', () => {
    const filter = new PublicApiExceptionFilter();
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });

    const host = createHttpHost('/posts/1', status);
    const error = new PublicApiConfigurationError(
      'Missing config',
      { apiName: 'JSONPlaceholder', operationName: 'constructor' },
    );

    filter.catch(error, host);

    expect(status).toHaveBeenCalledWith(500);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        errorCode: 'PUBLIC_API_CONFIGURATION_ERROR',
        statusCode: 500,
      }),
    );
  });

  it('should map unknown public-api client errors to generic 500 responses', () => {
    const filter = new PublicApiExceptionFilter();
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });

    const host = createHttpHost('/posts/1', status);
    const error = new PublicApiClientError(
      'Generic failure',
      { apiName: 'JSONPlaceholder', operationName: 'getPost' },
    );

    filter.catch(error, host);

    expect(status).toHaveBeenCalledWith(500);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        errorCode: 'PUBLIC_API_CLIENT_ERROR',
        statusCode: 500,
      }),
    );
  });
});

function createHttpHost(
  path: string,
  status: jest.Mock,
): ArgumentsHost {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ url: path }),
      getResponse: () => ({ status }),
      getNext: () => undefined,
    }),
  } as unknown as ArgumentsHost;
}
