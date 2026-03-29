import { JsonPlaceholderClient } from '../../integrations/json-placeholder';
import { PostsService } from './posts.service';

describe('PostsService', () => {
  it('should return a post from the upstream client', async () => {
    const client = {
      getPost: jest.fn().mockResolvedValue({
        body: 'body copy',
        id: 1,
        title: 'hello world',
        userId: 9,
      }),
    } as unknown as JsonPlaceholderClient;

    const service = new PostsService(client);

    await expect(service.getPost(1)).resolves.toEqual({
      body: 'body copy',
      id: 1,
      title: 'hello world',
      userId: 9,
    });
  });

  it('should propagate upstream failures', async () => {
    const client = {
      getPost: jest.fn().mockRejectedValue(new Error('Upstream failed')),
    } as unknown as JsonPlaceholderClient;

    const service = new PostsService(client);

    await expect(service.getPost(1)).rejects.toThrow('Upstream failed');
  });
});
