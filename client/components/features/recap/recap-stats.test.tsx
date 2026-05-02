import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import RecapStats from './recap-stats';

describe('RecapStats', () => {
  it('renders progress bar with ratio', () => {
    render(<RecapStats ratio={75} sports={[{ name: 'running', total: 8 }]} />);
    expect(screen.getByText('75% des entraînements complétés')).toBeInTheDocument();
  });

  it('renders sport breakdown', () => {
    render(<RecapStats ratio={80} sports={[{ name: 'football', total: 4 }, { name: 'running', total: 2 }]} />);
    expect(screen.getByText('football')).toBeInTheDocument();
    expect(screen.getByText('running')).toBeInTheDocument();
    expect(screen.getByText('4 séances')).toBeInTheDocument();
  });

  it('shows empty message when no sports', () => {
    render(<RecapStats ratio={0} sports={[]} />);
    expect(screen.getByText(/aucun entraînement validé/i)).toBeInTheDocument();
  });
});
