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
        <button onClick={onPrev} className="p-1 hover:text-[#F9B023]"><ChevronLeft className="h-5 w-5" /></button>
        {weekCounter !== 0 && (
          <button onClick={onToday} className="text-xs text-[#F9B023] underline">Aujourd'hui</button>
        )}
        <button onClick={onOpenCalendar} className="p-1 hover:text-[#F9B023]"><CalendarDays className="h-5 w-5" /></button>
        <button onClick={onNext} className="p-1 hover:text-[#F9B023]"><ChevronRight className="h-5 w-5" /></button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map(({ date, day }) => (
          <button
            key={date}
            onClick={() => onSelectDay(date)}
            className={cn(
              'flex flex-col items-center p-2 rounded-xl text-sm transition-all',
              selectedDay === date ? 'bg-[#F9B023] text-white font-bold' : 'hover:bg-[#F9B023]/10',
            )}
          >
            <span className="text-xs text-gray-500 dark:text-gray-400">{day.slice(0, 2)}</span>
            <span>{date.slice(8, 10)}</span>
            {datesWithTrainings.includes(date) && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#F9B023] mt-0.5" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
