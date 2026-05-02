'use client';

import { Clock, Trash2, Edit2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Training } from '@/hooks/use-trainings';

interface TrainingCardProps {
  training: Training;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  onAddFeedback: (id: number) => void;
}

const TIME_LABELS = { MORNING: 'Matin', AFTERNOON: 'Après-midi', EVENING: 'Soir' } as const;

export default function TrainingCard({ training, onEdit, onDelete, onAddFeedback }: TrainingCardProps) {
  return (
    <Card className="w-full">
      <CardContent className="p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold">{training.title}</h3>
            <Badge variant="outline" className="text-xs mt-1">{training.sport.name}</Badge>
          </div>
          <div className="flex gap-2">
            <button onClick={() => onEdit(training.id)} className="text-gray-400 hover:text-[#F9B023]">
              <Edit2 className="h-4 w-4" />
            </button>
            <button onClick={() => onDelete(training.id)} className="text-gray-400 hover:text-red-500">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <Clock className="h-3.5 w-3.5" />
          <span>{training.duration} min</span>
          {training.timeOfDay && <span>· {TIME_LABELS[training.timeOfDay as keyof typeof TIME_LABELS]}</span>}
        </div>
        {training.details && <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{training.details}</p>}
        <button
          onClick={() => onAddFeedback(training.id)}
          className="text-xs text-[#F9B023] hover:underline self-start mt-1"
        >
          + Ajouter un feedback
        </button>
      </CardContent>
    </Card>
  );
}
