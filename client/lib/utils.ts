import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, startOfWeek, eachDayOfInterval, endOfWeek } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

const DAYS_FR = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
const MONTHS_FR = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

export function formatDay(dateStr: string) {
  const date = new Date(dateStr.slice(0, 4), parseInt(dateStr.slice(5, 7)) - 1, parseInt(dateStr.slice(8, 10)));
  let dayIndex = date.getDay();
  if (dayIndex === 0) dayIndex = 7;
  return {
    day: DAYS_FR[dayIndex - 1],
    month: MONTHS_FR[date.getMonth()],
    numb: dateStr.slice(8, 10),
  };
}

export function getDaysOfWeek(referenceDate: Date) {
  const first = startOfWeek(referenceDate, { weekStartsOn: 1 });
  const last = endOfWeek(referenceDate, { weekStartsOn: 1 });
  return eachDayOfInterval({ start: first, end: last }).map((d, i) => ({
    date: formatDate(d),
    day: DAYS_FR[i],
  }));
}
