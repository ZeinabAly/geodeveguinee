'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Photo } from '@/components/shared/photo';
import { LinkButton } from '@/components/ui/button';
import { ArrowDown, ArrowDownToLine } from 'lucide-react';

export function ContactBannerSection() {
  const t = useTranslations('Showcase.ContactBanner');
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-navy-950 py-20 lg:py-24">
      <Photo name="terrain" alt="" className="!absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 to-brand-700/80" />
      <span className="absolute -top-40 -right-20 -z-10 size-96 rounded-full border-[48px] border-white/10" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-[680px] space-y-2">
            <h2 className="text-[30px] font-editorial font-bold leading-tight text-white sm:text-[38px] lg:text-[44px] lg:leading-[51px]">
              {t('title')}
            </h2>
            <p className="text-[15px] leading-[24px] text-ice-100 sm:text-[16px] sm:leading-[25px]">
              {t('subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LinkButton href="/contact" variant="light" className="!px-7">
              {t('primaryCta')}
            </LinkButton>
            <LinkButton href="/brochure-gdg.pptx" variant="inverse" className="!px-6">
              {t('secondaryCta')}
              <ArrowDownToLine size={18} aria-hidden="true" />
            </LinkButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
