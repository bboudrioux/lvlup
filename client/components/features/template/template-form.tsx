'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useSports } from '@/hooks/use-sports';
import { useCreateTemplate, useUpdateTemplate, type Template } from '@/hooks/use-templates';

interface TemplateFormProps {
  open: boolean;
  onClose: () => void;
  template?: Template;
}

export default function TemplateForm({ open, onClose, template }: TemplateFormProps) {
  const { data: sports } = useSports();
  const createTemplate = useCreateTemplate();
  const updateTemplate = useUpdateTemplate();
  const [title, setTitle] = useState(template?.title ?? '');
  const [duration, setDuration] = useState(String(template?.duration ?? ''));
  const [sportId, setSportId] = useState(String(template?.sport?.name ?? ''));
  const [details, setDetails] = useState(template?.details ?? '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const selectedSport = sports?.find(s => s.name === sportId);
    if (!selectedSport) { toast.error('Sélectionne un sport'); return; }
    try {
      if (template) {
        await updateTemplate.mutateAsync({ id: template.id, title, duration: duration ? Number(duration) : undefined, details: details || undefined });
      } else {
        await createTemplate.mutateAsync({ title, sportId: selectedSport.id, duration: duration ? Number(duration) : undefined, details: details || undefined });
      }
      toast.success(template ? 'Modèle modifié !' : 'Modèle créé !');
      onClose();
    } catch { toast.error('Une erreur est survenue'); }
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader><SheetTitle>{template ? 'Modifier le modèle' : 'Nouveau modèle'}</SheetTitle></SheetHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
          <div><Label>Titre</Label><Input value={title} onChange={e => setTitle(e.target.value)} required /></div>
          <div>
            <Label>Sport</Label>
            <Select value={sportId} onValueChange={setSportId}>
              <SelectTrigger><SelectValue placeholder="Choisir un sport" /></SelectTrigger>
              <SelectContent>{sports?.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div><Label>Durée (optionnel)</Label><Input type="number" min={1} value={duration} onChange={e => setDuration(e.target.value)} /></div>
          <div><Label>Détails (optionnel)</Label><Input value={details} onChange={e => setDetails(e.target.value)} /></div>
          <Button type="submit">{template ? 'Modifier' : 'Créer'}</Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
