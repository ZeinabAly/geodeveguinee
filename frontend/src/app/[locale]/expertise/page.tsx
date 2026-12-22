import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ExpertiseView } from '@/features/expertise/components/expertise-view';
import { pageMetadata } from '@/i18n/page-metadata';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata((await params).locale, 'Expertise');
}

export default async function ExpertisePage({ params }: PageProps) {
  setRequestLocale((await params).locale);

  return <ExpertiseView />;
}
