import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TemplateCard from './template-card';

vi.mock('next/link', () => ({ default: ({ children, href }: any) => <a href={href}>{children}</a> }));

const mockTemplate = { id: 1, title: 'Weekly Run', duration: 60, sport: { id: 1, name: 'running' } };

describe('TemplateCard', () => {
  it('renders template title and sport', () => {
    render(<TemplateCard template={mockTemplate} onDelete={vi.fn()} />);
    expect(screen.getByText('Weekly Run')).toBeInTheDocument();
    expect(screen.getByText('running')).toBeInTheDocument();
    expect(screen.getByText('60 min')).toBeInTheDocument();
  });

  it('calls onDelete when trash button is clicked', () => {
    const onDelete = vi.fn();
    render(<TemplateCard template={mockTemplate} onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onDelete).toHaveBeenCalledWith(1);
  });
});
