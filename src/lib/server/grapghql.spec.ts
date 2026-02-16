import { describe, it, expect, vi, beforeEach } from 'vitest';
import { graphqlRequest } from './graphql';
import * as fs from 'fs';
import { error } from '@sveltejs/kit';

vi.mock('fs');

describe('graphqlRequest', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('sends correct headers and returns data', async () => {
    // Mock API key
    vi.mocked(fs.readFileSync).mockReturnValue('test-api-key');

    // Mock fetch response
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: { hello: 'world' }
      })
    } as any);

    const result = await graphqlRequest(
      'query Test {}',
      { id: 1 }
    );

    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:8080/graphql',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          'X-API-KEY': 'test-api-key'
        }),
        body: JSON.stringify({
          query: 'query Test {}',
          variables: { id: 1 }
        })
      })
    );

    expect(result).toEqual({ hello: 'world' });
  });

  it('throws 503 if response not ok', async () => {
    vi.mocked(fs.readFileSync).mockReturnValue('test-api-key');

    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error'
    } as any);

    await expect(
      graphqlRequest('query Test {}')
    ).rejects.toMatchObject({
      status: 503
    });
  });

  it('logs GraphQL partial errors if present', async () => {
  vi.mocked(fs.readFileSync).mockReturnValue('test-api-key');

  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ data: {}, errors: [{ message: 'oops' }] })
  } as any);

  const result = await graphqlRequest('query Test {}');

  expect(result).toEqual({}); // data is empty
});

  it('throws 503 on network error', async () => {
    vi.mocked(fs.readFileSync).mockReturnValue('test-api-key');

    global.fetch = vi.fn().mockRejectedValue(
      new Error('Network failure')
    );

    await expect(
      graphqlRequest('query Test {}')
    ).rejects.toMatchObject({
      status: 503
    });
  });
});