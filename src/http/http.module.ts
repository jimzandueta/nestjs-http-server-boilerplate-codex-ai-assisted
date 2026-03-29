import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';

/**
 * Hosts HTTP-level shared controllers and adapters.
 */
@Module({
  controllers: [HealthController],
})
export class HttpModule {}
