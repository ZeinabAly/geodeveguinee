'use client';

import { ArrowLeft, ArrowRight, Images, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { PageHero } from '@/components/shared/page-hero';
import { Photo } from '@/components/shared/photo';
import { Reveal } from '@/components/shared/reveal';
import { LinkButton } from '@/components/ui/button';
import { ImmersiveHero } from '@/components/shared/immersive-hero';

type Category = 'geology' | 'resources' | 'environment' | 'risks';

interface Project {
  id: string;
  category: Category;
  title: string;
  text: string;
  place: string;
  period?: string;
  client?: string;
}

const categories: Category[] = ['geology', 'resources', 'environment', 'risks'];

const gallery: Record<string, string[]> = {
  gaoul: ['cartographie', 'affleurement', 'releves', 'equipe-terrain'],
  'sd-mining': ['boke', 'mine', 'mine-large', 'reunion'],
  bauxite: ['bauxite', 'vegetation'],
  consultation: ['consultation'],
  littoral: ['littoral'],
  grm: ['faisabilite'],
};

const fieldPhotos = ['terrain', 'forage', 'riviere', 'vegetation', 'diamant', 'sondage'];
const container = 'mx-auto max-w-360 px-5 sm:px-8 lg:px-24';
const title = 'text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl';
const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600';
const round = `flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 ${focusRing}`;

export function ReferencesView() {
  const t = useTranslations('References');
  const projects = t.raw('projects') as Project[];
  const fieldLabels = t.raw('field') as string[];
  const steps = t.raw('steps') as string[];
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const [photo, setPhoto] = useState<number | null>(null);
  const visible = projects.filter((p) => filter === 'all' || p.category === filter);
  const project = visible.find((p) => p.id === selectedId) ?? visible[0];
  const images = project ? gallery[project.id] : [];

  // Le projet ouvert est inscrit dans l'adresse : il survit au changement de langue.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('projet');
    if (id) setSelectedId(id);
  }, []);

  function select(id: string) {
    setSelectedId(id);
    window.history.replaceState(window.history.state, '', `?projet=${id}`);
  }

  function move(step: number) {
    setPhoto((i) => (i === null ? i : (i + step + images.length) % images.length));
  }

  return (
    <div className="font-body">
      <ImmersiveHero image="mine" eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} className="h-[400px] text-left">
      </ImmersiveHero>

      <section className="bg-surface-50 py-14 sm:py-20">
        <div className={container}>
          {/* Filtres : les domaines servent directement de boutons */}
          <button
            type="button"
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold ${filter === 'all' ? 'bg-navy-950 text-white' : 'bg-white text-navy-950'} ${focusRing}`}
          >
            {t('categories.all')}
          </button>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-4">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={`w-56 shrink-0 cursor-pointer rounded-2xl border p-5 text-left transition-colors lg:w-auto ${filter === category ? 'border-navy-950 bg-navy-950 text-white' : 'border-border-200 bg-white text-navy-950 hover:border-leaf-600'} ${focusRing}`}
              >
                <span className="block font-bold">{t(`categories.${category}`)}</span>
                <span className="mt-2 line-clamp-2 text-xs leading-5 opacity-70">
                  {t(`categoryTexts.${category}`)}
                </span>
              </button>
            ))}
          </div>

          {project && (
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
              <ul className="flex gap-3 overflow-x-auto p-1 lg:flex-col">
                {visible.map((item) => {
                  const selected = item.id === project.id;
                  return (
                    <li key={item.id} className="w-64 shrink-0 lg:w-auto">
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => select(item.id)}
                        className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl bg-white p-3 text-left transition-shadow ${selected ? 'shadow-lg ring-2 ring-leaf-600' : 'hover:shadow-md'} ${focusRing}`}
                      >
                        <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                          <Photo name={gallery[item.id][0]} alt="" sizes="80px" className="h-full w-full" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-leaf-600">
                            {t(`categories.${item.category}`)}
                          </span>
                          <span className="mt-1 line-clamp-2 text-sm font-bold text-navy-950">
                            {item.title}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <article
                key={project.id}
                className="rise overflow-hidden rounded-3xl bg-white shadow-xl shadow-navy-950/10"
              >
                <button
                  type="button"
                  onClick={() => setPhoto(0)}
                  className={`relative block h-64 w-full cursor-zoom-in overflow-hidden sm:h-96 ${focusRing}`}
                >
                  <Photo
                    name={images[0]}
                    alt={project.title}
                    sizes="(min-width: 1024px) 65vw, 100vw"
                    className="h-full w-full"
                  />
                  <span className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-navy-950/80 px-3.5 py-2 text-xs font-bold text-white backdrop-blur">
                    <Images aria-hidden="true" className="size-4" />
                    {images.length}
                  </span>
                </button>

                <div className="p-5 sm:p-8">
                  {images.length > 1 && (
                    <div className="mb-6 flex gap-2 overflow-x-auto">
                      {images.slice(1).map((name, index) => (
                        <button
                          key={name}
                          type="button"
                          onClick={() => setPhoto(index + 1)}
                          aria-label={`${project.title} ${index + 2}`}
                          className={`relative h-20 w-28 shrink-0 cursor-zoom-in overflow-hidden rounded-xl hover:opacity-80 ${focusRing}`}
                        >
                          <Photo name={name} alt="" sizes="112px" className="h-full w-full" />
                        </button>
                      ))}
                    </div>
                  )}
                  <h2 className="text-2xl font-bold text-navy-950">{project.title}</h2>
                  <p className="mt-3 leading-7 text-slate-600">{project.text}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                    {[
                      ['period', project.period],
                      ['place', project.place],
                      ['client', project.client],
                      ['domain', t(`categories.${project.category}`)],
                    ].map(([key, value]) => (
                      <div key={key} className="rounded-xl bg-surface-50 p-4">
                        <dt className="text-xs text-slate-600">{t(`fields.${key}`)}</dt>
                        <dd className="mt-1 text-sm font-bold text-navy-950">{value ?? t('toBeConfirmed')}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </div>
          )}
        </div>
      </section>

      <section className={`${container} py-16`}>
        <h2 className={title}>{t('fieldTitle')}</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {fieldPhotos.map((name, index) => (
            <Reveal key={name} delay={(index % 3) * 0.06}>
              <figure className="group relative h-44 overflow-hidden rounded-2xl sm:h-64">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none">
                  <Photo name={name} alt="" sizes="(min-width: 1024px) 33vw, 50vw" className="h-full w-full" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 to-transparent p-4 pt-10 text-sm font-semibold text-white">
                  {fieldLabels[index]}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface-50 py-16">
        <div className={container}>
          <h2 className={title}>{t('approachTitle')}</h2>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step} className="rounded-2xl bg-white p-6">
                <span aria-hidden="true" className="text-3xl font-bold text-leaf-600">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="mt-3 text-sm font-bold text-navy-950">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${container} py-16`}>
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-navy-950 p-8 text-white sm:p-12">
          <div>
            <h2 className="text-2xl font-bold">{t('ctaTitle')}</h2>
            <p className="mt-2 text-white/70">{t('ctaText')}</p>
          </div>
          <LinkButton href="/contact" variant="light">
            {t('ctaButton')}
          </LinkButton>
        </div>
      </section>

      {/* Galerie plein écran */}
      {photo !== null && project && (
        <dialog
          ref={(element) => {
            if (element && !element.open) element.showModal();
          }}
          aria-label={project.title}
          onClose={() => setPhoto(null)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') move(-1);
            if (e.key === 'ArrowRight') move(1);
          }}
          className="m-auto w-[min(92vw,70rem)] max-w-none bg-transparent text-white backdrop:bg-navy-950/95"
        >
          <div className="flex items-center justify-between gap-4 pb-3">
            <p className="text-sm font-semibold">
              {project.title} · {photo + 1}/{images.length}
            </p>
            <button type="button" onClick={() => setPhoto(null)} aria-label={t('gallery.close')} className={round}>
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="relative h-[65dvh] overflow-hidden rounded-2xl">
            <Photo key={images[photo]} name={images[photo]} alt={project.title} sizes="92vw" className="h-full w-full" />
          </div>
          {images.length > 1 && (
            <div className="flex justify-center gap-3 pt-3">
              <button type="button" onClick={() => move(-1)} aria-label={t('gallery.prev')} className={round}>
                <ArrowLeft aria-hidden="true" />
              </button>
              <button type="button" onClick={() => move(1)} aria-label={t('gallery.next')} className={round}>
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          )}
        </dialog>
      )}
    </div>
  );
}