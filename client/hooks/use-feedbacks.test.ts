import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import React from 'react';
import { useFeedbacksByDay, useCreateFeedback, useDeleteFeedback } from './use-feedbacks';

const mockFeedback = { id: 1, duration: 30, global: 'EASY', difficulty: 'MEDIUM', after: 'GOOD', trainingId: 1, training: { title: 'Run', sport: { name: 'running' } } };

const server = setupServer(
  http.get('http://localhost:3001/api/feedbacks/day/2026-05-01', () =>
    HttpResponse.json([mockFeedback]),
  ),
  http.post('http://localhost:3001/api/feedbacks', () =>
    HttpResponse.json({ ...mockFeedback, id: 2 }),
  ),
  http.delete('http://localhost:3001/api/feedbacks/1', () =>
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

describe('useFeedbacksByDay', () => {
  it('should fetch feedbacks for a given day', async () => {
    const { result } = renderHook(() => useFeedbacksByDay('2026-05-01'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toHaveLength(1);
    expect(result.current.data![0].training.title).toBe('Run');
  });
});

describe('useCreateFeedback', () => {
  it('should create a feedback', async () => {
    const { result } = renderHook(() => useCreateFeedback(), { wrapper: createWrapper() });
    await act(async () => {
      const data = await result.current.mutateAsync({ duration: 30, global: 'EASY', difficulty: 'MEDIUM', after: 'GOOD', trainingId: 1 });
      expect(data.id).toBe(2);
    });
  });
});

describe('useDeleteFeedback', () => {
  it('should delete a feedback', async () => {
    const { result } = renderHook(() => useDeleteFeedback(), { wrapper: createWrapper() });
    await act(async () => {
      await result.current.mutateAsync(1);
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});
