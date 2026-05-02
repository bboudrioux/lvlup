'use client';

import { use } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useTemplate } from '@/hooks/use-templates';

export default function TemplateDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: template, isLoading } = useTemplate(Number(id));

  if (isLoading) return <div className="p-6">Chargement...</div>;
  if (!template) return <div className="p-6">Modèle introuvable</div>;

  return (
    <section className="p-6 flex flex-col gap-4 max-w-2xl">
      <Link href="/templates" className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#F9B023]">
        <ArrowLeft className="h-4 w-4" /> Retour aux modèles
      </Link>
      <h1 className="text-2xl font-bold">{template.title}</h1>
      <div className="flex gap-2 flex-wrap">
        <Badge>{template.sport.name}</Badge>
        {template.duration && (
          <Badge variant="outline" className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> {template.duration} min
          </Badge>
        )}
      </div>
      {template.details && (
        <div className="prose dark:prose-invert max-w-none">
          <ReactMarkdown>{template.details}</ReactMarkdown>
        </div>
      )}
    </section>
  );
}
