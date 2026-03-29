import { Injectable } from '@nestjs/common';
import {
  JsonPlaceholderClient,
  JsonPlaceholderPost,
} from '../../clients/json-placeholder';

/**
 * Coordinates post queries for the HTTP layer.
 */
@Injectable()
export class PostsService {
  constructor(
    private readonly jsonPlaceholderClient: JsonPlaceholderClient,
  ) {}

  /**
   * Fetches a post from the configured upstream integration.
   */
  public async getPost(postId: number): Promise<JsonPlaceholderPost> {
    return this.jsonPlaceholderClient.getPost(postId);
  }
}
