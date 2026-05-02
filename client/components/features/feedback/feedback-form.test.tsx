import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FeedbackForm from './feedback-form';

const mockMutateAsync = vi.fn().mockResolvedValue({});
const mockPush = vi.fn();

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush }) }));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock('@/hooks/use-feedbacks', () => ({
  useCreateFeedback: () => ({ mutateAsync: mockMutateAsync }),
}));

describe('FeedbackForm', () => {
  it('renders form fields', () => {
    render(<FeedbackForm trainingId={1} />);
    expect(screen.getByText(/Durée réelle/)).toBeInTheDocument();
    expect(screen.getByText(/Ressenti global/)).toBeInTheDocument();
    expect(screen.getByText(/Difficulté/)).toBeInTheDocument();
    expect(screen.getByText(/Comment tu te sens/)).toBeInTheDocument();
    expect(screen.getByText(/Notes/)).toBeInTheDocument();
  });

  it('renders submit button', () => {
    render(<FeedbackForm trainingId={1} />);
    expect(screen.getByRole('button', { name: /Enregistrer le feedback/i })).toBeInTheDocument();
  });

  it('renders duration input with default value', () => {
    render(<FeedbackForm trainingId={1} />);
    const input = screen.getByDisplayValue('30');
    expect(input).toBeInTheDocument();
  });

  it('allows updating duration value', () => {
    render(<FeedbackForm trainingId={1} />);
    const input = screen.getByDisplayValue('30');
    fireEvent.change(input, { target: { value: '60' } });
    expect(screen.getByDisplayValue('60')).toBeInTheDocument();
  });
});
