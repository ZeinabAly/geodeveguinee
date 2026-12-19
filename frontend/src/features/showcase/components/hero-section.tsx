'use client';

import { ArrowDownToLine } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { LinkButton } from '@/components/ui/button';

interface KeyFigureItem {
  value: string;
  label: string;
}

export function HeroSection() {
  const tHero = useTranslations('Showcase.Hero');
  const tFigures = useTranslations('Showcase.KeyFigures');
  const prefersReducedMotion = useReducedMotion();

  const keyFigures = tFigures.raw('items') as KeyFigureItem[];

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        {/* Right-aligned mine photograph placeholder with Figma gradient veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[65%]"
        >
          <div className="flex h-full w-full items-center justify-end bg-[#153154] pr-10">
            <div className="flex flex-col items-center gap-2 text-white/25"></div>
          </div>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(90deg, rgb(11, 35, 64) 0%, rgba(11, 35, 64, 0.78) 32%, rgba(11, 35, 64, 0.35) 68%, rgba(11, 35, 64, 0.25) 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto min-h-135 max-w-360 px-5 pt-2 pb-20 sm:min-h-0 sm:px-8 sm:pt-16 sm:pb-24 lg:px-24 lg:pt-20.25 lg:pb-28">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-171.25 space-y-6"
          >
            <h1 className="text-[36px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[64px] lg:leading-18">
              {tHero('title')}
            </h1>
            <p className="max-w-[560px] text-[15px] leading-[25px] text-[#ddedfa] sm:text-[17px] sm:leading-[27px]">
              {tHero('subtitle')}
            </p>
            <div className="flex flex-col items-start gap-3 pt-2 sm:flex-row sm:flex-wrap">
              <LinkButton
                href="#expertises"
                variant="light"
                className="w-full max-w-[238px] sm:w-auto"
              >
                {tHero('primaryCta')}
              </LinkButton>
              <LinkButton
                href="#documentation"
                variant="inverse"
                className="w-full max-w-[238px] sm:w-auto"
              >
                {tHero('secondaryCta')} <ArrowDownToLine size={18} />
              </LinkButton>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        aria-label={tFigures('eyebrow')}
        className="bg-gradient-to-r from-[#203562] from-[49.5%] to-[#0b2340] to-[96.15%] text-white"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 lg:px-24">
          <p className="mb-5 text-[12px] font-semibold leading-[17px] tracking-wider text-[#ddedfa] uppercase">
            {tFigures('eyebrow')}
          </p>
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4 lg:gap-0">
            {keyFigures.map((item, index) => (
              <motion.div
                key={item.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`flex flex-col justify-center ${
                  index > 0 ? 'lg:border-l lg:border-white/25 lg:pl-6' : ''
                }`}
              >
                <span className="text-[34px] font-bold leading-[40px] tracking-[-0.02em] text-white sm:text-[43px] sm:leading-[45px]">
                  {item.value}
                </span>
                <span className="mt-2 text-[12px] leading-[16px] text-[#ddedfa]">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
