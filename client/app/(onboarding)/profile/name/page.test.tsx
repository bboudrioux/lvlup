import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import NamePage from './page';

const mockPush = vi.fn();
const mockPatch = vi.fn().mockResolvedValue({});

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush }) }));
vi.mock('sonner', () => ({ toast: { error: vi.fn(), success: vi.fn() } }));
vi.mock('@/lib/api-client', () => ({ apiClient: { patch: () => mockPatch() } }));

describe('NamePage', () => {
  it('renders name input and submit button', () => {
    render(<NamePage />);
    expect(screen.getByLabelText(/comment tu t'appelles/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /continuer/i })).toBeInTheDocument();
  });

  it('button is disabled when name is empty', () => {
    render(<NamePage />);
    expect(screen.getByRole('button', { name: /continuer/i })).toBeDisabled();
  });

  it('button enables when name is typed', () => {
    render(<NamePage />);
    fireEvent.change(screen.getByLabelText(/comment tu t'appelles/i), { target: { value: 'Brian' } });
    expect(screen.getByRole('button', { name: /continuer/i })).not.toBeDisabled();
  });

  it('navigates to /profile/sport on success', async () => {
    render(<NamePage />);
    fireEvent.change(screen.getByLabelText(/comment tu t'appelles/i), { target: { value: 'Brian' } });
    fireEvent.click(screen.getByRole('button', { name: /continuer/i }));
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith('/profile/sport'));
  });
});
