'use client';

import { useState } from 'react';
import { startOfMonth, endOfMonth, subMonths } from 'date-fns';
import { Button } from '@/components/ui/button';
import RecapStats from '@/components/features/recap/recap-stats';
import { useRatio, useRecap } from '@/hooks/use-recap';
import { formatDate } from '@/lib/utils';

export default function RecapPage() {
  const [isCurrentMonth, setIsCurrentMonth] = useState(true);
  const baseDate = isCurrentMonth ? new Date() : subMonths(new Date(), 1);
  const firstDay = formatDate(startOfMonth(baseDate));
  const lastDay = formatDate(isCurrentMonth ? new Date() : endOfMonth(baseDate));

  const { data: ratio = 0 } = useRatio(firstDay, lastDay);
  const { data: sports = [] } = useRecap(firstDay, lastDay);

  return (
    <section className="p-6 flex flex-col gap-6 max-w-2xl">
      <h1 className="text-2xl font-bold">Ton récapitulatif</h1>
      <div className="flex gap-2">
        <Button variant={!isCurrentMonth ? 'default' : 'outline'} size="sm" onClick={() => setIsCurrentMonth(false)}>
          Mois dernier
        </Button>
        <Button variant={isCurrentMonth ? 'default' : 'outline'} size="sm" onClick={() => setIsCurrentMonth(true)}>
          Ce mois-ci
        </Button>
      </div>
      <RecapStats ratio={ratio} sports={sports} />
    </section>
  );
}
