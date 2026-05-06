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
    <main className="min-h-screen overflow-x-hidden">
      <Background />

      {/* Navbar */}
      <nav className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-border">
        <span className="text-xl sm:text-2xl font-bold text-primary">lvlup</span>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/login" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            Se connecter
          </Link>
          <Button asChild size="sm">
            <Link href="/register">S'inscrire</Link>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-4 sm:px-6 py-16 sm:py-24 gap-6">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold max-w-2xl leading-tight">
          Le compagnon de ton activité sportive
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground max-w-xl px-2">
          Suis ta pratique sportive, crée tes modèles d'entraînement et visualise ta progression — quel que soit ton niveau.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs sm:max-w-none sm:w-auto">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/register">Je m'inscris, c'est gratuit !</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <Link href="/login">Je me connecte</Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-4 sm:px-6 pb-16 max-w-6xl mx-auto w-full">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex flex-col items-center text-center gap-3 p-5 sm:p-6 rounded-2xl border border-border bg-background/50 backdrop-blur-sm">
            <Icon className="h-9 w-9 sm:h-10 sm:w-10 text-primary shrink-0" />
            <h2 className="font-semibold text-sm sm:text-base">{title}</h2>
            <p className="text-xs sm:text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </section>

      <footer className="text-center py-6 sm:py-8 text-xs sm:text-sm text-muted-foreground border-t border-border">
        <p>© 2026 lvlup — Tous droits réservés</p>
      </footer>
    </main>
  );
}
