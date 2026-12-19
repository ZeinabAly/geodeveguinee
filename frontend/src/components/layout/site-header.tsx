import { useTranslations } from 'next-intl';
import { LinkButton } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { LocaleSwitcher } from './locale-switcher';

export function SiteHeader() {
  const t = useTranslations('Header');
  const navItems = [
    { href: '#presentation', label: t('presentation') },
    { href: '#expertises', label: t('expertise') },
    { href: '#realisations', label: t('references') },
    { href: '#presentation', label: t('teams') },
  ];

  return (
    <header className="relative z-40 bg-[#0b2340]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-24">
        <div className="flex min-h-[72px] items-center justify-between gap-3 border-b border-white/22 lg:h-[82px]">
          <Link
            href="/"
            className="text-[13px] font-semibold leading-[19px] text-white transition-opacity hover:opacity-90 lg:text-[16px] lg:leading-[23px]"
          >
            {t('brand')}
          </Link>

          <nav aria-label={t('navLabel')} className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[14px] font-semibold leading-[20px] text-white/90 transition-colors hover:text-[#ddedfa]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-4 lg:gap-6">
            <div className="hidden sm:block">
              <LocaleSwitcher />
            </div>
            <LinkButton
              href="#contact"
              variant="light"
              className="!h-[44px] !px-3 lg:!h-[48px] lg:!px-6"
            >
              {t('contactCta')}
            </LinkButton>
          </div>
        </div>

        <nav
          aria-label={t('navLabel')}
          className="flex min-h-[44px] items-center justify-between gap-2 lg:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[11px] font-semibold text-white/90 transition-colors hover:text-[#ddedfa] sm:text-[13px]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
