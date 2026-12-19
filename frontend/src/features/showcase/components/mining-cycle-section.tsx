'use client';

import { ImageIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { LinkButton } from '@/components/ui/button';

export function MiningCycleSection() {
  const t = useTranslations('Showcase.MiningCycle');
  const prefersReducedMotion = useReducedMotion();
  return (
    <section className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
        <div className="overflow-hidden rounded-[12px] bg-[#0b2340] px-6 py-12 text-white sm:px-10 lg:px-12 lg:py-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="space-y-5 lg:col-span-5"
            >
              <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[42px] lg:leading-[49px]">
                {t('title')}
              </h2>
              <p className="max-w-[371px] text-[15px] leading-[23px] text-[#cbd9e8]">
                {t('subtitle')}
              </p>
              <div className="pt-2">
                <LinkButton href="#expertises" variant="dark" className="!px-6">
                  {t('cta')}
                </LinkButton>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex aspect-[570/398] w-full flex-col items-center justify-center gap-2 rounded-[10px] border border-white/15 bg-[#122d4f]/70 p-6 text-white/50 lg:col-span-7"
            >
              <ImageIcon className="h-10 w-10" aria-hidden="true" />
              <span className="text-center text-[11px] font-semibold tracking-wide uppercase">
                {t('diagramPlaceholder')}
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
