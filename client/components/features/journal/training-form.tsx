'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useSports } from '@/hooks/use-sports';
import { useCreateTraining, useUpdateTraining, type Training } from '@/hooks/use-trainings';

interface TrainingFormProps {
  open: boolean;
  onClose: () => void;
  defaultDate: string;
  training?: Training;
}

export default function TrainingForm({ open, onClose, defaultDate, training }: TrainingFormProps) {
  const { data: sports } = useSports();
  const createTraining = useCreateTraining();
  const updateTraining = useUpdateTraining();

  const [title, setTitle] = useState(training?.title ?? '');
  const [duration, setDuration] = useState(String(training?.duration ?? 30));
  const [sportId, setSportId] = useState(String(training?.sport?.name ?? ''));
  const [details, setDetails] = useState(training?.details ?? '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const selectedSport = sports?.find(s => s.name === sportId);
    if (!selectedSport) { toast.error('Sélectionne un sport'); return; }
    try {
      if (training) {
        await updateTraining.mutateAsync({ id: training.id, title, duration: Number(duration), details: details || undefined });
      } else {
        await createTraining.mutateAsync({ title, date: defaultDate, duration: Number(duration), sportId: selectedSport.id, details: details || undefined });
      }
      toast.success(training ? 'Entraînement modifié !' : 'Entraînement ajouté !');
      onClose();
    } catch {
      toast.error('Une erreur est survenue');
    }
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{training ? "Modifier l'entraînement" : 'Nouvel entraînement'}</SheetTitle>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
          <div>
            <Label>Titre</Label>
            <Input value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <div>
            <Label>Sport</Label>
            <Select value={sportId} onValueChange={setSportId}>
              <SelectTrigger><SelectValue placeholder="Choisir un sport" /></SelectTrigger>
              <SelectContent>
                {sports?.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Durée (minutes)</Label>
            <Input type="number" min={1} value={duration} onChange={e => setDuration(e.target.value)} required />
          </div>
          <div>
            <Label>Notes (optionnel)</Label>
            <Input value={details} onChange={e => setDetails(e.target.value)} />
          </div>
          <Button type="submit" className="mt-2">
            {training ? 'Modifier' : 'Ajouter'}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
