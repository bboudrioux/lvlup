import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TrainingCard from './training-card';

const baseTraining = {
  id: 1,
  title: 'Morning Run',
  date: '2026-05-01',
  duration: 30,
  isCompleted: false,
  sport: { name: 'running' },
};

describe('TrainingCard', () => {
  it('renders title, sport and duration', () => {
    render(<TrainingCard training={baseTraining} onEdit={vi.fn()} onDelete={vi.fn()} onComplete={vi.fn()} />);
    expect(screen.getByText('Morning Run')).toBeInTheDocument();
    expect(screen.getByText('running')).toBeInTheDocument();
    expect(screen.getByText('30 min')).toBeInTheDocument();
  });

  it('shows timeOfDay label when present', () => {
    const training = { ...baseTraining, timeOfDay: 'MORNING' };
    render(<TrainingCard training={training} onEdit={vi.fn()} onDelete={vi.fn()} onComplete={vi.fn()} />);
    expect(screen.getByText(/Matin/)).toBeInTheDocument();
  });

  it('shows AFTERNOON label', () => {
    const training = { ...baseTraining, timeOfDay: 'AFTERNOON' };
    render(<TrainingCard training={training} onEdit={vi.fn()} onDelete={vi.fn()} onComplete={vi.fn()} />);
    expect(screen.getByText(/Après-midi/)).toBeInTheDocument();
  });

  it('shows EVENING label', () => {
    const training = { ...baseTraining, timeOfDay: 'EVENING' };
    render(<TrainingCard training={training} onEdit={vi.fn()} onDelete={vi.fn()} onComplete={vi.fn()} />);
    expect(screen.getByText(/Soir/)).toBeInTheDocument();
  });

  it('shows details when present', () => {
    const training = { ...baseTraining, details: 'Easy pace, 5km' };
    render(<TrainingCard training={training} onEdit={vi.fn()} onDelete={vi.fn()} onComplete={vi.fn()} />);
    expect(screen.getByText('Easy pace, 5km')).toBeInTheDocument();
  });

  it('calls onEdit with training id when edit button clicked', () => {
    const onEdit = vi.fn();
    render(<TrainingCard training={baseTraining} onEdit={onEdit} onDelete={vi.fn()} onComplete={vi.fn()} />);
    fireEvent.click(screen.getAllByRole('button')[0]);
    expect(onEdit).toHaveBeenCalledWith(1);
  });

  it('calls onDelete with training id when delete button clicked', () => {
    const onDelete = vi.fn();
    render(<TrainingCard training={baseTraining} onEdit={vi.fn()} onDelete={onDelete} onComplete={vi.fn()} />);
    fireEvent.click(screen.getAllByRole('button')[1]);
    expect(onDelete).toHaveBeenCalledWith(1);
  });

  it('calls onComplete when mark-as-done button clicked', () => {
    const onComplete = vi.fn();
    render(<TrainingCard training={baseTraining} onEdit={vi.fn()} onDelete={vi.fn()} onComplete={onComplete} />);
    fireEvent.click(screen.getByText(/Marquer comme fait/));
    expect(onComplete).toHaveBeenCalledWith(1);
  });

  it('shows feedback link', () => {
    render(<TrainingCard training={baseTraining} onEdit={vi.fn()} onDelete={vi.fn()} onComplete={vi.fn()} />);
    expect(screen.getByText(/Ajouter un feedback/)).toBeInTheDocument();
  });
});
