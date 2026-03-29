import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { JsonPlaceholderPost } from '../../integrations/json-placeholder';
import { PostsService } from './posts.service';

/**
 * Exposes HTTP endpoints for working with posts.
 */
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  /**
   * Returns a single post by id.
   */
  @Get(':id')
  public async getPost(
    @Param('id', ParseIntPipe) postId: number,
  ): Promise<JsonPlaceholderPost> {
    return this.postsService.getPost(postId);
  }
}
