'use client';

import { useLocale, useTranslations } from 'next-intl';
import { routing, usePathname, useRouter } from '@/i18n/routing';

interface LocaleSwitcherProps {
  className?: string;
}

export function LocaleSwitcher({ className = '' }: LocaleSwitcherProps) {
  const t = useTranslations('Header');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function handleChange(nextLocale: string) {
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <div
      className={`inline-flex items-center gap-2 text-[13px] font-semibold leading-[19px] text-white ${className}`}
    >
      <span className="sr-only">{t('switchLocaleLabel')}</span>
      {routing.locales.map((loc, index) => (
        <span key={loc} className="inline-flex items-center gap-2">
          {index > 0 && (
            <span aria-hidden="true" className="text-white/40">
              |
            </span>
          )}
          <button
            type="button"
            onClick={() => handleChange(loc)}
            aria-pressed={locale === loc}
            className={`cursor-pointer uppercase transition-colors ${
              locale === loc ? 'text-white underline underline-offset-4' : 'text-[#cbd9e8] hover:text-white'
            }`}
          >
            {loc}
          </button>
        </span>
      ))}
    </div>
  );
}
