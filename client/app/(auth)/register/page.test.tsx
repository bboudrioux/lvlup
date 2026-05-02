import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import RegisterPage from './page';

const mockSignIn = vi.fn().mockResolvedValue({ ok: true });
const mockPush = vi.fn();
const mockPost = vi.fn().mockResolvedValue({});

vi.mock('next-auth/react', () => ({ signIn: () => mockSignIn() }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush }) }));
vi.mock('next/link', () => ({ default: ({ children, href }: any) => <a href={href}>{children}</a> }));
vi.mock('sonner', () => ({ toast: { error: vi.fn(), success: vi.fn() } }));
vi.mock('@/lib/api-client', () => ({ apiClient: { post: () => mockPost() } }));

describe('RegisterPage', () => {
  it('renders email and password fields', () => {
    render(<RegisterPage />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/mot de passe/i)).toBeInTheDocument();
  });

  it('renders submit button', () => {
    render(<RegisterPage />);
    expect(screen.getByRole('button', { name: /créer mon compte/i })).toBeInTheDocument();
  });

  it('has link to login page', () => {
    render(<RegisterPage />);
    expect(screen.getByRole('link', { name: /se connecter/i })).toBeInTheDocument();
  });

  it('redirects to /profile/name on success', async () => {
    render(<RegisterPage />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@test.com' } });
    fireEvent.change(screen.getByLabelText(/mot de passe/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /créer mon compte/i }));
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith('/profile/name'));
  });
});
