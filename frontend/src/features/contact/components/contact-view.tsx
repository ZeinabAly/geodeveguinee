'use client';

import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { PageHero } from '@/components/shared/page-hero';
import { LinkButton } from '@/components/ui/button';
import { ContactForm } from './contact-form';

const container = 'mx-auto max-w-360 px-5 sm:px-8 lg:px-24';

export function ContactView() {
  const t = useTranslations('Contact');
  const footer = useTranslations('Footer');
  const details = [
    { icon: MapPin, label: t('address'), value: footer('address') },
    { icon: Phone, label: t('phone'), value: footer('phone'), href: 'tel:+224622131751' },
    { icon: Mail, label: t('email'), value: footer('email') },
    { icon: Clock, label: t('hours'), value: t('hoursValue') },
  ];

  return (
    <>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        decoration={
          // Courbes de niveau de la maquette
          <svg
            aria-hidden="true"
            viewBox="0 0 400 300"
            className="absolute top-0 right-0 h-full w-1/2 fill-none stroke-white/10"
          >
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                transform={`translate(250 150) scale(${0.3 + i * 0.16}) translate(-250 -150)`}
                d="M170 140C180 80 230 110 260 70s60 30 80 70 40 90-20 100-70-20-110-10-45-40-40-90Z"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
        }
      />

      <section className={`${container} grid gap-10 py-20 lg:grid-cols-[3fr_2fr]`}>
        <div>
          <h2 className="text-3xl font-bold">{t('formTitle')}</h2>
          <p className="mt-2 text-xs text-slate-600">{t('required')}</p>
          <ContactForm />
        </div>
        <aside className="self-start rounded-sm bg-surface-50 p-7">
          <h2 className="text-xl font-bold">{t('detailsTitle')}</h2>
          <ul className="mt-6 space-y-6">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-3">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-brand-600" />
                <div className="min-w-0 text-sm break-words">
                  <h3 className="font-semibold">{label}</h3>
                  {href ? (
                    <a href={href} className="text-brand-600 hover:underline">
                      {value}
                    </a>
                  ) : (
                    <p className="text-slate-600">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="bg-surface-50 py-14">
        <div className={container}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-bold">{t('findTitle')}</h2>
            <LinkButton
              href="https://www.google.com/maps/search/?api=1&query=Belle-Vue+Conakry+Pharmacie+Safia"
              target="_blank"
              rel="noreferrer"
            >
              {t('directions')} <Navigation aria-hidden="true" className="size-4" />
            </LinkButton>
          </div>
          <div className="relative mt-6 flex h-70 items-center justify-center overflow-hidden rounded-sm bg-white">
            {/* Plan schématique : îlots inclinés et axe principal, comme sur la maquette */}
            <svg aria-hidden="true" className="absolute inset-0 h-full w-full">
              <defs>
                <pattern
                  id="blocks"
                  width="52"
                  height="34"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(18)"
                >
                  <rect
                    width="44"
                    height="26"
                    fill="var(--color-surface-50)"
                    stroke="var(--color-border-200)"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#blocks)" />
              <line x1="0" y1="25%" x2="100%" y2="80%" stroke="white" strokeWidth="14" />
              <line
                x1="0"
                y1="25%"
                x2="100%"
                y2="80%"
                stroke="var(--color-slate-200)"
                strokeWidth="2"
              />
            </svg>
            <div className="relative flex items-center gap-3 rounded-sm bg-white p-3 shadow-md">
              <span className="rounded-sm bg-brand-600 p-2 text-white">
                <MapPin aria-hidden="true" />
              </span>
              <p className="text-sm">
                <strong className="block">Géo Développement Guinée</strong>
                Immeuble Mathurin Bangoura
              </p>
            </div>
            <p className="absolute bottom-3 left-3 bg-white px-2 py-1 text-[11px] font-bold text-slate-600 uppercase">
              {t('mapNotice')}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
