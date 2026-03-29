import { Global, Module } from '@nestjs/common';
import { AppConfigModule } from '../config';
import { AppLoggerService } from './app-logger.service';

/**
 * Global module that provides the application logger.
 */
@Global()
@Module({
  imports: [AppConfigModule],
  providers: [AppLoggerService],
  exports: [AppLoggerService],
})
export class AppLoggerModule {}
