'use client';

import { ArrowRight, Hammer, Layers, Mountain, Network, ShieldCheck, User } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { PageHero } from '@/components/shared/page-hero';
import { Photo } from '@/components/shared/photo';
import { Reveal } from '@/components/shared/reveal';
import { LinkButton } from '@/components/ui/button';
import { ImmersiveHero } from '@/components/shared/immersive-hero';

interface Item {
  title: string;
  text: string;
  tag?: string;
}

const domainIcons = [Mountain, Layers, ShieldCheck, Hammer];
const environmentImages = ['affleurement', 'riviere', 'releves', 'vegetation'];
const priorityImages = ['roche', 'mine', 'consultation'];
const missionColors = ['#09708c', '#108818', '#0058c0'];
const container = 'mx-auto max-w-360 px-5 sm:px-8 lg:px-24';

export function PresentationView() {
  const t = useTranslations('Presentation');
  const items = (key: string) => t.raw(key) as Item[];

  return (
    <div className="font-body">
      <ImmersiveHero image="mine" title={t('title')} subtitle={t('subtitle')} className="h-[400px] text-left">
      </ImmersiveHero>

      
      <section className={`${container} grid items-center gap-14 py-20 lg:grid-cols-2`}>
        <Reveal>
          <h2 className="text-3xl font-editorial font-bold text-brand-600">{t('aboutTitle')}</h2>
          <p className="mt-5 leading-7 text-slate-600">{t('about1')}</p>
          <p className="mt-5 leading-7 text-slate-600">{t('about2')}</p>
        </Reveal>
        <Reveal delay={0.1} className="relative p-7">
          {/* Demi-cercles décalés de la maquette */}
          <span className="absolute top-0 left-0 h-32 w-32 rounded-t-full bg-brand-600" />
          <span className="absolute right-0 bottom-0 h-32 w-32 rounded-b-full bg-brand-700" />
          <Photo
            name="equipe-terrain"
            alt={t('aboutImageAlt')}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[5/3] rounded-sm"
          />
        </Reveal>
      </section>

      <section>
        <h2 className={`${container} font-editorial mb-8 text-3xl font-bold text-brand-600`}>
          {t('domainsTitle')}
        </h2>
        <div className="bg-navy-950 text-white">
          <div className={`${container} grid sm:grid-cols-2 lg:grid-cols-4`}>
            {items('domains').map((item, index) => {
              const Icon = domainIcons[index];
              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.08}
                  className="border-white/20 px-5 py-10 text-center lg:not-first:border-l"
                >
                  <Icon aria-hidden="true" className="mx-auto size-9 text-mint-300" />
                  <h3 className="mt-4 font-bold uppercase">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-ice-100">{item.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface-50 py-6">
        <div className={`${container} grid gap-8 lg:grid-cols-[1fr_4fr]`}>
          <div className="self-center">
            <h2 className="text-lg font-bold text-navy-950 uppercase">{t('environmentTitle')}</h2>
            <span className="mt-3 block h-0.5 w-9 bg-leaf-600" />
            <p className="mt-4 inline-block rounded-sm bg-navy-950 px-4 py-2 text-xs font-bold text-white uppercase">
              {t('environmentTag')}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items('environment').map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="group">
                <Photo
                  name={environmentImages[index]}
                  alt=""
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="h-40 [clip-path:polygon(18%_0,100%_0,82%_100%,0_100%)]"
                />
                <h3 className="mt-4 text-sm font-bold text-navy-950 uppercase">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-50 py-20 text-center">
        <div className={container}>
          <h2 className="text-3xl font-editorial font-bold text-navy-950">{t('missionTitle')}</h2>
          <p className="mt-3 text-slate-600">{t('missionSubtitle')}</p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {items('mission').map((item, index) => (
              <Reveal key={item.title} delay={index * 0.1}>
                <div className="relative" style={{ color: missionColors[index] }}>
                  {/* Arc ouvert, numéro et connecteur en L de la maquette */}
                  <div className="relative mx-auto size-44">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 176 176"
                      className="absolute inset-0 fill-none stroke-current opacity-50"
                    >
                      <path d="M163 66A78 78 0 1 0 163 110" strokeWidth="2" />
                      <circle cx="163" cy="66" r="3" className="fill-current" />
                      <circle cx="163" cy="110" r="3" className="fill-current" />
                    </svg>
                    <span className="absolute inset-6 flex items-center justify-center rounded-full bg-current shadow-xl">
                      <span className="text-4xl font-bold text-white">0{index + 1}</span>
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute top-22 bottom-0 left-0 hidden w-[calc(50%-88px)] rounded-tl-[10px] border-t-2 border-l-2 border-current/50 lg:block"
                  />
                  <h3 className="mt-6 text-xl font-bold uppercase">{item.title}</h3>
                  <p className="mx-auto mt-3 max-w-70 border-b-2 border-current/50 pb-5 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${container} py-20 text-center`}>
        <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
          {t('orgEyebrow')}
        </p>
        <h2 className="mt-3 font-editorial text-4xl font-bold text-navy-950">{t('orgTitle')}</h2>
        <p className="mt-3 text-slate-600">{t('orgSubtitle')}</p>
        <Reveal className="mx-auto mt-8 w-fit rounded-sm border border-border-200 bg-white px-10 py-6 shadow-md">
          <p className="text-xs font-bold text-brand-600 uppercase">{t('direction')}</p>
          <p className="mt-2 text-xl font-bold">{t('director')}</p>
          <p className="mt-2 flex items-center justify-center gap-2 text-sm text-slate-600">
            <Network aria-hidden="true" className="size-4" />
            {t('directionUnit')}
          </p>
        </Reveal>
        <span className="mx-auto block h-8 w-px bg-slate-200" />
        <ul className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-4 sm:grid-cols-5 xl:grid-cols-10">
          {Array.from({ length: 10 }, (_, index) => (
            <li
              key={index}
              className="rounded-sm border border-border-200 px-1 py-6 text-xs font-semibold transition-colors hover:border-brand-600"
            >
              <User aria-hidden="true" className="mx-auto mb-3 size-5 text-brand-600" />
              {t('member')}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t-2 border-slate-200 bg-surface-50 py-16">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-editorial font-bold text-4xl text-navy-950">
                {t.rich('whyTitle', { em: (chunks) => <em className='text-brand-600'>{chunks}</em> })}
              </h2>
              <p className="mt-4 max-w-140 leading-7 text-slate-600">{t('whySubtitle')}</p>
            </div>
            <LinkButton href="/contact" variant="light">
              {t('contactCta')} <ArrowRight aria-hidden="true" className="size-4 text-leaf-600" />
            </LinkButton>
          </div>
          <div className="mt-10 flex flex-wrap gap-5">
            {items('why').map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.08}
                className={`flex flex-1 flex-col min-w-[250px] justify-between rounded-sm p-6 transition-transform hover:-translate-y-1 ${
                  index === 0 ? 'bg-leaf-50' : 'bg-white hover:bg-leaf-50'
                }`}
              >
                <div>
                  <h3 className="text-2xl font-bold text-navy-950">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>

                <p
                  className={`mt-8 w-fit rounded-sm px-5 py-2 text-xs font-semibold ${
                    index === 0 ? 'bg-white' : 'bg-leaf-50'
                  }`}
                >
                  {item.tag}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-leaf-600 bg-navy-950 py-10 text-white">
        <div className={container}>
          <h2 className="text-xl font-bold uppercase">{t('prioritiesTitle')}</h2>
          <span className="mt-2 block h-0.5 w-8 bg-leaf-600" />
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {items('priorities').map((item, index) => (
              <figure
                key={item.title}
                className="border-white/30 md:not-first:border-l md:not-first:pl-8"
              >
                <blockquote className="min-h-12 text-sm leading-6">{item.text}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <Photo
                    name={priorityImages[index]}
                    alt=""
                    sizes="48px"
                    className="size-12 rounded-full"
                  />
                  <span>
                    <span className="block text-sm font-bold">{item.title}</span>
                    <span className="text-xs text-slate-200 uppercase">{item.tag}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
