import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import TrainingForm from './training-form';

const mockMutateAsync = vi.fn().mockResolvedValue({});

vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock('@/hooks/use-sports', () => ({
  useSports: () => ({ data: [{ id: 1, name: 'running' }] }),
}));
vi.mock('@/hooks/use-trainings', () => ({
  useCreateTraining: () => ({ mutateAsync: mockMutateAsync }),
  useUpdateTraining: () => ({ mutateAsync: mockMutateAsync }),
}));

describe('TrainingForm', () => {
  it('renders create form when open', () => {
    render(<TrainingForm open={true} onClose={vi.fn()} defaultDate="2026-05-01" />);
    expect(screen.getByText('Nouvel entraînement')).toBeInTheDocument();
  });

  it('renders edit form when training is provided', () => {
    const training = { id: 1, title: 'My Run', date: '2026-05-01', duration: 45, isCompleted: false, sport: { name: 'running' } };
    render(<TrainingForm open={true} onClose={vi.fn()} defaultDate="2026-05-01" training={training} />);
    expect(screen.getByText("Modifier l'entraînement")).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(<TrainingForm open={false} onClose={vi.fn()} defaultDate="2026-05-01" />);
    expect(screen.queryByText('Nouvel entraînement')).not.toBeInTheDocument();
  });

  it('renders form fields', () => {
    render(<TrainingForm open={true} onClose={vi.fn()} defaultDate="2026-05-01" />);
    expect(screen.getByText('Titre')).toBeInTheDocument();
    expect(screen.getByText('Sport')).toBeInTheDocument();
    expect(screen.getByText(/Durée/)).toBeInTheDocument();
  });

  it('renders submit button with add label', () => {
    render(<TrainingForm open={true} onClose={vi.fn()} defaultDate="2026-05-01" />);
    expect(screen.getByRole('button', { name: /ajouter/i })).toBeInTheDocument();
  });
});
