import { Module } from '@nestjs/common';
import { AppConfigModule } from './common/config';
import { AppLoggerModule } from './common/logging';
import { HttpModule } from './http';
import { PostsModule } from './modules/posts/posts.module';

/**
 * Root Nest module for composing feature modules and external integrations.
 */
@Module({
  imports: [AppConfigModule, AppLoggerModule, HttpModule, PostsModule],
})
export class AppModule {}
