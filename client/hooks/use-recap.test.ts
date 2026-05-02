import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import React from 'react';
import { useRatio, useRecap } from './use-recap';

const server = setupServer(
  http.post('http://localhost:3001/api/users/ratio', () =>
    HttpResponse.json(75),
  ),
  http.post('http://localhost:3001/api/users/recap', () =>
    HttpResponse.json([{ name: 'running', total: 8 }]),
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

describe('useRatio', () => {
  it('should fetch completion ratio', async () => {
    const { result } = renderHook(() => useRatio('2026-05-01', '2026-05-31'), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBe(75);
  });
});

describe('useRecap', () => {
  it('should fetch sport recap', async () => {
    const { result } = renderHook(() => useRecap('2026-05-01', '2026-05-31'), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toHaveLength(1);
    expect(result.current.data![0].name).toBe('running');
  });
});
