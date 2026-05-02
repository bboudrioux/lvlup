'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCreateFeedback } from '@/hooks/use-feedbacks';

export default function FeedbackForm({ trainingId }: { trainingId: number }) {
  const router = useRouter();
  const createFeedback = useCreateFeedback();
  const [duration, setDuration] = useState('30');
  const [global, setGlobal] = useState<'EASY' | 'MEDIUM' | 'HARD'>('MEDIUM');
  const [difficulty, setDifficulty] = useState<'EASY' | 'MEDIUM' | 'HARD'>('MEDIUM');
  const [after, setAfter] = useState<'TIRED' | 'GOOD' | 'PERFECT'>('GOOD');
  const [details, setDetails] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createFeedback.mutateAsync({ duration: Number(duration), global, difficulty, after, details: details || undefined, trainingId });
      toast.success('Feedback enregistré !');
      router.push('/journal');
    } catch {
      toast.error("Erreur lors de l'enregistrement");
    }
  };

  const options = { EASY: 'Facile', MEDIUM: 'Moyen', HARD: 'Difficile' };
  const afterOptions = { TIRED: 'Fatigué(e)', GOOD: 'Bien', PERFECT: 'Parfait(e)' };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
      <div><Label>Durée réelle (minutes)</Label><Input type="number" min={1} value={duration} onChange={e => setDuration(e.target.value)} required /></div>
      <div>
        <Label>Ressenti global</Label>
        <Select value={global} onValueChange={v => setGlobal(v as any)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>{Object.entries(options).map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <div>
        <Label>Difficulté</Label>
        <Select value={difficulty} onValueChange={v => setDifficulty(v as any)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>{Object.entries(options).map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <div>
        <Label>Comment tu te sens après ?</Label>
        <Select value={after} onValueChange={v => setAfter(v as any)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>{Object.entries(afterOptions).map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <div><Label>Notes (optionnel)</Label><Input value={details} onChange={e => setDetails(e.target.value)} /></div>
      <Button type="submit">Enregistrer le feedback</Button>
    </form>
  );
}
