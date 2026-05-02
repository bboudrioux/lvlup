import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginPage from './page';

const mockSignIn = vi.fn().mockResolvedValue({ ok: true });
const mockPush = vi.fn();

vi.mock('next-auth/react', () => ({ signIn: () => mockSignIn() }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush }) }));
vi.mock('next/link', () => ({ default: ({ children, href }: any) => <a href={href}>{children}</a> }));
vi.mock('sonner', () => ({ toast: { error: vi.fn() } }));

describe('LoginPage', () => {
  it('renders email and password fields', () => {
    render(<LoginPage />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/mot de passe/i)).toBeInTheDocument();
  });

  it('calls signIn and redirects on success', async () => {
    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'a@a.com' } });
    fireEvent.change(screen.getByLabelText(/mot de passe/i), { target: { value: 'pass1234' } });
    fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith('/journal'));
  });
});
