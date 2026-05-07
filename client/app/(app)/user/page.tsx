'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useScore } from '@/hooks/use-trainings';
import { useUserSports, useRemoveUserSport } from '@/hooks/use-sports';
import { apiClient } from '@/lib/api-client';

const LEVEL_LABELS = { BEGINNER: 'Débutant', INTERMEDIATE: 'Intermédiaire', ADVANCED: 'Confirmé' } as const;

export default function UserPage() {
  const { data: session } = useSession();
  const { data: score } = useScore();
  const { data: userSports } = useUserSports();
  const removeSport = useRemoveUserSport();
  const [name, setName] = useState((session?.user?.name as string) ?? '');
  const [saving, setSaving] = useState(false);

  const updateName = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiClient.patch('/users/name', { name });
      toast.success('Nom mis à jour !');
    } catch {
      toast.error('Erreur lors de la mise à jour');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="p-6 flex flex-col gap-6 max-w-xl">
      <h1 className="text-2xl font-bold">Mon profil</h1>
      {score !== undefined && (
        <div className="bg-primary/10 rounded-2xl p-4 text-center">
          <p className="text-4xl font-bold text-primary">{score}</p>
          <p className="text-sm text-gray-500">points lvlup</p>
        </div>
      )}
      <form onSubmit={updateName} className="flex flex-col gap-3">
        <Label>Prénom</Label>
        <div className="flex gap-2">
          <Input value={name} onChange={e => setName(e.target.value)} />
          <Button type="submit" disabled={saving}>Enregistrer</Button>
        </div>
      </form>
      <div>
        <p className="font-semibold mb-2">Mes sports</p>
        <div className="flex flex-wrap gap-2">
          {userSports?.map(({ sport }) => (
            <Badge key={sport.id} className="flex items-center gap-1 cursor-pointer" onClick={() => removeSport.mutate(sport.id, { onError: () => toast.error('Une erreur est survenue') })}>
              {sport.name} ✕
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
