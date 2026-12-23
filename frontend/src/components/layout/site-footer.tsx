import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { LocaleSwitcher } from './locale-switcher';
import { navigation } from './navigation';
import { ArrowDown, ArrowDownToLine } from 'lucide-react';

export function SiteFooter() {
  const t = useTranslations('Footer');

  return (
    <footer className="bg-[#0b2340] text-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-24">

        {/* Partie principale */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_0.9fr] lg:gap-12">

          {/* Identité de l'entreprise */}
          <div className="flex flex-col items-start">
            <Link href="/" className="mb-5 inline-flex items-center">
              <Image
                src="/images/logo-gdg.png"
                alt={t('companyName')}
                width={160}
                height={65}
                className="h-auto w-[130px] object-contain bg-white -skew-x-12 py-3 px-5"
              />
            </Link>

            <p className="max-w-[300px] text-sm leading-7 text-[#f2f2f2]/80">
              {t('companyDescription')}
            </p>

            <div className="mt-6 h-[3px] w-12 rounded-full bg-[#70a982]" />
          </div>

          {/* Navigation */}
          <div>
            <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.12em] text-white">
              {t('navigationTitle')}
            </h2>

            <ul className="space-y-3.5 text-sm text-[#f2f2f2]/80">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#8fcca0]"
                  >
                    {t(`navLinks.${item.key}`)}
                  </Link>
                </li>
              ))}

              <li>
                <a
                  href="/brochure-gdg.pptx"
                  className="transition-colors duration-200 hover:text-[#8fcca0]"
                >
                  {t('navLinks.brochure')}
                </a>
              </li>
            </ul>
          </div>

          {/* Coordonnées */}
          <div id="coordonnees">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.12em] text-white">
              {t('contactTitle')}
            </h2>

            <div className="space-y-5 text-sm leading-6 text-[#f2f2f2]/80">
              <p>{t('address')}</p>
              <p>
                <a
                  href={`tel:${t('phone').replace(/[^+\d]/g, '')}`}
                  className="transition-colors hover:text-[#8fcca0]"
                >
                  {t('phone')}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${t('email')}`}
                  className="break-all transition-colors hover:text-[#8fcca0]"
                >
                  {t('email')}
                </a>
              </p>
            </div>
          </div>

          {/* Documentation */}
          <div id="documentation">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.12em] text-white">
              {t('documentationTitle')}
            </h2>

            <p className="mb-5 text-sm leading-6 text-[#f2f2f2]/80">
              {t('brochureTitle')}
            </p>

            <a
              href="/brochure-gdg.pptx"
              className="inline-flex items-center gap-3 border-b border-[#70a982] pb-2 text-sm font-semibold text-white transition-colors duration-200 hover:text-[#8fcca0]"
            >
              {t('downloadPdf')}
              <ArrowDownToLine size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Barre inférieure */}
        <div className="flex flex-col gap-5 py-7 text-xs text-[#cbd9e8]/70 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{t('copyright')}</span>
            <span className="hidden h-3 w-px bg-white/20 sm:block" />
            <span>{t('legal')}</span>
          </div>

          <LocaleSwitcher className="!text-xs" />
        </div>
      </div>
    </footer>
  );
}
