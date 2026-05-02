import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import WeekView from './week-view';

const mockDays = [
  { date: '2026-05-04', day: 'Lundi' },
  { date: '2026-05-05', day: 'Mardi' },
  { date: '2026-05-06', day: 'Mercredi' },
  { date: '2026-05-07', day: 'Jeudi' },
  { date: '2026-05-08', day: 'Vendredi' },
  { date: '2026-05-09', day: 'Samedi' },
  { date: '2026-05-10', day: 'Dimanche' },
];

describe('WeekView', () => {
  it('renders 7 day buttons', () => {
    render(
      <WeekView
        days={mockDays}
        selectedDay="2026-05-04"
        datesWithTrainings={['2026-05-05']}
        onSelectDay={vi.fn()}
        onPrev={vi.fn()}
        onNext={vi.fn()}
        weekCounter={0}
        onToday={vi.fn()}
        onOpenCalendar={vi.fn()}
      />,
    );
    expect(screen.getByText('04')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('calls onSelectDay when a day is clicked', () => {
    const onSelectDay = vi.fn();
    render(
      <WeekView
        days={mockDays}
        selectedDay="2026-05-04"
        datesWithTrainings={[]}
        onSelectDay={onSelectDay}
        onPrev={vi.fn()}
        onNext={vi.fn()}
        weekCounter={0}
        onToday={vi.fn()}
        onOpenCalendar={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByText('05'));
    expect(onSelectDay).toHaveBeenCalledWith('2026-05-05');
  });

  it('calls onPrev when left arrow clicked', () => {
    const onPrev = vi.fn();
    render(
      <WeekView days={mockDays} selectedDay="2026-05-04" datesWithTrainings={[]} onSelectDay={vi.fn()} onPrev={onPrev} onNext={vi.fn()} weekCounter={0} onToday={vi.fn()} onOpenCalendar={vi.fn()} />,
    );
    fireEvent.click(screen.getAllByRole('button')[0]);
    expect(onPrev).toHaveBeenCalled();
  });
});
