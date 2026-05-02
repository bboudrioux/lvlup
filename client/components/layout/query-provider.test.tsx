import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import QueryProvider from './query-provider';

describe('QueryProvider', () => {
  it('renders children', () => {
    render(
      <QueryProvider>
        <div>test content</div>
      </QueryProvider>,
    );
    expect(screen.getByText('test content')).toBeInTheDocument();
  });
});
