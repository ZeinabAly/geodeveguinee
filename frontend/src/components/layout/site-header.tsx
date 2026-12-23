'use client';

import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { LinkButton } from '@/components/ui/button';
import { Link, usePathname } from '@/i18n/routing';
import { LocaleSwitcher } from './locale-switcher';
import { navigation } from './navigation';

// À remplacer par les vraies coordonnées de GDG.
const contact = {
  phone: '+224 000 00 00 00',
  email: 'contact@example.com',
  address: 'Conakry, Guinée',
};
const phoneHref = `tel:${contact.phone.replace(/\s/g, '')}`;

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400';

export function SiteHeader() {
  const t = useTranslations('Header');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  
  // Fond blanc plus opaque après le scroll ou quand le menu mobile est ouvert.
  const solid = scrolled || open;
  // Texte blanc uniquement en haut de l'accueil, sur le hero sombre.

  useEffect(() => {
    const onScroll = () =>
    setScrolled((previous) => (previous ? window.scrollY > 8 : window.scrollY > 80));
    // onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Toujours blanc : 15 % d'opacité en haut, 90 % au scroll.
  // Blanc plein en haut, 90 % d'opacité au scroll ou menu ouvert.
  const background = solid
    ? 'bg-white/90 shadow-lg shadow-navy-950/10'
    : 'bg-white';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b border-navy-950/10 text-navy-950 backdrop-blur-md transition-[background-color,box-shadow] duration-300 motion-reduce:transition-none ${background}`}
      >
        {/* TopHeader : se replie au scroll */}
        <div
          inert={scrolled}
          className={`overflow-hidden transition-[height,opacity] duration-300 motion-reduce:transition-none ${scrolled ? 'h-0 opacity-0' : 'h-9 opacity-100'}`}
        >
          <address className="h-9 bg-blue-950 text-white text-xs font-medium not-italic">
            <div className="mx-auto flex h-full max-w-360 items-center justify-between gap-4 px-5 sm:justify-start sm:gap-6 sm:px-8 lg:px-24">
              <a href={phoneHref} className={`flex items-center gap-2 whitespace-nowrap hover:underline ${focusRing}`}>
                <Phone aria-hidden="true" className="size-3.5" />
                {contact.phone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className={`flex min-w-0 items-center gap-2 hover:underline ${focusRing}`}
              >
                <Mail aria-hidden="true" className="size-3.5 shrink-0" />
                <span className="truncate">{contact.email}</span>
              </a>
              <span className="ml-auto hidden items-center gap-2 md:flex">
                <MapPin aria-hidden="true" className="size-3.5" />
                {contact.address}
              </span>
            </div>
          </address>
        </div>

        <div className="mx-auto flex h-20 max-w-360 items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 xl:px-24">
          <Link href="/" aria-label={t('brand')} onClick={() => setOpen(false)} className={`shrink-0 rounded-lg ${focusRing}`}>
            <span className="block  p-1">
              <Image src="/images/logo-gdg.png" alt="" width={123} height={48} priority />
            </span>
          </Link>

          <nav aria-label={t('navLabel')} className="hidden items-center gap-5 lg:flex xl:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={`relative py-2 text-sm font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-emerald-400 after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 ${focusRing}`}
              >
                {t(item.key)}
              </Link>
            ))}
            <a
              href="/brochure-gdg.pptx"
              download="Brochure-GDG.pdf"
              className={`py-2 text-sm font-semibold hover:underline ${focusRing}`}
            >
              {t('brochure')}
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-3 xl:gap-6">
            <LocaleSwitcher tone="light" />
            <div className="hidden sm:block">
              <LinkButton href="/contact" variant="primary">
                {t('contactCta')}
              </LinkButton>
            </div>
            <button
              type="button"
              className={`flex size-11 cursor-pointer items-center justify-center rounded-lg border border-current/20 lg:hidden ${focusRing}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t('menuClose') : t('menuOpen')}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label={t('navLabel')}
            className="rise max-h-[calc(100dvh-7.25rem)] overflow-y-auto px-5 pb-4 sm:px-8 lg:hidden"
          >
            {[...navigation, { href: '/contact', key: 'contactCta' } as const].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={`block border-t border-navy-950/10 py-3 text-sm font-semibold aria-[current=page]:text-emerald-700 ${focusRing}`}
              >
                {t(item.key)}
              </Link>
            ))}
            <a
              href="/brochure-gdg.pptx"
              onClick={() => setOpen(false)}
              className={`block border-t border-navy-950/10 py-3 text-sm font-semibold ${focusRing}`}
            >
              {t('brochure')}
            </a>
            <p className="flex items-center gap-2 border-t border-navy-950/10 pt-3 text-xs md:hidden">
              <MapPin aria-hidden="true" className="size-3.5" />
              {contact.address}
            </p>
          </nav>
        )}
      </header>

      {/* Réserve la hauteur du header sur les pages intérieures. */}
      <div aria-hidden="true" className="h-29" />
    </>
  );
}