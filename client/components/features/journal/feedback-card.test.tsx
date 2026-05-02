import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FeedbackCard from './feedback-card';

const baseFeedback = {
  id: 1,
  duration: 30,
  global: 'EASY' as const,
  difficulty: 'MEDIUM' as const,
  after: 'GOOD' as const,
  trainingId: 1,
  training: { title: 'Run', sport: { name: 'running' } },
};

describe('FeedbackCard', () => {
  it('renders training title and sport', () => {
    render(<FeedbackCard feedback={baseFeedback} onDelete={vi.fn()} />);
    expect(screen.getByText('Run')).toBeInTheDocument();
    expect(screen.getByText('running')).toBeInTheDocument();
  });

  it('renders global, difficulty, after labels', () => {
    render(<FeedbackCard feedback={baseFeedback} onDelete={vi.fn()} />);
    expect(screen.getByText('Facile')).toBeInTheDocument();
    expect(screen.getByText('Moyen')).toBeInTheDocument();
    expect(screen.getByText('Bien')).toBeInTheDocument();
    expect(screen.getByText('30 min')).toBeInTheDocument();
  });

  it('renders HARD and TIRED labels', () => {
    const feedback = { ...baseFeedback, global: 'HARD' as const, difficulty: 'HARD' as const, after: 'TIRED' as const };
    render(<FeedbackCard feedback={feedback} onDelete={vi.fn()} />);
    expect(screen.getAllByText('Difficile').length).toBe(2);
    expect(screen.getByText('Fatigué(e)')).toBeInTheDocument();
  });

  it('renders PERFECT after label', () => {
    const feedback = { ...baseFeedback, after: 'PERFECT' as const };
    render(<FeedbackCard feedback={feedback} onDelete={vi.fn()} />);
    expect(screen.getByText('Parfait(e)')).toBeInTheDocument();
  });

  it('shows details when present', () => {
    const feedback = { ...baseFeedback, details: 'Great session' };
    render(<FeedbackCard feedback={feedback} onDelete={vi.fn()} />);
    expect(screen.getByText('Great session')).toBeInTheDocument();
  });

  it('calls onDelete with feedback id when trash button clicked', () => {
    const onDelete = vi.fn();
    render(<FeedbackCard feedback={baseFeedback} onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onDelete).toHaveBeenCalledWith(1);
  });
});
