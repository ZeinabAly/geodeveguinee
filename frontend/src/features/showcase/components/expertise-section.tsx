'use client';

import { Compass, Layers, Leaf, ShieldCheck, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';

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

export function ExpertiseSection() {
  const t = useTranslations('Showcase.Expertise');
  const prefersReducedMotion = useReducedMotion();
  const items = t.raw('items') as ExpertiseItem[];

  return (
    <section id="expertises" className="bg-surface-50 py-16 sm:py-20">
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-24">
        <div className="space-y-3">
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-navy-950 sm:text-[38px] lg:text-[44px] lg:leading-12.75">
            {t('title')}
          </h2>
          <p className="max-w-195 text-[15px] leading-6 text-slate-600 sm:text-[16px] sm:leading-6.25">
            {t('subtitle')}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {items.map((item, index) => {
            const Icon = iconMap[item.key];
            const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <motion.article
                key={item.key}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className={`group flex min-h-55.25 flex-col justify-between rounded-[9px] border border-border-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-600 hover:shadow-sm ${spanClass}`}
              >
                <div className="space-y-3">
                  <div className="flex size-8 items-center justify-center text-brand-600">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-[18px] font-semibold leading-5.75 text-navy-950">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-4.75 text-slate-600">{item.description}</p>
                </div>

                <div className="flex justify-end pt-4">
                  <span
                    aria-hidden="true"
                    className="text-[19px] font-semibold leading-5.25 text-brand-600 transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
