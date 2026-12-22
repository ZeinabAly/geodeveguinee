'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Photo } from '@/components/shared/photo';
import { LinkButton } from '@/components/ui/button';

interface ProjectItem {
  index: string;
  shortLabel: string;
  meta: string;
  title: string;
}

const projectImages = ['cartographie', 'boke', 'consultation'];

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#035ec2]';
const arrowButton = `flex size-12 cursor-pointer items-center justify-center rounded-full border border-[#0b2340]/15 text-[#0b2340] transition-colors hover:border-[#0b2340] hover:bg-[#0b2340] hover:text-white ${focusRing}`;

export function ProjectsCarouselSection() {
  const t = useTranslations('Showcase.Projects');
  const prefersReducedMotion = useReducedMotion();
  const items = t.raw('items') as ProjectItem[];
  const [activeIndex, setActiveIndex] = useState(1);

  const total = items.length;
  const activeItem = items[activeIndex];
  const prevItem = items[(activeIndex - 1 + total) % total];
  const nextItem = items[(activeIndex + 1) % total];

  const handlePrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const handleNext = () => setActiveIndex((i) => (i + 1) % total);

  const sideCard = (item: ProjectItem, onClick: () => void) => (
    <button
      type="button"
      onClick={onClick}
      aria-label={item.shortLabel}
      className={`group relative h-[240px] min-w-0 cursor-pointer overflow-hidden rounded-xl sm:h-[300px] sm:rounded-2xl md:h-[360px] bg-[#153154] text-left ${focusRing}`}
    >
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none">
        <Photo
          name={projectImages[Number(item.index) - 1]}
          alt=""
          sizes="(min-width: 768px) 25vw, 20vw"
          className="h-full w-full"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0b2340] via-[#0b2340]/40 to-[#0b2340]/20 transition-opacity duration-300 group-hover:opacity-80"
      />
      <span className="absolute inset-x-5 bottom-5 hidden text-sm font-semibold leading-snug text-white sm:block">
        {item.shortLabel}
      </span>
    </button>
  );

  return (
    <section id="realisations" className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span aria-hidden="true" className="mb-4 block h-1 w-12 rounded-full bg-[#035ec2]" />
            <h2 className="text-[30px] font-bold font-editorial leading-[1.15] tracking-[-0.02em] text-[#0b2340] sm:text-[38px] lg:text-[44px]">
              {t('title')}
            </h2>
          </div>
          <LinkButton href="/references" variant="outline" className="!h-[40px] !px-6">
            {t('allProjectsCta')} 
            <ArrowRight aria-hidden="true" className="size-5" />
          </LinkButton>
        </div>

        <div id="realisations-carousel">
          <div className="grid grid-cols-[1fr_4fr_1fr] items-center gap-2 sm:gap-4 md:grid-cols-[1fr_2fr_1fr] lg:gap-6">
            {sideCard(prevItem, handlePrev)}

            {/* Carte centrale : glisser avec le doigt sur mobile */}
            <motion.div
              onPanEnd={(_, info) => {
                if (info.offset.x > 50) handlePrev();
                if (info.offset.x < -50) handleNext();
              }}
              className="relative h-[320px] min-w-0 touch-pan-y overflow-hidden rounded-xl sm:h-[380px] sm:rounded-2xl bg-[#153154] shadow-2xl shadow-[#0b2340]/25 md:h-[440px]"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={activeItem.index}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut' }}
                  className="absolute inset-0"
                >
                  <Photo
                    name={projectImages[Number(activeItem.index) - 1]}
                    alt=""
                    sizes="(min-width: 768px) 50vw, 66vw"
                    className="h-full w-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0b2340] via-[#0b2340]/45 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-8">
                    <p className="inline-block rounded-full border border-white/25 bg-white/15 px-2 py-1 text-[11px] font-semibold sm:px-3 sm:text-xs text-white backdrop-blur-md">
                      {activeItem.meta}
                    </p>
                    <h3 className="mt-2 text-lg font-bold leading-tight break-words sm:mt-3 tracking-[-0.02em] text-white sm:text-[32px]">
                      {activeItem.title}
                    </h3>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {sideCard(nextItem, handleNext)}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <span className="text-sm font-semibold tabular-nums text-[#526479]">
              <span className="text-[#0b2340]">{activeItem.index}</span> / {String(total).padStart(2, '0')}
            </span>

            <div className="flex items-center">
              {items.map((item, i) => (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={item.shortLabel}
                  aria-current={i === activeIndex}
                  className={`group cursor-pointer px-1 py-3 ${focusRing}`}
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-8 bg-[#035ec2]' : 'w-3 bg-[#0b2340]/20 group-hover:bg-[#0b2340]/40'}`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button type="button" onClick={handlePrev} aria-label={t('prevLabel')} className={arrowButton}>
                <ArrowLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" onClick={handleNext} aria-label={t('nextLabel')} className={arrowButton}>
                <ArrowRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}