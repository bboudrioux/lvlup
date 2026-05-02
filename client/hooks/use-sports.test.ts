import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import React from 'react';
import { useSports, useUserSports, useAddUserSport, useRemoveUserSport } from './use-sports';

const server = setupServer(
  http.get('http://localhost:3001/api/sports', () =>
    HttpResponse.json([{ id: 1, name: 'running' }, { id: 2, name: 'football' }]),
  ),
  http.get('http://localhost:3001/api/sports/me', () =>
    HttpResponse.json([{ sport: { id: 1, name: 'running' } }]),
  ),
  http.post('http://localhost:3001/api/sports/me', () =>
    HttpResponse.json({}),
  ),
  http.delete('http://localhost:3001/api/sports/me/1', () =>
    HttpResponse.json({}),
  ),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

function createWrapper() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useSports', () => {
  it('should fetch all sports', async () => {
    const { result } = renderHook(() => useSports(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toHaveLength(2);
    expect(result.current.data![0].name).toBe('running');
  });
});

describe('useUserSports', () => {
  it('should fetch user sports', async () => {
    const { result } = renderHook(() => useUserSports(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toHaveLength(1);
    expect(result.current.data![0].sport.name).toBe('running');
  });
});

describe('useAddUserSport', () => {
  it('should add a sport to user', async () => {
    const { result } = renderHook(() => useAddUserSport(), { wrapper: createWrapper() });
    await act(async () => {
      await result.current.mutateAsync(1);
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});

describe('useRemoveUserSport', () => {
  it('should remove a sport from user', async () => {
    const { result } = renderHook(() => useRemoveUserSport(), { wrapper: createWrapper() });
    await act(async () => {
      await result.current.mutateAsync(1);
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});
