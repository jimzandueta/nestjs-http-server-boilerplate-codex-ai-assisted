import { AppModule } from './app.module';
import { JsonPlaceholderModule } from './clients/json-placeholder';
import { AppConfigModule } from './common/config';
import { AppLoggerModule } from './common/logging';
import { HttpModule } from './http';
import { PostsModule } from './modules/posts/posts.module';
import { JsonPlaceholderClient } from './clients/json-placeholder/json-placeholder.client';

describe('module smoke checks', () => {
  it('should expose root and feature modules', () => {
    expect(AppModule).toBeDefined();
    expect(AppConfigModule).toBeDefined();
    expect(AppLoggerModule).toBeDefined();
    expect(HttpModule).toBeDefined();
    expect(JsonPlaceholderModule).toBeDefined();
    expect(PostsModule).toBeDefined();
  });

  it('should build the JsonPlaceholder client from module provider metadata', () => {
    const providers = Reflect.getMetadata('providers', JsonPlaceholderModule) as Array<{
      provide: unknown;
      useFactory: () => unknown;
    }>;

    const provider = providers[0];
    expect(provider.provide).toBe(JsonPlaceholderClient);
    expect(provider.useFactory()).toBeInstanceOf(JsonPlaceholderClient);
  });
});
