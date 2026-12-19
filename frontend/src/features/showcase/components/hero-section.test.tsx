import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it } from 'vitest';
import enMessages from '../../../../messages/en.json';
import frMessages from '../../../../messages/fr.json';
import { HeroSection } from './hero-section';

describe('HeroSection', () => {
  it('renders French content by default', () => {
    render(
      <NextIntlClientProvider locale="fr" messages={frMessages}>
        <HeroSection />
      </NextIntlClientProvider>,
    );

    expect(
      screen.getByRole('heading', {
        name: /des données du sous-sol aux décisions durables/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /découvrir nos expertises/i })).toHaveAttribute(
      'href',
      '#expertises',
    );
  });

  it('renders English content when locale is en', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <HeroSection />
      </NextIntlClientProvider>,
    );

    expect(
      screen.getByRole('heading', {
        name: /from subsurface data to sustainable decisions/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /explore our expertise/i })).toHaveAttribute(
      'href',
      '#expertises',
    );
  });
});
