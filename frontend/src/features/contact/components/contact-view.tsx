'use client';

import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ImmersiveHero } from '@/components/shared/immersive-hero'; // vérifie ce chemin
import { LinkButton } from '@/components/ui/button';
import { ContactForm } from './contact-form';

const container = 'mx-auto max-w-360 px-5 sm:px-8 lg:px-24';
const mapQuery = 'Belle-Vue+Conakry+Pharmacie+Safia';

export function ContactView() {
  const t = useTranslations('Contact');
  const footer = useTranslations('Footer');
  const details = [
    { icon: MapPin, label: t('address'), value: footer('address') },
    { icon: Phone, label: t('phone'), value: footer('phone'), href: 'tel:+224622131751' },
    { icon: Mail, label: t('email'), value: footer('email'), href: `mailto:${footer('email')}` },
    { icon: Clock, label: t('hours'), value: t('hoursValue') },
  ];

  return (
    <div className='bg-surface-50'>
      <ImmersiveHero image="equipe-terrain" eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} className="min-h-[440px]" />

      <section className={`${container} grid gap-10 py-16 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:py-20`}>
        <div className='bg-white p-10 shadow-lg'>
          <h2 className="font-editorial text-3xl font-bold text-navy-950">{t('formTitle')}</h2>
          <p className="mt-2 text-sm text-slate-600">{t('required')}</p>
          <ContactForm />
        </div>

        <aside className='bg-white p-10 shadow-lg'>
          <h2 className="font-editorial text-2xl font-bold text-navy-950">{t('detailsTitle')}</h2>
          <ul className="mt-6 divide-y divide-border-200 border-y border-border-200">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4 py-5">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-brand-600" />
                <div className="min-w-0 text-sm break-words">
                  <h3 className="font-semibold text-navy-950">{label}</h3>
                  {href ? (
                    <a href={href} className="mt-1 block text-slate-600 hover:text-brand-600">{value}</a>
                  ) : (
                    <p className="mt-1 text-slate-600">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className={`${container} pb-20`}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-editorial text-3xl font-bold text-navy-950">{t('findTitle')}</h2>
          <LinkButton href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer">
            {t('directions')} <Navigation aria-hidden="true" className="size-4" />
          </LinkButton>
        </div>
        <iframe
          title={t('findTitle')}
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-xl border border-border-200"
        />
      </section>
    </div>
  );
}