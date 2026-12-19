import { setRequestLocale } from 'next-intl/server';
import { ContactBannerSection } from '@/features/showcase/components/contact-banner-section';
import { ExpertiseSection } from '@/features/showcase/components/expertise-section';
import { HeroSection } from '@/features/showcase/components/hero-section';
import { MiningCycleSection } from '@/features/showcase/components/mining-cycle-section';
import { PartnersSection } from '@/features/showcase/components/partners-section';
import { PhilosophySection } from '@/features/showcase/components/philosophy-section';
import { PresentationSection } from '@/features/showcase/components/presentation-section';
import { ProjectsCarouselSection } from '@/features/showcase/components/projects-carousel-section';

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <PresentationSection />
      <ProjectsCarouselSection />
      <PhilosophySection />
      <PartnersSection />
      <MiningCycleSection />
      <ExpertiseSection />
      <ContactBannerSection />
    </>
  );
}
