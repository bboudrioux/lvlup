'use client';

import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import type { RecapSport } from '@/hooks/use-recap';

interface RecapStatsProps {
  ratio: number;
  sports: RecapSport[];
}

export default function RecapStats({ ratio, sports }: RecapStatsProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-semibold mb-3">Entraînements validés par sport</h2>
        {sports.length === 0 ? (
          <p className="text-sm text-gray-500">Aucun entraînement validé ce mois-ci</p>
        ) : (
          <div className="flex flex-col gap-2">
            {sports.map(s => (
              <div key={s.name} className="flex items-center justify-between">
                <Badge variant="outline">{s.name}</Badge>
                <span className="font-semibold">{s.total} séance{s.total > 1 ? 's' : ''}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div>
        <h2 className="font-semibold mb-3">Taux de complétion</h2>
        <div className="flex flex-col gap-2">
          <Progress value={ratio} className="h-4" />
          <span className="text-sm text-gray-500">{ratio}% des entraînements complétés</span>
        </div>
      </div>
    </div>
  );
}
