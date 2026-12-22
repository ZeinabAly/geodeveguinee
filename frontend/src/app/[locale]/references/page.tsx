import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ReferencesView } from '@/features/references/components/references-view';
import { pageMetadata } from '@/i18n/page-metadata';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata((await params).locale, 'References');
}

export default async function ReferencesPage({ params }: PageProps) {
  setRequestLocale((await params).locale);

  return <ReferencesView />;
}
