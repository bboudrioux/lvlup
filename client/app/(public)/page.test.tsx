import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import LandingPage from './page';

vi.mock('next/link', () => ({
  default: ({ href, children }: any) => <a href={href}>{children}</a>,
}));

describe('LandingPage', () => {
  it('renders hero title', () => {
    render(<LandingPage />);
    expect(screen.getByText(/compagnon de ton activité sportive/i)).toBeInTheDocument();
  });

  it('renders sign up and login links', () => {
    render(<LandingPage />);
    const signupLinks = screen.getAllByRole('link', { name: /inscrire/i });
    expect(signupLinks.length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /connecter/i })).toBeInTheDocument();
  });

  it('renders 4 feature cards', () => {
    render(<LandingPage />);
    expect(screen.getByText(/Journal d'entraînements/i)).toBeInTheDocument();
    expect(screen.getByText(/Modèles réutilisables/i)).toBeInTheDocument();
    expect(screen.getByText(/Suis ta progression/i)).toBeInTheDocument();
    expect(screen.getByText(/Conseils personnalisés/i)).toBeInTheDocument();
  });
});
