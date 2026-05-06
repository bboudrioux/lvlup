'use client';

import Link from 'next/link';
import { Clock, Trash2, Edit2, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Training } from '@/hooks/use-trainings';

interface TrainingCardProps {
  training: Training;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  onComplete: (id: number) => void;
}

const TIME_LABELS = { MORNING: 'Matin', AFTERNOON: 'Après-midi', EVENING: 'Soir' } as const;

export default function TrainingCard({ training, onEdit, onDelete, onComplete }: TrainingCardProps) {
  return (
    <Card className="w-full">
      <CardContent className="p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold">{training.title}</h3>
            <Badge variant="outline" className="text-xs mt-1">{training.sport.name}</Badge>
          </div>
          <div className="flex gap-2">
            <button onClick={() => onEdit(training.id)} className="text-gray-400 hover:text-primary">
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
        {training.details && <p className="text-sm text-muted-foreground line-clamp-2">{training.details}</p>}
        <div className="flex items-center gap-3 mt-1">
          <button
            onClick={() => onComplete(training.id)}
            className="flex items-center gap-1 text-xs text-green-600 hover:text-green-500 font-medium"
          >
            <CheckCircle className="h-3.5 w-3.5" />
            Marquer comme fait
          </button>
          <Link
            href={`/feedback/${training.id}`}
            className="text-xs text-primary hover:underline"
          >
            + Ajouter un feedback
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
