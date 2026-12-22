import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { TeamView } from '@/features/team/components/team-view';
import { pageMetadata } from '@/i18n/page-metadata';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata((await params).locale, 'Team');
}

export default async function TeamPage({ params }: PageProps) {
  setRequestLocale((await params).locale);

  return <TeamView />;
}
