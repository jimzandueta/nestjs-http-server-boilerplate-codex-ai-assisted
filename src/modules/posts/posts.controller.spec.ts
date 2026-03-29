import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';

describe('PostsController', () => {
  it('should delegate to PostsService#getPost', async () => {
    const service = {
      getPost: jest.fn().mockResolvedValue({
        body: 'body copy',
        id: 1,
        title: 'hello world',
        userId: 9,
      }),
    } as unknown as PostsService;

    const controller = new PostsController(service);

    await expect(controller.getPost(1)).resolves.toEqual({
      body: 'body copy',
      id: 1,
      title: 'hello world',
      userId: 9,
    });
    expect((service.getPost as jest.Mock)).toHaveBeenCalledWith(1);
  });
});
