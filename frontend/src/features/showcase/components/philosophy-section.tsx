'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { SectionTitle } from '@/components/shared/section-title';

interface PillarItem {
  number: string;
  title: string;
  description: string;
  points?: string[];
}



const tones = ['text-brand-600', 'text-leaf-600', 'text-navy-950'];

export function PhilosophySection() {
  const t = useTranslations('Showcase.Philosophy');
  const prefersReducedMotion = useReducedMotion();
  const pillars = t.raw('pillars') as PillarItem[];
  const accents = ['bg-[#7fdcb5]', 'bg-[#8fc7ec]', 'bg-[#f8bb16]'];
  const frames = ['border-[#7fdcb5]', 'border-[#8fc7ec]', 'border-[#f8bb16]'];

  return (
    <section id="philosophie" className="bg-[#203562] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-24">
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">{t('title')}</h2>
        <p className="mt-6 max-w-4xl text-lg leading-8 text-[#ddedfa]">{t('subtitle')}</p>

        <div className="mt-14 grid gap-10 px-2 md:grid-cols-3 md:gap-8 lg:gap-10">
          {pillars.map((pillar, index) => (
            <motion.article
              key={pillar.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group relative px-8 py-5 lg:px-8"
            >
              {/* Cadre décalé, à la couleur du pilier */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 translate-x-3 translate-y-3 -skew-x-6 border-2 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5 motion-reduce:transition-none ${frames[index % frames.length]}`}
              />

              {/* Fond du bloc, superposé au cadre */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -skew-x-6 bg-[#2a4174] shadow-xl"
              />

              {/* Contenu du bloc */}
              <div className="relative flex flex-col p-2">

                {/* En-tête : numéro et titre */}
                  <h3 className="text-2xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                {/* Liste des éléments */}
                <ul className="mt-5 space-y-3 text-sm text-white/80">
                  {pillar.points?.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      {/* <span aria-hidden="true" className='font-bold text-red-900'>-</span> */}
                      <span aria-hidden="true" className={`mt-1.5 h-2 w-2 shrink-0 -skew-x-12 ${accents[index % accents.length]}`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}