import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import React from 'react';
import { useTrainingsByDay, useTraining, useScore, useCreateTraining, useDeleteTraining, useUpdateTraining } from './use-trainings';

const mockTraining = { id: 1, title: 'Morning Run', date: '2026-05-01', duration: 30, isCompleted: false, sport: { name: 'running' } };

const server = setupServer(
  http.get('http://localhost:3001/api/trainings/day/2026-05-01', () =>
    HttpResponse.json([mockTraining]),
  ),
  http.get('http://localhost:3001/api/trainings/1', () =>
    HttpResponse.json(mockTraining),
  ),
  http.get('http://localhost:3001/api/trainings/score/me', () =>
    HttpResponse.json(150),
  ),
  http.post('http://localhost:3001/api/trainings', () =>
    HttpResponse.json({ ...mockTraining, id: 2, title: 'New Training' }),
  ),
  http.patch('http://localhost:3001/api/trainings/1', () =>
    HttpResponse.json({ ...mockTraining, title: 'Updated Run' }),
  ),
  http.delete('http://localhost:3001/api/trainings/1', () =>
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

describe('useTrainingsByDay', () => {
  it('should fetch trainings for a given day', async () => {
    const { result } = renderHook(() => useTrainingsByDay('2026-05-01'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toHaveLength(1);
    expect(result.current.data![0].title).toBe('Morning Run');
  });
});

describe('useTraining', () => {
  it('should fetch a single training by id', async () => {
    const { result } = renderHook(() => useTraining(1), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.title).toBe('Morning Run');
  });
});

describe('useScore', () => {
  it('should fetch user score', async () => {
    const { result } = renderHook(() => useScore(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBe(150);
  });
});

describe('useCreateTraining', () => {
  it('should create a training', async () => {
    const { result } = renderHook(() => useCreateTraining(), { wrapper: createWrapper() });
    await act(async () => {
      const data = await result.current.mutateAsync({ title: 'New Training', date: '2026-05-01', duration: 30, sportId: 1 });
      expect(data.title).toBe('New Training');
    });
  });
});

describe('useUpdateTraining', () => {
  it('should update a training', async () => {
    const { result } = renderHook(() => useUpdateTraining(), { wrapper: createWrapper() });
    await act(async () => {
      const data = await result.current.mutateAsync({ id: 1, title: 'Updated Run' });
      expect(data.title).toBe('Updated Run');
    });
  });
});

describe('useDeleteTraining', () => {
  it('should delete a training', async () => {
    const { result } = renderHook(() => useDeleteTraining(), { wrapper: createWrapper() });
    await act(async () => {
      await result.current.mutateAsync(1);
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});
