'use client';

import { Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Feedback } from '@/hooks/use-feedbacks';

interface FeedbackCardProps {
  feedback: Feedback;
  onDelete: (id: number) => void;
}

const LABELS = { EASY: 'Facile', MEDIUM: 'Moyen', HARD: 'Difficile', TIRED: 'Fatigué(e)', GOOD: 'Bien', PERFECT: 'Parfait(e)' };

export default function FeedbackCard({ feedback, onDelete }: FeedbackCardProps) {
  return (
    <Card className="w-full border-[#F9B023]/30 bg-[#F9B023]/5">
      <CardContent className="p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-semibold text-sm">{feedback.training.title}</p>
            <Badge variant="outline" className="text-xs mt-1">{feedback.training.sport.name}</Badge>
          </div>
          <button onClick={() => onDelete(feedback.id)} className="text-gray-400 hover:text-red-500">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <Badge>{LABELS[feedback.global]}</Badge>
          <Badge variant="secondary">{LABELS[feedback.difficulty]}</Badge>
          <Badge variant="outline">{LABELS[feedback.after]}</Badge>
          <span className="text-gray-500">{feedback.duration} min</span>
        </div>
        {feedback.details && <p className="text-sm text-gray-600 dark:text-gray-400">{feedback.details}</p>}
      </CardContent>
    </Card>
  );
}
