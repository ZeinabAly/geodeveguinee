'use client';

import { UserRound } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ImmersiveHero } from '@/components/shared/immersive-hero';
import { Photo } from '@/components/shared/photo';
import { Reveal } from '@/components/shared/reveal';
import { SectionTitle } from '@/components/shared/section-title';
import { LinkButton } from '@/components/ui/button';

interface Group {
  name: string;
  members: { name: string; role: string; bio: string }[];
}

interface Value {
  title: string;
  text: string;
}

const groupTones = ['text-navy-950', 'text-brand-600', 'text-leaf-600', 'text-sun-500'];
const container = 'mx-auto max-w-312 px-5 sm:px-8';

export function TeamView() {
  const t = useTranslations('Team');
  const groups = t.raw('groups') as Group[];
  const values = t.raw('values') as Value[];

  return (
    <div className="font-body">
      <ImmersiveHero
        image="equipe-terrain"
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        className='min-h-[520px]'
      />

      <section className={`${container} py-20 lg:py-28`}>
        <SectionTitle center title={t('membersTitle')} subtitle={t('membersSubtitle')} />

        <Reveal className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-110 p-8">
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 size-40 rounded-t-full bg-brand-600"
            />
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 size-40 rounded-b-full bg-leaf-600"
            />
            <div className="relative flex aspect-[4/5] flex-col items-center justify-center gap-4 rounded-sm bg-ice-100 text-brand-600 shadow-xl">
              <UserRound aria-hidden="true" className="size-24" strokeWidth={1} />
              <p className="text-sm font-bold">{t('portraitPending')}</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-leaf-600 uppercase">
              {t('directorRole')}
            </p>
            <h3 className="mt-3 font-editorial font-bold text-4xl text-navy-950">{t('directorName')}</h3>
            <p className="mt-6 border-l-4 border-brand-600 pl-6 text-lg leading-8 text-slate-600 italic">
              {t('directorBio')}
            </p>
          </div>
        </Reveal>
      </section>

      {groups.map((group, groupIndex) => (
        <section
          key={group.name}
          className={`py-16 ${groupIndex % 2 === 0 ? 'bg-surface-50' : ''}`}
        >
          <div className={container}>
            <h3 className="text-center font-editorial font-bold text-3xl text-navy-950">{group.name}</h3>
            <ul className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-12">
              {group.members.map((member, index) => (
                <li key={`${member.name}-${index}`} className="w-56">
                  <Reveal delay={index * 0.07} className="group text-center">
                    <div className={`relative mx-auto size-44 ${groupTones[groupIndex]}`}>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border-2 border-current border-r-transparent transition-transform duration-700 group-hover:rotate-180"
                      />
                      <span className="absolute inset-3 flex flex-col items-center justify-center gap-2 rounded-full bg-white text-slate-600 shadow-lg">
                        <UserRound aria-hidden="true" className="size-12" strokeWidth={1} />
                        <span className="text-[11px]">{t('photoPending')}</span>
                      </span>
                    </div>
                    <p className="mt-5 text-lg font-bold text-navy-950">{member.name}</p>
                    <p className="mt-1 text-xs font-bold tracking-wider text-brand-600 uppercase">
                      {member.role}
                    </p>
                    <p className="mt-2 text-xs leading-6 text-slate-600 italic font-semibold">{member.bio}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="grid bg-navy-950 text-white lg:grid-cols-2">
        <Photo name="terrain" alt="" sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-80" />
        <div className="p-8 sm:p-14 lg:p-20">
          <h2 className="font-editorial font-bold text-3xl sm:text-4xl">{t('spiritTitle')}</h2>
          <p className="mt-6 leading-7 text-ice-100">{t('spiritText')}</p>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {values.map((value) => (
              <li key={value.title} className="border-t-2 border-leaf-600 pt-4">
                <h3 className="font-bold">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-200">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${container} flex flex-col items-center py-20 text-center`}>
        <SectionTitle center title={t('ctaTitle')} />
        <LinkButton href="/contact" className="mt-8 !h-14 !px-10">
          {t('contactCta')}
        </LinkButton>
      </section>
    </div>
  );
}
