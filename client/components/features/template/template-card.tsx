'use client';

import { Clock, Trash2, Eye } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Template } from '@/hooks/use-templates';

interface TemplateCardProps {
  template: Template;
  onDelete: (id: number) => void;
}

export default function TemplateCard({ template, onDelete }: TemplateCardProps) {
  return (
    <Card>
      <CardContent className="p-4 flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{template.title}</h3>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">{template.sport.name}</Badge>
            {template.duration && (
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <Clock className="h-3 w-3" /> {template.duration} min
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Link href={`/templates/${template.id}`} className="text-gray-400 hover:text-[#F9B023]">
            <Eye className="h-4 w-4" />
          </Link>
          <button onClick={() => onDelete(template.id)} className="text-gray-400 hover:text-red-500">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
