'use client';

import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WeekDay { date: string; day: string; }

interface WeekViewProps {
  days: WeekDay[];
  selectedDay: string;
  datesWithTrainings: string[];
  onSelectDay: (date: string) => void;
  onPrev: () => void;
  onNext: () => void;
  weekCounter: number;
  onToday: () => void;
  onOpenCalendar: () => void;
}

export default function WeekView({ days, selectedDay, datesWithTrainings, onSelectDay, onPrev, onNext, weekCounter, onToday, onOpenCalendar }: WeekViewProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-2">
        <button onClick={onPrev} className="p-1 hover:text-primary"><ChevronLeft className="h-5 w-5" /></button>
        {weekCounter !== 0 && (
          <button onClick={onToday} className="text-xs text-primary underline">Aujourd'hui</button>
        )}
        <button onClick={onOpenCalendar} className="p-1 hover:text-primary"><CalendarDays className="h-5 w-5" /></button>
        <button onClick={onNext} className="p-1 hover:text-primary"><ChevronRight className="h-5 w-5" /></button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map(({ date, day }) => (
          <button
            key={date}
            onClick={() => onSelectDay(date)}
            className={cn(
              'flex flex-col items-center p-2 rounded-xl text-sm transition-all',
              selectedDay === date ? 'bg-primary text-primary-foreground font-bold' : 'hover:bg-primary/10',
            )}
          >
            <span className="text-xs text-muted-foreground">{day.slice(0, 2)}</span>
            <span>{date.slice(8, 10)}</span>
            {datesWithTrainings.includes(date) && (
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-0.5" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
