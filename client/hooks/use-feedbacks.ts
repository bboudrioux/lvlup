import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export interface Feedback {
  id: number;
  duration: number;
  global: 'EASY' | 'MEDIUM' | 'HARD';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  after: 'TIRED' | 'GOOD' | 'PERFECT';
  details?: string;
  trainingId: number;
  training: { title: string; sport: { name: string } };
}

export interface CreateFeedbackPayload {
  duration: number;
  global: 'EASY' | 'MEDIUM' | 'HARD';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  after: 'TIRED' | 'GOOD' | 'PERFECT';
  details?: string;
  trainingId: number;
}

export function useFeedbacksByDay(day: string) {
  return useQuery({
    queryKey: ['feedbacks', 'day', day],
    queryFn: () => apiClient.get<Feedback[]>(`/feedbacks/day/${day}`),
    enabled: !!day,
  });
}

export function useCreateFeedback() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateFeedbackPayload) => apiClient.post<Feedback>('/feedbacks', payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['feedbacks'] });
      qc.invalidateQueries({ queryKey: ['trainings'] });
      qc.invalidateQueries({ queryKey: ['recap'] });
    },
  });
}

export function useDeleteFeedback() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => apiClient.delete(`/feedbacks/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['feedbacks'] });
      qc.invalidateQueries({ queryKey: ['trainings'] });
      qc.invalidateQueries({ queryKey: ['recap'] });
    },
  });
}
