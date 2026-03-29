import {
  JsonPlaceholderClient as ClientFromClients,
  JsonPlaceholderModule as ModuleFromClients,
} from './clients/json-placeholder';
import { AppConfigService } from './common/config';
import { PublicApiClientError } from './common/errors';
import { HttpClient } from './common/http';
import { AppLoggerService } from './common/logging';
import { PublicApiExceptionFilter } from './errors';
import { HealthController, HttpModule } from './http';
import { JsonPlaceholderClient as ClientFromIntegrationFile } from './integrations/json-placeholder/json-placeholder.client';
import { JsonPlaceholderModule as ModuleFromIntegrationFile } from './integrations/json-placeholder/json-placeholder.module';
import { JsonPlaceholderClient as ClientFromIntegrationIndex } from './integrations/json-placeholder';
import { PublicApiRequestError } from './common/errors/public-api-client.error';

describe('barrel and compatibility exports', () => {
  it('should expose expected symbols from barrel files', () => {
    expect(HttpClient).toBeDefined();
    expect(AppConfigService).toBeDefined();
    expect(AppLoggerService).toBeDefined();
    expect(PublicApiExceptionFilter).toBeDefined();
    expect(HealthController).toBeDefined();
    expect(HttpModule).toBeDefined();
    expect(PublicApiClientError).toBeDefined();
  });

  it('should keep integration wrappers aligned with client exports', () => {
    expect(ClientFromIntegrationIndex).toBe(ClientFromClients);
    expect(ClientFromIntegrationFile).toBe(ClientFromClients);
    expect(ModuleFromIntegrationFile).toBe(ModuleFromClients);
  });

  it('should construct request errors with explicit retryability overrides', () => {
    const error = new PublicApiRequestError(
      'failed',
      { apiName: 'Example', operationName: 'doThing' },
      { retryable: true },
    );

    expect(error.retryable).toBe(true);
  });

  it('should default request errors to non-retryable when retryability is omitted', () => {
    const error = new PublicApiRequestError(
      'failed',
      { apiName: 'Example', operationName: 'doThing' },
    );

    expect(error.retryable).toBe(false);
  });
});
