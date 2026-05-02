import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiClient } from './api-client';

vi.mock('next-auth/react', () => ({
  getSession: vi.fn().mockResolvedValue({ accessToken: 'test-token' }),
}));

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('apiClient', () => {
  beforeEach(() => {
    mockFetch.mockReset();
  });

  it('get should include Bearer token in headers', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => [{ id: 1 }],
    });

    const result = await apiClient.get('/sports');
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/sports'),
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: 'Bearer test-token' }),
      }),
    );
    expect(result).toEqual([{ id: 1 }]);
  });

  it('post should send JSON body', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 201,
      json: async () => ({ id: 2 }),
    });

    await apiClient.post('/trainings', { title: 'Run' });
    expect(mockFetch).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ method: 'POST', body: '{"title":"Run"}' }),
    );
  });

  it('should throw on non-ok response', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      text: async () => 'Unauthorized',
    });

    await expect(apiClient.get('/protected')).rejects.toThrow('Unauthorized');
  });
});
