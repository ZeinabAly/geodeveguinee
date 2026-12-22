import type { ReactNode } from 'react';
import { Photo } from './photo';

interface PageHeroProps {
  title: string;
  subtitle: string;
  image?: string;
  eyebrow?: string;
  align?: 'left' | 'center';
  decoration?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function PageHero({
  title,
  subtitle,
  image,
  eyebrow,
  align = 'left',
  decoration,
  children,
  className = '',
}: PageHeroProps) {
  const centered = align === 'center';

  return (
    <section className={`relative overflow-hidden bg-navy-950 text-white ${className}`}>
      {image && (
        <>
          <Photo name={image} alt="" priority className="!absolute inset-0" />
          <div className="absolute inset-0 bg-navy-950/70" />
        </>
      )}
      {decoration}
      <div
        className={`rise relative mx-auto max-w-360 px-5 py-16 sm:px-8 sm:py-24 lg:px-24 ${centered ? 'text-center' : ''}`}
      >
        {eyebrow && (
          <p className="mb-3 text-xs font-bold tracking-[0.2em] text-mint-300 uppercase">
            {eyebrow}
          </p>
        )}
        <h1
          className={`max-w-190 text-4xl leading-[1.12] font-bold tracking-[-0.02em] sm:text-5xl lg:text-[56px] ${centered ? 'mx-auto' : ''}`}
        >
          {title}
        </h1>
        <p
          className={`mt-5 max-w-150 text-base leading-7 text-ice-100 sm:text-lg ${centered ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
        {children}
      </div>
    </section>
  );
}
