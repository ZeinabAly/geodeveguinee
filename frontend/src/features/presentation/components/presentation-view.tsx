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
      <ImmersiveHero image="mine" eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} className="h-[400px] text-left">
      </ImmersiveHero>

      
      <section className={`${container} grid items-center gap-14 py-20 lg:grid-cols-2`}>
        <Reveal className='text-justify'>
          <h2 className="text-3xl font-editorial font-bold text-brand-600">{t('aboutTitle')}</h2>
          <p className="mt-5 leading-7 text-slate-600">{t('about1')}</p>
          <p className="mt-5 leading-7 text-slate-600">{t('about2')}</p>
        </Reveal>
        <Reveal delay={0.1} className="relative p-7">
          {/* Demi-cercles décalés de la maquette */}
          <span className="absolute top-0 left-0 h-32 w-32 rounded-t-full bg-brand-600" />
          <span className="absolute right-0 bottom-0 h-32 w-32 rounded-b-full bg-brand-700" />

          <Photo
            name="releves"
            alt={t('aboutImageAlt')}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[5/3] rounded-sm shadow-lg"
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

          
      <section className="overflow-hidden bg-surface-50 py-16 lg:py-20">
        <div className={container}>
          <div className="text-center">
            <p className="text-xs font-bold tracking-widest text-leaf-600 uppercase">{t('environmentTag')}</p>
            <h2 className="mt-3 text-3xl font-editorial font-bold tracking-tight text-navy-950">
              {t('environmentTitle')}
            </h2>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {items('environment').map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="group">
                {/* Photo posée sur un cadre décalé, une seule couleur */}
                <div className="relative mr-3 h-44 -skew-x-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-3 translate-y-3 border-2 border-navy-950/25 transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4 motion-reduce:transition-none"
                  />
                  <div className="relative h-full overflow-hidden bg-navy-950">
                    <Photo
                      name={environmentImages[index]}
                      alt=""
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full"
                    />
                  </div>
                </div>
                <h3 className="mt-7 text-base font-bold text-navy-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className={container}>
          <div className="text-center">
            <h2 className="font-editorial text-3xl font-bold text-navy-950 sm:text-4xl">{t('missionTitle')}</h2>
            <p className="mx-auto mt-3 max-w-150 text-slate-600">{t('missionSubtitle')}</p>
          </div>

          <ol className="mt-12 grid border-y border-border-200 md:grid-cols-3 md:divide-x md:divide-border-200 text-justify">
            {items('mission').map((item, index) => (
              <li key={item.title} className="border-b border-border-200 last:border-b-0 md:border-b-0">
                <Reveal delay={index * 0.1} className="group h-full px-2 py-8 md:px-8">
                  <span aria-hidden="true" className="text-5xl font-bold text-navy-950/15">
                    0{index + 1}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-4 block h-1 w-10 bg-leaf-600 transition-all duration-300 group-hover:w-20 motion-reduce:transition-none"
                  />
                  <h3 className="mt-5 text-xl font-bold text-navy-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-navy-950 py-24 text-center text-white lg:py-32">
        {/* Photo de fond, assombrie */}
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Photo name="equipe-terrain" alt="" sizes="100vw" className="h-full w-full" />
          <div className="absolute inset-0 bg-navy-950/80" />
        </div>

        <Reveal className={container}>
          <p className="text-xs font-bold tracking-widest text-[#7fdcb5] uppercase">{t('teamEyebrow')}</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-editorial text-3xl leading-tight font-bold sm:text-5xl">
            {t('teamTitle')}
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/80">{t('teamText')}</p>
          <LinkButton href="/equipe" variant="light" className="mt-9">
            {t('teamCta')} <ArrowRight aria-hidden="true" className="size-4" />
          </LinkButton>
        </Reveal>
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
