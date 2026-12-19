'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { LinkButton } from '@/components/ui/button';

export function ContactBannerSection() {
  const t = useTranslations('Showcase.ContactBanner');
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="contact" className="bg-[#ddedfa] py-14 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-[680px] space-y-2">
            <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0b2340] sm:text-[38px] lg:text-[44px] lg:leading-[51px]">
              {t('title')}
            </h2>
            <p className="text-[15px] leading-[24px] text-[#526479] sm:text-[16px] sm:leading-[25px]">
              {t('subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LinkButton href="#coordonnees" variant="primary" className="!px-7">
              {t('primaryCta')}
            </LinkButton>
            <LinkButton href="#documentation" variant="outline" className="!px-6">
              {t('secondaryCta')}
            </LinkButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
