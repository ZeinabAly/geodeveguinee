'use client';

import {
  ArrowRight,
  Cog,
  Droplet,
  HandCoins,
  HardHat,
  Leaf,
  Mountain,
  PencilRuler,
  Scale,
  Truck,
  Users,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { MiningCycle } from '@/components/shared/mining-cycle';
import { ImmersiveHero } from '@/components/shared/immersive-hero';
import { PageHero } from '@/components/shared/page-hero';
import { Photo } from '@/components/shared/photo';
import { Reveal } from '@/components/shared/reveal';
import { LinkButton } from '@/components/ui/button';
import { ContactBannerSection } from '@/features/showcase/components/contact-banner-section';
import { motion } from 'motion/react';


interface Domain {
  title: string;
  summary: string;
  headline: string;
  text: string;
  tasks: string[];
  scope: string;
}

interface Step {
  title: string;
  text: string;
  deliverable: string;
}

interface Solution {
  title: string;
  text: string;
  audience: string[];
}

const domainIcons = [Mountain, Truck, Cog, Leaf];
const domainImages = ['releves', 'mine', 'echantillon', 'vegetation'];
const solutionIcons = [PencilRuler, HardHat, Scale, Droplet, HandCoins, Users];
const container = 'mx-auto max-w-360 px-5 sm:px-8 lg:px-24';
const heading = 'mt-3 font-editorial text-3xl sm:text-[35px] font-bold tracking-tight text-navy-950';

export function ExpertiseView() {
  const t = useTranslations('Expertise');
  const domains = t.raw('domains') as Domain[];
  const steps = t.raw('steps') as Step[];
  const solutions = t.raw('solutions') as Solution[];
  const [domainIndex, setDomainIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const domain = domains[domainIndex];
  const step = steps[stepIndex];

  return (
    <div className="font-body">
      <ImmersiveHero
        image="terrain"
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        className="min-h-[520px]"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="#domaines" className="!bg-leaf-600">
            {t('discoverCta')}
          </LinkButton>
          <LinkButton href="/contact" variant="inverse">
            {t('contactCta')}
          </LinkButton>
        </div>
      </ImmersiveHero>

      {/* NOS EXPERTISES */}
      <section id="domaines" className={`${container} py-20`}>
        <div className="text-center">
          <p className="inline-block rounded-full bg-leaf-50 px-4 py-1.5 text-xs font-bold tracking-widest text-leaf-600 uppercase">
            {t('domainsEyebrow')}
          </p>
          <h2 className={heading}>{t('domainsTitle')}</h2>
          <p className="mx-auto mt-4 max-w-150 text-slate-600">{t('domainsSubtitle')}</p>
        </div>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-8">
          {/* Onglets : une seule ligne sur mobile, une colonne sur grand écran */}
          <div className="flex gap-1 overflow-x-auto rounded-2xl bg-surface-50 p-1.5 [scrollbar-width:none] lg:flex-col lg:gap-1.5 lg:p-2">
            {domains.map((item, index) => {
              const Icon = domainIcons[index];
              const selected = index === domainIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setDomainIndex(index)}
                  className={`relative min-w-21 flex-1 cursor-pointer rounded-xl px-2 py-3 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-leaf-600 lg:flex-none lg:p-3 ${selected ? 'text-white' : 'text-navy-950 hover:bg-white'}`}
                >
                  {selected && (
                    <motion.span
                      layoutId="domain-tab"
                      aria-hidden="true"
                      transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                      className="absolute inset-0 rounded-xl bg-navy-950 shadow-lg shadow-navy-950/20"
                    />
                  )}
                  <span className="relative flex flex-col items-center lg:items-start gap-2 text-center lg:flex-row lg:gap-4 lg:text-left">
                    {/* Icône */}
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${
                        selected ? 'bg-white/10 text-mint-300' : 'bg-white text-brand-600'
                      }`}
                    >
                      <Icon aria-hidden="true" className="lg:size-4 size-5" />
                    </span>

                    {/* Texte : le résumé n'apparaît que sur grand écran */}
                    <span className="min-w-0 lg:flex-1">
                      <span className="block text-[11px] leading-tight font-bold sm:text-xs lg:text-sm">
                        {item.title}
                      </span>
                      <span className="mt-1 hidden text-xs leading-snug opacity-70 lg:line-clamp-1">
                        {item.summary}
                      </span>
                    </span>

                    {/* Flèche */}
                    <ArrowRight
                      aria-hidden="true"
                      className={`hidden size-4 shrink-0 transition-all lg:block ${
                        selected ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Fiche du domaine sélectionné */}
          <article
            key={domain.title}
            className="rise overflow-hidden rounded-3xl border border-border-200 bg-white shadow-xl shadow-navy-950/10"
          >
            <div className="relative h-60 sm:h-80">
              <Photo
                name={domainImages[domainIndex]}
                alt=""
                sizes="(min-width: 1024px) 65vw, 100vw"
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <p className="text-xs font-bold tracking-widest text-mint-300 uppercase">{domain.title}</p>
                <h3 className="mt-2 max-w-xl text-2xl leading-tight font-bold text-white sm:text-3xl">
                  {domain.headline}
                </h3>
              </div>
            </div>

            <div className="p-5 sm:p-8">
              <p className="max-w-2xl text-sm leading-6 text-slate-600">{domain.text}</p>

              <h4 className="sr-only">{t('tasksTitle')}</h4>
              <ul className="mt-5 flex flex-wrap gap-2">
                {domain.tasks.map((task) => (
                  <li
                    key={task}
                    className="flex items-center gap-2 rounded-full bg-leaf-50 px-3.5 py-2 text-xs font-semibold text-navy-950"
                  >
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-leaf-600" />
                    {task}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-4 border-t border-border-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-semibold text-navy-950">{domain.scope}</p>
                <LinkButton href="/contact" className="shrink-0 !rounded-full !bg-leaf-600">
                  {t('serviceCta')} <ArrowRight aria-hidden="true" className="size-4" />
                </LinkButton>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-surface-50 py-20">
        <div className={container}>
          <h2 className={` text-center ${heading}`}>{t('cycleTitle')}</h2>
          <p className="mt-4 text-center text-slate-600">{t('cycleSubtitle')}</p>
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
            <MiningCycle active={stepIndex} onSelect={setStepIndex} />
            <div aria-live="polite" className="relative rounded-sm bg-white p-8 shadow-lg">
              <span
                aria-hidden="true"
                className="absolute top-2 right-5 text-8xl font-bold text-navy-950/5"
              >
                0{stepIndex + 1}
              </span>
              <p className="text-sm font-bold text-leaf-600">
                {t('stepLabel')} 0{stepIndex + 1}
              </p>
              <h3 className="mt-2 text-2xl font-bold">{step.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{step.text}</p>
              <div className="mt-6 rounded-sm bg-surface-50 p-5">
                <p className="text-xs font-bold text-slate-600 uppercase">
                  {t('deliverableLabel')}
                </p>
                <p className="mt-2 font-semibold italic">{step.deliverable}</p>
              </div>
              <p className="mt-8 flex justify-between text-xs font-bold text-slate-600 uppercase">
                <span>{t('progressLabel')}</span>
                <span>{stepIndex + 1}/6</span>
              </p>
              <div className="mt-2 h-1.5 bg-surface-50">
                <div
                  className="h-full bg-leaf-600 transition-all duration-500"
                  style={{ width: `${((stepIndex + 1) / 6) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${container} py-20`}>
        <p className="text-center text-xs font-bold text-leaf-600 uppercase">
          {t('solutionsEyebrow')}
        </p>
        <h2 className={` text-center ${heading}`}>{t('solutionsTitle')}</h2>
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item, index) => {
            const Icon = solutionIcons[index];
            const darkCard = index % 2 === 1;
            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.08}
                className={`rounded-sm p-7 transition-all hover:-translate-y-1 hover:shadow-xl ${darkCard ? 'bg-navy-950 text-white' : 'bg-surface-50 text-navy-950'}`}
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-sm text-white ${darkCard ? 'bg-leaf-600' : 'bg-brand-600'}`}
                >
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-lg font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 opacity-80">{item.text}</p>
                <ul className="mt-5 flex gap-2">
                  {item.audience.map((name) => (
                    <li
                      key={name}
                      className="rounded-sm border border-current/20 px-2 py-1 text-[11px] font-bold uppercase"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-surface-50 py-20">
        <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
          <Reveal className="relative pr-6 pb-10">
            <Photo
              name="boke"
              alt={t('projectsImageAlt')}
              sizes="50vw"
              className="h-100 rounded-sm shadow-xl"
            />
            <div className="absolute right-0 bottom-0 w-52 rounded-sm bg-white p-3 shadow-xl">
              <Photo name="faisabilite" alt="" sizes="200px" className="h-36" />
            </div>
          </Reveal>
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-leaf-600 uppercase">
              {t('projectsEyebrow')}
            </p>
            <h2 className={` ${heading}`}>{t('projectsTitle')}</h2>
            <p className="mt-5 leading-7 text-slate-600">{t('projectsText')}</p>
            <LinkButton href="/references" className="mt-8 !bg-leaf-600">
              {t('projectsCta')} <ArrowRight aria-hidden="true" className="size-4" />
            </LinkButton>
          </div>
        </div>
      </section>

      <ContactBannerSection />
    </div>
  );
}
