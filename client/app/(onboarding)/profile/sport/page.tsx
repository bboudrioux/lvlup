'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useSports, useAddUserSport } from '@/hooks/use-sports';

export default function SportPage() {
  const router = useRouter();
  const { data: sports } = useSports();
  const addSport = useAddUserSport();
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (id: number) =>
    setSelected(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);

  const handleSubmit = async () => {
    if (selected.length === 0) { toast.error('Sélectionne au moins un sport'); return; }
    try {
      await Promise.all(selected.map(id => addSport.mutateAsync(id)));
      router.push('/profile/level');
    } catch {
      toast.error('Erreur lors de la sauvegarde');
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 gap-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Tes sports</h1>
        <p className="text-gray-500 mt-2">Quels sports pratiques-tu ?</p>
      </div>
      <div className="flex flex-wrap gap-3 max-w-md justify-center">
        {sports?.map(sport => (
          <Badge
            key={sport.id}
            variant={selected.includes(sport.id) ? 'default' : 'outline'}
            className="cursor-pointer text-sm px-4 py-2"
            onClick={() => toggle(sport.id)}
          >
            {sport.name}
          </Badge>
        ))}
      </div>
      <Button onClick={handleSubmit} disabled={selected.length === 0} className="w-full max-w-sm">
        Continuer
      </Button>
    </main>
  );
}
