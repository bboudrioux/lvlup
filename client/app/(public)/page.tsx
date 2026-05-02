import Link from 'next/link';
import { BookOpen, Dumbbell, TrendingUp, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Background from '@/components/layout/background';

const features = [
  { icon: BookOpen, title: "Journal d'entraînements", desc: 'Tracker tes séances et organiser ta semaine' },
  { icon: Dumbbell, title: 'Modèles réutilisables', desc: 'Crée des templates pour tes entraînements récurrents' },
  { icon: TrendingUp, title: 'Suis ta progression', desc: 'Visualise ton évolution mois après mois' },
  { icon: Lightbulb, title: 'Conseils personnalisés', desc: 'Reçois des tips adaptés à ton niveau' },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Background />
      <nav className="flex items-center justify-between px-6 py-4 border-b">
        <span className="text-2xl font-bold text-[#F9B023]">lvlup</span>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-gray-600 dark:text-gray-300 hover:text-[#F9B023]">
            Se connecter
          </Link>
          <Button asChild size="sm">
            <Link href="/register">S'inscrire</Link>
          </Button>
        </div>
      </nav>

      <section className="flex flex-col items-center text-center px-6 py-24 gap-6">
        <h1 className="text-4xl md:text-6xl font-bold max-w-2xl">
          Le compagnon de ton activité sportive
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl">
          Inscris-toi pour suivre ta pratique sportive quel que soit ton niveau !
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link href="/register">Je m'inscris, c'est gratuit !</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/login">Je me connecte</Link>
          </Button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6 py-16 max-w-6xl mx-auto">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl border bg-white/50 dark:bg-white/5">
            <Icon className="h-10 w-10 text-[#F9B023]" />
            <h2 className="font-semibold">{title}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{desc}</p>
          </div>
        ))}
      </section>

      <footer className="text-center py-8 text-sm text-gray-400">
        <p>© 2026 lvlup — Tous droits réservés</p>
      </footer>
    </main>
  );
}
