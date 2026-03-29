import { Module } from '@nestjs/common';
import { JsonPlaceholderClient } from './json-placeholder.client';

/**
 * Nest module that exposes the JSONPlaceholder API client.
 */
@Module({
  providers: [
    {
      provide: JsonPlaceholderClient,
      useFactory: () => new JsonPlaceholderClient(),
    },
  ],
  exports: [JsonPlaceholderClient],
})
export class JsonPlaceholderModule {}
