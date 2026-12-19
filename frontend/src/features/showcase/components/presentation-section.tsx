'use client';

import { ImageIcon, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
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
            className="space-y-5 lg:col-span-5"
          >
            <p className="text-[12px] font-semibold leading-[17px] tracking-wider text-[#005ebd] uppercase">
              {t('eyebrow')}
            </p>
            <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0b2340] sm:text-[38px] lg:text-[44px] lg:leading-[50px]">
              {t('title')}
            </h2>
            <p className="text-[15px] leading-[25px] text-[#526479] sm:text-[16px] sm:leading-[26px]">
              {t('paragraph1')}
            </p>
            <p className="text-[15px] leading-[25px] text-[#526479] sm:text-[16px] sm:leading-[26px]">
              {t('paragraph2')}
            </p>
            <div className="pt-2">
              <LinkButton href="#philosophie" variant="primary" className="!px-7">
                {t('cta')} <ArrowRight size={18} />
              </LinkButton>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative pb-6 pl-4 sm:pl-6 lg:col-span-7"
          >
            {/* Offset light-blue composition backing from Figma */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-6 top-6 rounded-[9px] bg-[#ddedfa]"
            />
            <div className="relative aspect-[686/435] w-full overflow-hidden rounded-[9px] border border-[#dce6ee] bg-[#e9f2f9]">
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#526479]">
                <ImageIcon className="h-10 w-10" />
                <span className="text-xs font-semibold tracking-wide uppercase">
                  {t('imagePlaceholder')}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 rounded-[4px] bg-[#0b2340] px-2.5 py-1.5">
                <span className="block text-[10px] font-semibold leading-[15px] tracking-wider text-white uppercase">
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
