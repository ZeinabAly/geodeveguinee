import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroSection } from './hero-section';

describe('HeroSection', () => {
  it('renders the main heading and primary action button', () => {
    render(<HeroSection />);

    expect(
      screen.getByRole('heading', {
        name: /pilotez vos dossiers miniers en toute transparence/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /découvrir la plateforme/i })).toBeInTheDocument();
  });
});
