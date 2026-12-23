'use client';

import { ImageIcon } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import Image from 'next/image'

export function PartnersSection() {
  const t = useTranslations('Showcase.Partners');
  const prefersReducedMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const partners: { name: string; logo?: string }[] = [
    { name: 'Partenaire 1' }, // ex. : { name: 'Nom', logo: '/images/partners/nom.png' }
    { name: 'Partenaire 2' },
    { name: 'Partenaire 3' },
    { name: 'Partenaire 4' },
  ];

  const half = Array.from({ length: Math.ceil(8 / partners.length) }, () => partners).flat();

  return (
  <section className="bg-white py-14 sm:py-16 lg:py-20">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h2 className="font-editorial text-3xl font-bold text-navy-950 sm:text-[44px]">{t('title')}</h2>
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex h-[44px] cursor-pointer items-center justify-center rounded-sm bg-[#f2f6f9] px-4 text-[12px] font-semibold text-[#0b2340] transition-colors hover:bg-[#ddedfa]"
        >
          {isPaused ? t('resume') : t('pause')}
        </button>
      </div>

      <div className="overflow-hidden border-y border-border-200 bg-surface-50 py-6">
        <ul
          className="partner-marquee flex w-max"
          style={{ animationPlayState: isPaused || prefersReducedMotion ? 'paused' : 'running' }}
        >
          {[...half, ...half].map((partner, index) => (
            <li
              key={index}
              aria-hidden={index >= partners.length}
              className="mr-4 flex h-24 w-52 shrink-0 items-center justify-center gap-3 rounded-sm border border-border-200 bg-white px-4"
            >
              {partner.logo ? (
                <Image src={partner.logo} alt={partner.name} width={160} height={64} className="max-h-16 w-auto object-contain" />
              ) : (
                <>
                  <ImageIcon className="size-5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span className="text-center text-sm font-semibold text-navy-950">{partner.name}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
  );
}
