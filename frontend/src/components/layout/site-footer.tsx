import { useTranslations } from 'next-intl';
import { LocaleSwitcher } from './locale-switcher';

export function SiteFooter() {
  const t = useTranslations('Footer');

  return (
    <footer className="bg-[#0b2340] text-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-14 pb-8 sm:px-8 lg:px-24">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="space-y-3">
            <h2 className="text-[15px] font-semibold leading-[20px] text-white">
              {t('companyName')}
            </h2>
            <p className="text-[13px] leading-[20px] text-[#cbd9e8]">{t('companyDescription')}</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-[15px] font-semibold leading-[20px] text-white">
              {t('navigationTitle')}
            </h2>
            <ul className="space-y-2.5 text-[13px] leading-[20px] text-[#cbd9e8]">
              <li>
                <a href="#presentation" className="transition-colors hover:text-white">
                  {t('navLinks.presentation')}
                </a>
              </li>
              <li>
                <a href="#expertises" className="transition-colors hover:text-white">
                  {t('navLinks.expertise')}
                </a>
              </li>
              <li>
                <a href="#realisations" className="transition-colors hover:text-white">
                  {t('navLinks.references')}
                </a>
              </li>
              <li>
                <a href="#presentation" className="transition-colors hover:text-white">
                  {t('navLinks.teams')}
                </a>
              </li>
              <li>
                <a href="#documentation" className="transition-colors hover:text-white">
                  {t('navLinks.brochure')}
                </a>
              </li>
            </ul>
          </div>

          <div id="coordonnees" className="space-y-3">
            <h2 className="text-[15px] font-semibold leading-[20px] text-white">
              {t('contactTitle')}
            </h2>
            <div className="space-y-3 text-[13px] leading-[20px] text-[#cbd9e8]">
              <p>{t('address')}</p>
              <p>{t('phone')}</p>
              <p>{t('email')}</p>
            </div>
          </div>

          <div id="documentation" className="space-y-3">
            <h2 className="text-[15px] font-semibold leading-[20px] text-white">
              {t('documentationTitle')}
            </h2>
            <p className="text-[13px] leading-[20px] text-[#cbd9e8]">{t('brochureTitle')}</p>
            <a
              href="#documentation"
              className="inline-block text-[13px] font-semibold leading-[20px] text-white transition-colors hover:text-[#ddedfa]"
            >
              {t('downloadPdf')}
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/22 pt-6 text-[11px] leading-[16px] text-[#cbd9e8] sm:flex-row sm:items-center">
          <span>{t('legal')}</span>
          <span>{t('copyright')}</span>
          <LocaleSwitcher className="!text-[11px]" />
        </div>
      </div>
    </footer>
  );
}
