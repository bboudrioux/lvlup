'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { apiClient } from '@/lib/api-client';
import { cn } from '@/lib/utils';

const LEVELS = [
  { value: 'BEGINNER', label: 'Débutant', desc: 'Je commence le sport ou je reprends' },
  { value: 'INTERMEDIATE', label: 'Intermédiaire', desc: 'Je pratique régulièrement' },
  { value: 'ADVANCED', label: 'Confirmé', desc: "Je m'entraîne intensément" },
] as const;

export default function LevelPage() {
  const router = useRouter();
  const [level, setLevel] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!level) return;
    setLoading(true);
    try {
      await apiClient.patch('/users/level', { level });
      router.push('/journal');
    } catch {
      toast.error('Erreur lors de la mise à jour du niveau');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 gap-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Ton niveau</h1>
        <p className="text-gray-500 mt-2">Pour personnaliser tes séances</p>
      </div>
      <div className="flex flex-col gap-3 w-full max-w-sm">
        {LEVELS.map(({ value, label, desc }) => (
          <button
            key={value}
            onClick={() => setLevel(value)}
            className={cn(
              'w-full p-4 rounded-xl border text-left transition-all',
              level === value
                ? 'border-[#F9B023] bg-[#F9B023]/10'
                : 'border-gray-200 dark:border-gray-700 hover:border-[#F9B023]/50',
            )}
          >
            <p className="font-semibold">{label}</p>
            <p className="text-sm text-gray-500">{desc}</p>
          </button>
        ))}
      </div>
      <Button onClick={handleSubmit} disabled={!level || loading} className="w-full max-w-sm">
        {loading ? 'Enregistrement...' : 'Commencer !'}
      </Button>
    </main>
  );
}
