import { Module } from '@nestjs/common';
import { JsonPlaceholderModule } from '../../clients/json-placeholder';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';

/**
 * Feature module for post-related HTTP routes.
 */
@Module({
  imports: [JsonPlaceholderModule],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}
