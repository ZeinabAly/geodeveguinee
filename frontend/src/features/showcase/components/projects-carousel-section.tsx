'use client';

import { ImageIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { LinkButton } from '@/components/ui/button';

interface ProjectItem {
  index: string;
  shortLabel: string;
  meta: string;
  title: string;
}

export function ProjectsCarouselSection() {
  const t = useTranslations('Showcase.Projects');
  const prefersReducedMotion = useReducedMotion();
  const items = t.raw('items') as ProjectItem[];

  const [activeIndex, setActiveIndex] = useState(1);

  const total = items.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const activeItem = items[activeIndex];
  const prevItem = items[prevIndex];
  const nextItem = items[nextIndex];

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % total);
  }

  return (
    <section id="realisations" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0b2340] sm:text-[38px] lg:text-[44px] lg:leading-[51px]">
            {t('title')}
          </h2>
          <LinkButton href="#realisations-carousel" variant="outline" className="!h-[48px] !px-5">
            {t('allProjectsCta')}
          </LinkButton>
        </div>

        <div id="realisations-carousel" className="space-y-4">
          <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12">
            {/* Left secondary card (hidden on mobile) */}
            <motion.button
              type="button"
              onClick={handlePrev}
              aria-label={prevItem.shortLabel}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              className="group relative hidden h-[352px] cursor-pointer overflow-hidden rounded-[10px] bg-[#153154] text-left md:col-span-3 md:block"
            >
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/30">
                <ImageIcon className="h-8 w-8" />
                <span className="text-[11px] font-semibold uppercase">{t('imagePlaceholder')}</span>
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0b2340]/22 to-[#0b2340]/85"
              />
              <div className="absolute inset-x-2 bottom-6 rounded-[5px] bg-[#0b2340] px-2.5 py-2">
                <span className="block text-[13px] font-bold leading-[14px] text-white">
                  {prevItem.shortLabel}
                </span>
              </div>
            </motion.button>

            {/* Center featured card */}
            <motion.div
              key={activeItem.index}
              initial={prefersReducedMotion ? false : { opacity: 0.75, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative h-[320px] overflow-hidden rounded-[10px] bg-[#153154] sm:h-[360px] md:col-span-6 md:h-[390px]"
            >
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/30">
                <ImageIcon className="h-10 w-10" />
                <span className="text-xs font-semibold uppercase">{t('imagePlaceholder')}</span>
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0b2340]/10 to-[#0b2340]/95"
              />
              <div className="absolute inset-x-4 bottom-6 rounded-[5px] bg-[#0b2340] px-3 py-2.5 sm:inset-x-5">
                <p className="text-[13px] font-semibold leading-[16px] text-[#ddedfa]">
                  {activeItem.meta}
                </p>
                <h3 className="mt-1 text-[24px] font-bold leading-[30px] tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[35px]">
                  {activeItem.title}
                </h3>
              </div>
            </motion.div>

            {/* Right secondary card (hidden on mobile) */}
            <motion.button
              type="button"
              onClick={handleNext}
              aria-label={nextItem.shortLabel}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              className="group relative hidden h-[352px] cursor-pointer overflow-hidden rounded-[10px] bg-[#153154] text-left md:col-span-3 md:block"
            >
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/30">
                <ImageIcon className="h-8 w-8" />
                <span className="text-[11px] font-semibold uppercase">{t('imagePlaceholder')}</span>
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0b2340]/22 to-[#0b2340]/85"
              />
              <div className="absolute inset-x-2 bottom-6 rounded-[5px] bg-[#0b2340] px-2.5 py-2">
                <span className="block text-[13px] font-bold leading-[14px] text-white">
                  {nextItem.shortLabel}
                </span>
              </div>
            </motion.button>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[12px] font-semibold leading-[17px] text-[#526479]">
              {activeItem.index} &nbsp;/&nbsp; 0{total}
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t('prevLabel')}
                className="flex size-[48px] cursor-pointer items-center justify-center border border-[#005ebd]/65 text-[21px] font-semibold text-[#0b2340] transition-colors hover:bg-[#f2f6f9]"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t('nextLabel')}
                className="flex size-[48px] cursor-pointer items-center justify-center border border-[#005ebd]/65 text-[21px] font-semibold text-[#0b2340] transition-colors hover:bg-[#f2f6f9]"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
