'use client';

import { useLocale, useTranslations } from 'next-intl';
import { routing, usePathname, useRouter } from '@/i18n/routing';

interface LocaleSwitcherProps {
  className?: string;
  tone?: 'dark' | 'light';
}

export function LocaleSwitcher({ className = '', tone = 'dark' }: LocaleSwitcherProps) {
  const t = useTranslations('Header');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const onLight = tone === 'light';

  function handleChange(nextLocale: string) {
    // La requête et l'ancre sont conservées pour ne pas perdre le contexte.
    const suffix = window.location.search + window.location.hash;
    router.replace(pathname + suffix, { locale: nextLocale, scroll: false });
  }

  return (
    <div
      className={`inline-flex items-center gap-2 text-[13px] font-semibold leading-[19px] ${onLight ? 'text-navy-950' : 'text-white'} ${className}`}
    >
      <span className="sr-only">{t('switchLocaleLabel')}</span>
      {routing.locales.map((loc, index) => (
        <span key={loc} className="inline-flex items-center gap-2">
          {index > 0 && (
            <span aria-hidden="true" className="opacity-40">
              |
            </span>
          )}
          <button
            type="button"
            onClick={() => handleChange(loc)}
            aria-pressed={locale === loc}
            className={`cursor-pointer uppercase transition-colors ${
              locale === loc ? 'underline underline-offset-4' : 'opacity-70 hover:opacity-100'
            }`}
          >
            {loc}
          </button>
        </span>
      ))}
    </div>
  );
}
