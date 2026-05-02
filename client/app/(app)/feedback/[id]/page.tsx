'use client';

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import FeedbackForm from '@/components/features/feedback/feedback-form';
import { useTraining } from '@/hooks/use-trainings';

export default function FeedbackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: training, isLoading } = useTraining(Number(id));

  if (isLoading) return <div className="p-6">Chargement...</div>;
  if (!training) return <div className="p-6">Entraînement introuvable</div>;

  return (
    <section className="p-6 flex flex-col gap-4">
      <Link href="/journal" className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#F9B023]">
        <ArrowLeft className="h-4 w-4" /> Retour au journal
      </Link>
      <h1 className="text-2xl font-bold">Feedback — {training.title}</h1>
      <FeedbackForm trainingId={training.id} />
    </section>
  );
}
