'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { apiClient } from '@/lib/api-client';

export default function NamePage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    try {
      await apiClient.patch('/users/name', { name });
      router.push('/profile/sport');
    } catch {
      toast.error('Erreur lors de la mise à jour du nom');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 gap-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Bienvenue sur <span className="text-[#F9B023]">lvlup</span></h1>
        <p className="text-gray-500 mt-2">Commençons par faire connaissance</p>
      </div>
      <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
        <div>
          <Label htmlFor="name">Comment tu t'appelles ?</Label>
          <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="Ton prénom" required />
        </div>
        <Button type="submit" disabled={loading || !name.trim()}>
          {loading ? 'Enregistrement...' : 'Continuer'}
        </Button>
      </form>
    </main>
  );
}
