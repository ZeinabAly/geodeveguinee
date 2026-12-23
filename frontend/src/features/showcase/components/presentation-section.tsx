'use client';

import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Photo } from '@/components/shared/photo';
import { LinkButton } from '@/components/ui/button';

export function PresentationSection() {
  const t = useTranslations('Showcase.Presentation');
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="presentation" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-5 text-justify"
          >
            <p className="text-[12px] font-semibold leading-[17px] tracking-wider text-[var(--color-brand-600)] uppercase">
              {t('eyebrow')}
            </p>
            <h2 className="text-left text-3xl sm:text-[35px] lg:text-[38px] font-editorial font-bold text-[#0b2340] ">
              {t('title')}
            </h2>
            <p className="text-[15px] leading-[25px] text-[#526479] sm:text-[16px] sm:leading-[26px]">
              {t('paragraph1')}
            </p>
            <p className="text-[15px] leading-[25px] text-[#526479] sm:text-[16px] sm:leading-[26px]">
              {t('paragraph2')}
            </p>
            <div className="pt-2">
              <LinkButton href="/presentation" variant="primary" className="!px-7">
                {t('cta')} <ArrowRight size={18} />
              </LinkButton>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="pr-4 pb-4 sm:pr-6 sm:pb-6 lg:col-span-6"
          >
            <div className="group relative aspect-[686/435] w-full">
              {/* Cadre décalé derrière la photo */}
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 border-[3px] border-brand-600 transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6 motion-reduce:transition-none sm:translate-x-6 sm:translate-y-6 sm:group-hover:translate-x-8 sm:group-hover:translate-y-8"
              />
              {/* Photo */}
              <div className="relative h-full w-full overflow-hidden bg-[#153154] shadow-xl">
                <Photo
                  name="equipe-terrain"
                  alt={t('imagePlaceholder')}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="h-full w-full"
                />
                <span className="absolute bottom-4 left-4 bg-[#0b2340] px-3 py-1.5 text-[10px] font-semibold tracking-wider text-white uppercase">
                  {t('imageCaption')}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
