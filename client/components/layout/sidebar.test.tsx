import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Sidebar from './sidebar';

vi.mock('next/navigation', () => ({ usePathname: () => '/journal' }));
vi.mock('next-auth/react', () => ({
  useSession: () => ({ data: { user: { name: 'Alice' } } }),
  signOut: vi.fn(),
}));

describe('Sidebar', () => {
  it('renders navigation links', () => {
    render(<Sidebar />);
    expect(screen.getByTitle('Journal')).toBeInTheDocument();
    expect(screen.getByTitle('Modèles')).toBeInTheDocument();
    expect(screen.getByTitle('Récapitulatif')).toBeInTheDocument();
    expect(screen.getByTitle('Profil')).toBeInTheDocument();
  });

  it('highlights active route', () => {
    render(<Sidebar />);
    const journalLink = screen.getByTitle('Journal');
    expect(journalLink).toHaveClass('text-[#F9B023]');
  });
});
