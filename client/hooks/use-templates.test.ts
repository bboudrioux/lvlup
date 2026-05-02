import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import React from 'react';
import { useTemplates, useTemplate, useCreateTemplate, useUpdateTemplate, useDeleteTemplate } from './use-templates';

const mockTemplate = { id: 1, title: 'Weekly Run', sport: { id: 1, name: 'running' } };

const server = setupServer(
  http.get('http://localhost:3001/api/templates', () =>
    HttpResponse.json([mockTemplate]),
  ),
  http.get('http://localhost:3001/api/templates/1', () =>
    HttpResponse.json(mockTemplate),
  ),
  http.post('http://localhost:3001/api/templates', () =>
    HttpResponse.json({ ...mockTemplate, id: 2, title: 'New Template' }),
  ),
  http.patch('http://localhost:3001/api/templates/1', () =>
    HttpResponse.json({ ...mockTemplate, title: 'Updated Template' }),
  ),
  http.delete('http://localhost:3001/api/templates/1', () =>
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

describe('useTemplates', () => {
  it('should fetch user templates', async () => {
    const { result } = renderHook(() => useTemplates(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data![0].title).toBe('Weekly Run');
  });
});

describe('useTemplate', () => {
  it('should fetch a single template by id', async () => {
    const { result } = renderHook(() => useTemplate(1), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.title).toBe('Weekly Run');
  });
});

describe('useCreateTemplate', () => {
  it('should create a template', async () => {
    const { result } = renderHook(() => useCreateTemplate(), { wrapper: createWrapper() });
    await act(async () => {
      const data = await result.current.mutateAsync({ title: 'New Template', sportId: 1 });
      expect(data.title).toBe('New Template');
    });
  });
});

describe('useUpdateTemplate', () => {
  it('should update a template', async () => {
    const { result } = renderHook(() => useUpdateTemplate(), { wrapper: createWrapper() });
    await act(async () => {
      const data = await result.current.mutateAsync({ id: 1, title: 'Updated Template' });
      expect(data.title).toBe('Updated Template');
    });
  });
});

describe('useDeleteTemplate', () => {
  it('should delete a template', async () => {
    const { result } = renderHook(() => useDeleteTemplate(), { wrapper: createWrapper() });
    await act(async () => {
      await result.current.mutateAsync(1);
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});
