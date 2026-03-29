import {
  PublicApiResponseError,
  PublicApiValidationError,
} from '../../common/errors';
import { JsonPlaceholderClient } from './json-placeholder.client';

describe('JsonPlaceholderClient', () => {
  it('should return a validated post', async () => {
    const fetchMock = jest.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          body: 'body copy',
          id: 1,
          title: 'hello world',
          userId: 9,
        }),
        { status: 200 },
      ),
    );

    const client = new JsonPlaceholderClient({
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await expect(client.getPost(1)).resolves.toEqual({
      body: 'body copy',
      id: 1,
      title: 'hello world',
      userId: 9,
    });
  });

  it('should reject invalid input before calling the API', async () => {
    const fetchMock = jest.fn();
    const client = new JsonPlaceholderClient({
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await expect(client.getPost(0)).rejects.toBeInstanceOf(PublicApiValidationError);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('should reject responses that do not match the expected contract', async () => {
    const fetchMock = jest.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          body: 'body copy',
          id: '1',
          title: 'hello world',
          userId: 9,
        }),
        { status: 200 },
      ),
    );

    const client = new JsonPlaceholderClient({
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await expect(client.getPost(1)).rejects.toBeInstanceOf(PublicApiResponseError);
  });

  it('should reject non-object responses', async () => {
    const fetchMock = jest.fn().mockResolvedValue(
      new Response(JSON.stringify('not-an-object'), { status: 200 }),
    );

    const client = new JsonPlaceholderClient({
      fetchFn: fetchMock,
      maxRetries: 0,
      timeoutMs: 1_000,
    });

    await expect(client.getPost(1)).rejects.toBeInstanceOf(PublicApiResponseError);
  });
});
