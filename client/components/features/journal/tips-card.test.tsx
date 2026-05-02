import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import TipsCard from './tips-card';

describe('TipsCard', () => {
  it('renders tip type and content', () => {
    render(<TipsCard tip={{ id: 1, type: 'Entraînement', content: 'Hydrate yourself regularly.' }} />);
    expect(screen.getByText('Entraînement')).toBeInTheDocument();
    expect(screen.getByText('Hydrate yourself regularly.')).toBeInTheDocument();
  });

  it('renders rest tip', () => {
    render(<TipsCard tip={{ id: 2, type: 'Repos', content: 'Sleep 8 hours.' }} />);
    expect(screen.getByText('Repos')).toBeInTheDocument();
    expect(screen.getByText('Sleep 8 hours.')).toBeInTheDocument();
  });
});
