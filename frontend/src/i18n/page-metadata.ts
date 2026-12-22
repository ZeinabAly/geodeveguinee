import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function pageMetadata(locale: string, namespace: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });

  return { title: `${t('title')} | GDG`, description: t('subtitle') };
}
