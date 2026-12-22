import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PresentationView } from '@/features/presentation/components/presentation-view';
import { pageMetadata } from '@/i18n/page-metadata';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata((await params).locale, 'Presentation');
}

export default async function PresentationPage({ params }: PageProps) {
  setRequestLocale((await params).locale);

  return <PresentationView />;
}
