import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Training {
  id: number;
  title: string;
  date: string;
  duration: number;
  details?: string;
  timeOfDay?: string;
  isCompleted: boolean;
  sport: { name: string };
}

export interface CreateTrainingPayload {
  title: string;
  date: string;
  duration: number;
  details?: string;
  timeOfDay?: string;
  sportId: number;
}

export function useTrainingsByDay(day: string) {
  return useQuery({
    queryKey: ['trainings', 'day', day],
    queryFn: () => apiClient.get<Training[]>(`/trainings/day/${day}`),
    enabled: !!day,
  });
}

export function useTrainingInterval(firstDay: string, lastDay: string) {
  return useQuery({
    queryKey: ['trainings', 'interval', firstDay, lastDay],
    queryFn: () => apiClient.post<{ date: string }[]>('/trainings/interval', { firstDay, lastDay }),
    enabled: !!firstDay && !!lastDay,
  });
}

export function useTraining(id: number) {
  return useQuery({
    queryKey: ['trainings', id],
    queryFn: () => apiClient.get<Training>(`/trainings/${id}`),
    enabled: !!id,
  });
}

export function useScore() {
  return useQuery({
    queryKey: ['trainings', 'score'],
    queryFn: () => apiClient.get<number>('/trainings/score/me'),
  });
}

export function useCreateTraining() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateTrainingPayload) => apiClient.post<Training>('/trainings', payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['trainings'] }),
  });
}

export function useUpdateTraining() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: Partial<CreateTrainingPayload> & { id: number }) =>
      apiClient.patch<Training>(`/trainings/${id}`, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['trainings'] }),
  });
}

export function useDeleteTraining() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => apiClient.delete(`/trainings/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['trainings'] }),
  });
}

export function useMarkTrainingComplete() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isCompleted }: { id: number; isCompleted: boolean }) =>
      apiClient.patch<Training>(`/trainings/${id}/complete`, { isCompleted }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['trainings'] });
      qc.invalidateQueries({ queryKey: ['recap'] });
    },
  });
}
