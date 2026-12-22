import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ContactView } from '@/features/contact/components/contact-view';
import { pageMetadata } from '@/i18n/page-metadata';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata((await params).locale, 'Contact');
}

export default async function ContactPage({ params }: PageProps) {
  setRequestLocale((await params).locale);

  return <ContactView />;
}
