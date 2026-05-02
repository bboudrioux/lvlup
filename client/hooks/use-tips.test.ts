import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import React from 'react';
import { useTips } from './use-tips';

const server = setupServer(
  http.get('http://localhost:3001/api/tips', () =>
    HttpResponse.json([
      { id: 1, type: 'Entraînement', content: 'Warm up before training.' },
      { id: 2, type: 'Repos', content: 'Sleep is important.' },
    ]),
  ),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

function createWrapper() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useTips', () => {
  it('should fetch tips', async () => {
    const { result } = renderHook(() => useTips(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toHaveLength(2);
    expect(result.current.data![0].type).toBe('Entraînement');
  });
});
