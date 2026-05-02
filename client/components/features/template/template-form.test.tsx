import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import TemplateForm from './template-form';

const mockMutateAsync = vi.fn().mockResolvedValue({});

vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock('@/hooks/use-sports', () => ({
  useSports: () => ({ data: [{ id: 1, name: 'running' }] }),
}));
vi.mock('@/hooks/use-templates', () => ({
  useCreateTemplate: () => ({ mutateAsync: mockMutateAsync }),
  useUpdateTemplate: () => ({ mutateAsync: mockMutateAsync }),
}));

describe('TemplateForm', () => {
  it('renders create form when open', () => {
    render(<TemplateForm open={true} onClose={vi.fn()} />);
    expect(screen.getByText('Nouveau modèle')).toBeInTheDocument();
  });

  it('renders edit form with template data', () => {
    const template = { id: 1, title: 'My Run', duration: 45, sport: { id: 1, name: 'running' } };
    render(<TemplateForm open={true} onClose={vi.fn()} template={template} />);
    expect(screen.getByText('Modifier le modèle')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(<TemplateForm open={false} onClose={vi.fn()} />);
    expect(screen.queryByText('Nouveau modèle')).not.toBeInTheDocument();
  });

  it('renders submit button with create label', () => {
    render(<TemplateForm open={true} onClose={vi.fn()} />);
    expect(screen.getByRole('button', { name: /créer/i })).toBeInTheDocument();
  });
});
