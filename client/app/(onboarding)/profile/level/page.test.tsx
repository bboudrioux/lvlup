import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import LevelPage from './page';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock('sonner', () => ({ toast: { error: vi.fn() } }));
vi.mock('@/lib/api-client', () => ({ apiClient: { patch: vi.fn().mockResolvedValue({}) } }));

describe('LevelPage', () => {
  it('renders 3 level options', () => {
    render(<LevelPage />);
    expect(screen.getByText('Débutant')).toBeInTheDocument();
    expect(screen.getByText('Intermédiaire')).toBeInTheDocument();
    expect(screen.getByText('Confirmé')).toBeInTheDocument();
  });

  it('submit button is disabled until a level is selected', () => {
    render(<LevelPage />);
    expect(screen.getByRole('button', { name: /commencer/i })).toBeDisabled();
    fireEvent.click(screen.getByText('Débutant'));
    expect(screen.getByRole('button', { name: /commencer/i })).not.toBeDisabled();
  });
});
