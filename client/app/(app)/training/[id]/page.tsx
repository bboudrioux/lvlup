'use client';

import { use } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useTraining } from '@/hooks/use-trainings';

export default function TrainingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: training, isLoading } = useTraining(Number(id));

  if (isLoading) return <div className="p-6">Chargement...</div>;
  if (!training) return <div className="p-6">Entraînement introuvable</div>;

  return (
    <section className="p-6 flex flex-col gap-4 max-w-2xl">
      <Link href="/journal" className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#F9B023]">
        <ArrowLeft className="h-4 w-4" /> Retour au journal
      </Link>
      <h1 className="text-2xl font-bold">{training.title}</h1>
      <div className="flex gap-2 flex-wrap">
        <Badge>{training.sport.name}</Badge>
        <Badge variant="outline" className="flex items-center gap-1">
          <Clock className="h-3 w-3" /> {training.duration} min
        </Badge>
      </div>
      {training.details && (
        <div className="prose dark:prose-invert max-w-none">
          <ReactMarkdown>{training.details}</ReactMarkdown>
        </div>
      )}
      {!training.isCompleted && (
        <Button asChild className="self-start">
          <Link href={`/feedback/${training.id}`}>Ajouter un feedback</Link>
        </Button>
      )}
    </section>
  );
}
