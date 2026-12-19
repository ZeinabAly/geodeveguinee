import { ArrowRight, Ellipsis } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-3xl space-y-6">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Pilotez vos dossiers miniers en toute transparence
        </h1>
        <p className="text-lg text-slate-600">
          Un espace unifié pour nos équipes internes, clients, partenaires et prestataires afin de
          centraliser, suivre et sécuriser chaque étape de vos projets.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Button type="button">Découvrir la plateforme</Button>
          <Button type="button" variant="secondary">
            En savoir plus
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
