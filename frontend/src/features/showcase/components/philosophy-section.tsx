'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { SectionTitle } from '@/components/shared/section-title';

interface PillarItem {
  number: string;
  title: string;
  description: string;
}

const tones = ['text-brand-600', 'text-leaf-600', 'text-navy-950'];

export function PhilosophySection() {
  const t = useTranslations('Showcase.Philosophy');
  const prefersReducedMotion = useReducedMotion();
  const pillars = t.raw('pillars') as PillarItem[];

  return (
    <section id="philosophie" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-24">
        <SectionTitle center title={t('title')} subtitle={t('subtitle')} />
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group text-center border border-gray-200 bg-[#f2f6f9] py-7"
            >
              <div
                className={`mx-auto flex size-36 items-center justify-center rounded-full border-2 border-current/30 transition-transform duration-500 group-hover:rotate-12 ${tones[index]}`}
              >
                <span className="flex size-28 items-center justify-center rounded-full bg-current shadow-xl transition-transform duration-500 group-hover:-rotate-12">
                  <span className="text-3xl font-bold text-white">{pillar.number}</span>
                </span>
              </div>
              <h3 className="mt-7 text-xl font-bold text-navy-950 uppercase">{pillar.title}</h3>
              <p className="mx-auto mt-3 max-w-70 leading-7 text-slate-600">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
