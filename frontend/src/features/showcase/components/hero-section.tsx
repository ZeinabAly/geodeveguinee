'use client';

import { ArrowDownToLine } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { ImmersiveHero } from '@/components/shared/immersive-hero';
import { LinkButton } from '@/components/ui/button';

interface KeyFigureItem {
  value: string;
  label: string;
}

export function HeroSection() {
  const tHero = useTranslations('Showcase.Hero');
  const tFigures = useTranslations('Showcase.KeyFigures');
  const prefersReducedMotion = useReducedMotion();
  const accents = ['bg-[#035ec2]', 'bg-[#148b1c]', 'bg-[#f8bb16]', 'bg-[#e81a1f]'];

  const keyFigures = tFigures.raw('items') as KeyFigureItem[];

  return (
    <>
      <ImmersiveHero image="mine" title={tHero('title')} subtitle={tHero('subtitle')} className='min-h-[520px]'>
        <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
          <LinkButton href="#expertises" variant="light" className="!h-14 !px-8">
            {tHero('primaryCta')}
          </LinkButton>
          <LinkButton href="/brochure-gdg.pptx" variant="inverse" className="!h-14 !px-8">
            {tHero('secondaryCta')} <ArrowDownToLine size={18} aria-hidden="true" />
          </LinkButton>
        </div>
      </ImmersiveHero>

      {/* Chiffres clés en carte chevauchant la photo */}
      <section
        aria-label={tFigures('eyebrow')}
        className="relative z-10 -mt-12 px-5 sm:px-8 lg:px-24"
      >
        <div className="mx-auto grid max-w-312 grid-cols-2 gap-px overflow-hidden rounded-sm bg-border-200 shadow-2xl lg:grid-cols-4 text-center">
          {keyFigures.map((item, index) => (
            <motion.div
              key={item.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-blue-950 p-6 sm:p-8"
            >
              <span className="block text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {item.value}
              </span>
              <span className="mt-2 block text-sm text-slate-100">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
