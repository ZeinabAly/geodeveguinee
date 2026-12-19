'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';

interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export function PhilosophySection() {
  const t = useTranslations('Showcase.Philosophy');
  const prefersReducedMotion = useReducedMotion();
  const pillars = t.raw('pillars') as PillarItem[];

  return (
    <section id="philosophie" className="bg-[#203562] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
        <div className="max-w-[750px] space-y-4">
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[44px] lg:leading-[51px]">
            {t('title')}
          </h2>
          <p className="text-[15px] leading-[25px] text-[#ddedfa] sm:text-[17px] sm:leading-[27px]">
            {t('subtitle')}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative border-t border-white/25 pt-4"
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 left-0 h-[2px] w-[34px] ${
                  index % 2 === 0 ? 'bg-[#79d8bb]' : 'bg-[#8ec8ed]'
                }`}
              />
              <div className="flex items-baseline gap-4">
                <div>
                  <h3 className="text-[24px] font-semibold leading-[30px] text-white sm:text-[28px] sm:leading-[32px]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[20px] text-[#ddedfa]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
