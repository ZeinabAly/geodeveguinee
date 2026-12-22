'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { MiningCycle } from '@/components/shared/mining-cycle';
import { LinkButton } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function MiningCycleSection() {
  const t = useTranslations('Showcase.MiningCycle');
  const prefersReducedMotion = useReducedMotion();
  return (
    <section className="bg-navy-950">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
        <div className="py-20 text-white lg:py-28">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="space-y-5 lg:col-span-5"
            >
              <h2 className="text-[30px] font-editorial font-bold leading-tight text-white sm:text-[38px] lg:text-[42px] lg:leading-[49px]">
                {t('title')}
              </h2>
              <p className="max-w-[371px] text-[15px] leading-[23px] text-[#cbd9e8]">
                {t('subtitle')}
              </p>
              <div className="pt-2">
                <LinkButton href="/expertise" variant="dark" className="!px-6">
                  {t('cta')}
                  <ArrowRight aria-hidden="true" className="size-5" />
                </LinkButton>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <MiningCycle active={0} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
