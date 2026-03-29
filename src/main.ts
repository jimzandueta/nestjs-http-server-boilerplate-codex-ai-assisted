import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AppConfigService } from './common/config';
import { AppLoggerService } from './common/logging';
import { PublicApiExceptionFilter } from './errors';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  const config = app.get(AppConfigService);
  const logger = app.get(AppLoggerService);

  app.useLogger(logger);
  app.useGlobalFilters(new PublicApiExceptionFilter());

  await app.listen(config.port, config.host);
}

void bootstrap();
