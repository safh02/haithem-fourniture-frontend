'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';

export default function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isRTL = locale === 'ar';

  const otherLocale = locale === 'ar' ? 'fr' : 'ar';
  const switchLang = () => {
    const newPath = pathname.replace(`/${locale}`, '') || '/';
    router.push(`/${otherLocale}${newPath}`);
  };

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/catalogue?cat=canapes', label: t('sofas') },
    { href: '/catalogue?cat=tables', label: t('tables') },
    { href: '/catalogue?cat=lustres', label: t('chandeliers') },
    { href: '/catalogue?cat=decoration', label: t('decoration') },
    { href: '/realisations', label: t('gallery') },
    { href: '/a-propos', label: t('about') },
    { href: '/contact', label: t('contact') },
  ];

  // Header is transparent over the full-bleed hero on the home page,
  // and turns 85% white once the page is scrolled.
  const isHome = pathname === '/' || pathname === `/${locale}` || pathname === `/${locale}/`;
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const transparent = isHome && !scrolled && !menuOpen;

  return (
    <nav
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ease-bo ${
        transparent
          ? 'bg-transparent text-white'
          : menuOpen
            ? 'bg-white text-ink border-b border-grey-100'
            : 'bg-white/[.85] backdrop-blur-md text-ink border-b border-grey-100'
      }`}
    >
      <div className="container-page">
        {/* Top row: store/contact · centered wordmark · actions */}
        <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-center h-16">
          {/* Start */}
          <div className="flex items-center gap-4 justify-self-start">
            {/* Hamburger (mobile/tablet) */}
            <button
              className="lg:hidden p-1 -ms-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7h16M4 12h16M4 17h16" />
                }
              </svg>
            </button>
            {/* Showroom / contact */}
            <Link
              href={`/${locale}/contact`}
              className="hidden lg:inline-flex items-center gap-2 text-[14px]"
            >
              <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.3} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.3} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="link-underline">{t('contact')}</span>
            </Link>
          </div>

          {/* Center: wordmark */}
          <Link href={`/${locale}`} className="justify-self-center text-center">
            <div className="flex flex-col items-center leading-none">
              <span className="font-display text-[17px] sm:text-[22px] font-bold tracking-[-0.03em] whitespace-nowrap">
                {locale === 'ar' ? 'هيثم للمفروشات' : 'Haithem Fourniture'}
              </span>
              <span className={`eyebrow !text-[10px] sm:!text-[11px] mt-1 whitespace-nowrap ${transparent ? 'text-white/80' : 'text-grey-600'}`}>
                {locale === 'ar' ? 'الأناقة على مقاسك' : 'L\'élégance taillée pour vous'}
              </span>
            </div>
          </Link>

          {/* End: utilities */}
          <div className="flex items-center gap-2 sm:gap-4 justify-self-end">
            {/* Lang toggle */}
            <button
              onClick={switchLang}
              className={`text-[11px] sm:text-[12px] font-medium w-8 h-8 sm:w-9 sm:h-9 rounded-full border transition-colors ${
                transparent
                  ? 'border-white/60 hover:bg-white hover:text-ink'
                  : 'border-grey-300 hover:border-ink'
              }`}
            >
              {t('lang')}
            </button>

            {/* Quote CTA */}
            <Link
              href={`/${locale}/devis`}
              className={`hidden md:inline-flex !py-2.5 !px-4 !text-[13px] ${transparent ? 'btn-white' : 'btn-primary'}`}
            >
              {t('quote')}
            </Link>

            {/* Cart */}
            <Link href={`/${locale}/panier`} className="relative p-1" aria-label={t('cart')}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-[22px] w-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.3} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Second row: main navigation (desktop) */}
        <div className="hidden lg:flex items-center justify-center gap-8 h-12">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={`/${locale}${link.href === '/' ? '' : link.href}`}
              className="text-[14px] font-medium"
            >
              <span className="link-underline">{link.label}</span>
            </Link>
          ))}
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden pb-6 border-t border-grey-100 pt-2 max-h-[calc(100vh-64px)] overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={`/${locale}${link.href === '/' ? '' : link.href}`}
                className="flex items-center justify-between py-4 text-[18px] font-bold tracking-[-0.02em] border-b border-grey-100"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                <svg className="w-4 h-4 text-grey-400 flip-rtl" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
            <Link
              href={`/${locale}/devis`}
              className="btn-primary w-full mt-6"
              onClick={() => setMenuOpen(false)}
            >
              {t('quote')}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
