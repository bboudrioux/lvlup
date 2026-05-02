import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SportPage from './page';

const mockPush = vi.fn();
const mockMutateAsync = vi.fn().mockResolvedValue({});

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush }) }));
vi.mock('sonner', () => ({ toast: { error: vi.fn(), success: vi.fn() } }));
vi.mock('@/hooks/use-sports', () => ({
  useSports: () => ({
    data: [
      { id: 1, name: 'running' },
      { id: 2, name: 'football' },
    ],
  }),
  useAddUserSport: () => ({ mutateAsync: mockMutateAsync }),
}));

describe('SportPage', () => {
  it('renders sport options', () => {
    render(<SportPage />);
    expect(screen.getByText('running')).toBeInTheDocument();
    expect(screen.getByText('football')).toBeInTheDocument();
  });

  it('submit button is disabled when no sport selected', () => {
    render(<SportPage />);
    expect(screen.getByRole('button', { name: /continuer/i })).toBeDisabled();
  });

  it('enables button when sport is selected', () => {
    render(<SportPage />);
    fireEvent.click(screen.getByText('running'));
    expect(screen.getByRole('button', { name: /continuer/i })).not.toBeDisabled();
  });

  it('deselects sport when clicked again', () => {
    render(<SportPage />);
    fireEvent.click(screen.getByText('running'));
    fireEvent.click(screen.getByText('running'));
    expect(screen.getByRole('button', { name: /continuer/i })).toBeDisabled();
  });
});
