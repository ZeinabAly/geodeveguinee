'use client';

import { ImageIcon } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export function PartnersSection() {
  const t = useTranslations('Showcase.Partners');
  const prefersReducedMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0b2340] sm:text-[38px] lg:text-[44px] lg:leading-[51px]">
            {t('title')}
          </h2>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex h-[44px] cursor-pointer items-center justify-center rounded-[4px] bg-[#f2f6f9] px-4 text-[12px] font-semibold text-[#0b2340] transition-colors hover:bg-[#ddedfa]"
          >
            {isPaused ? t('resume') : t('pause')}
          </button>
        </div>

        <div className="relative h-[152px] overflow-hidden rounded-[10px] bg-[#2c2626]">
          <div
            className="partner-track flex h-full w-[2346px]"
            style={{ animationPlayState: isPaused || prefersReducedMotion ? 'paused' : 'running' }}
          >
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="flex h-[152px] w-[782px] shrink-0 items-center justify-around border-r border-white/10 px-6 text-white/45"
              >
                <div className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wide uppercase">
                    {t('placeholder')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
