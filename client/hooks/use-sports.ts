import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Sport { id: number; name: string; }

export function useSports() {
  return useQuery({
    queryKey: ['sports'],
    queryFn: () => apiClient.get<Sport[]>('/sports'),
  });
}

export function useUserSports() {
  return useQuery({
    queryKey: ['sports', 'me'],
    queryFn: () => apiClient.get<{ sport: Sport }[]>('/sports/me'),
  });
}

export function useAddUserSport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (sportId: number) => apiClient.post('/sports/me', { sportId }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['sports', 'me'] }),
  });
}

export function useRemoveUserSport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (sportId: number) => apiClient.delete(`/sports/me/${sportId}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['sports', 'me'] }),
  });
}
