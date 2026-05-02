import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Tip { id: number; type: string; content: string; }

export function useTips() {
  return useQuery({
    queryKey: ['tips'],
    queryFn: () => apiClient.get<Tip[]>('/tips'),
    staleTime: Infinity,
  });
}
