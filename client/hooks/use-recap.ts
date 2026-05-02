import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface RecapSport { name: string; total: number; }

export function useRatio(firstDay: string, lastDay: string) {
  return useQuery({
    queryKey: ['recap', 'ratio', firstDay, lastDay],
    queryFn: () => apiClient.post<number>('/users/ratio', { firstDay, lastDay }),
    enabled: !!firstDay && !!lastDay,
  });
}

export function useRecap(firstDay: string, lastDay: string) {
  return useQuery({
    queryKey: ['recap', 'sports', firstDay, lastDay],
    queryFn: () => apiClient.post<RecapSport[]>('/users/recap', { firstDay, lastDay }),
    enabled: !!firstDay && !!lastDay,
  });
}
