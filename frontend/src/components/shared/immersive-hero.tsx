import type { ReactNode } from 'react';
import { Photo } from './photo';

interface ImmersiveHeroProps {
  title: string;
  subtitle: string;
  image: string;
  eyebrow?: string;
  children?: ReactNode;
  className?: string;
}

/** Grande bannière photo avec demi-cercles aux couleurs du logo (même langage que Présentation). */
export function ImmersiveHero({ title, subtitle, image, eyebrow, children, className = '', }: ImmersiveHeroProps) {
  return (
    <section className={`relative isolate overflow-hidden bg-navy-950 text-white flex flex-col items-start justify-center ${className}`}>
      <Photo name={image} alt="image Banniere Accueil" priority className="!absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/25" />
      <span className="absolute -right-24 -bottom-48 -z-10 size-96 rounded-full border-[56px] border-brand-600/70" />
      <span className="absolute right-40 -bottom-20 -z-10 hidden size-40 rounded-full border-[24px] border-leaf-600/70 sm:block" />
      <div className="rise mx-auto flex flex-col items-start justify-start px-5 py-24 sm:px-8 lg:px-20 ">
        {eyebrow && (
          <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-mint-300 uppercase">
            <span className="h-px w-3 bg-current" />
            {eyebrow}
          </p>
        )}
        <h1 className="text-4xl max-w-200 leading-[1.08] font-bold font-editorial tracking-[-0.03em] sm:text-5xl lg:text-[60px]">
          {title}
        </h1>
        <p className="mt-6 max-w-140 text-base leading-7 text-ice-100 sm:text-lg">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}
