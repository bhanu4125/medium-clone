import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiClientError, apiRequest } from './api';

describe('apiRequest', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('sends credentials: include and parses JSON response', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ status: 'ok' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const res = await apiRequest<{ status: string }>('/health');
    expect(res.status).toBe('ok');
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/health'),
      expect.objectContaining({ credentials: 'include' }),
    );
  });

  it('throws ApiClientError with server error message and code', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 401,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({
          error: { code: 'UNAUTHORIZED', message: 'Invalid credentials' },
        }),
      }),
    );

    await expect(apiRequest('/auth/me')).rejects.toMatchObject({
      name: 'ApiClientError',
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'Invalid credentials',
    });
    expect(new ApiClientError('err', 400)).toBeInstanceOf(Error);
  });
});

