'use client';

import { Compass, Layers, Leaf, ShieldCheck, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Photo } from '@/components/shared/photo';
import { SectionTitle } from '@/components/shared/section-title';

interface ExpertiseItem {
  key: 'geology' | 'feasibility' | 'environment' | 'social' | 'systems';
  title: string;
  description: string;
}

const iconMap = {
  geology: Compass,
  feasibility: Layers,
  environment: Leaf,
  social: Users,
  systems: ShieldCheck,
};

const images = {
  geology: 'cartographie',
  feasibility: 'faisabilite',
  environment: 'vegetation',
  social: 'consultation',
  systems: 'releves',
};

export function ExpertiseSection() {
  const t = useTranslations('Showcase.Expertise');
  const prefersReducedMotion = useReducedMotion();
  const items = t.raw('items') as ExpertiseItem[];

  return (
    <section id="expertises" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-24">
        <SectionTitle title={t('title')} subtitle={t('subtitle')} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {items.map((item, index) => {
            const Icon = iconMap[item.key];

            return (
              <motion.article
                key={item.key}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className={`group relative isolate flex min-h-90 flex-col justify-end overflow-hidden rounded-sm p-7 text-white shadow-lg ${index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}
              >
                <Photo
                  name={images[item.key]}
                  alt=""
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="!absolute inset-0 -z-20"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10 transition-colors duration-500 group-hover:via-brand-700/70" />
                <Icon className="mb-4 size-9 text-mint-300" aria-hidden="true" />
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ice-100">{item.description}</p>
                <span
                  aria-hidden="true"
                  className="mt-5 block h-0.5 w-10 bg-leaf-600 transition-all duration-500 group-hover:w-full"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
