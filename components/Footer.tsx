'use client';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import ArrowCircle from '@/components/ui/ArrowCircle';

export default function Footer() {
  const t = useTranslations('footer');
  const n = useTranslations('nav');
  const locale = useLocale();

  const social = 'w-10 h-10 rounded-full border border-grey-300 flex items-center justify-center text-ink hover:border-ink hover:bg-ink hover:text-white transition-colors duration-150';
  const colTitle = 'text-[14px] font-bold tracking-[-0.01em] text-ink mb-5';
  const linkCls = 'link-underline text-[14px] text-grey-700 hover:text-ink transition-colors';

  return (
    <footer className="bg-grey-50 text-ink">
      <div className="container-page pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
          {/* Brand / newsletter-style block */}
          <div className="sm:col-span-2 lg:col-span-5 lg:pe-16">
            <div className="mb-6">
              <p className="font-display text-[22px] font-bold">
                {locale === 'ar' ? 'هيثم للمفروشات' : 'Haithem Fourniture'}
              </p>
              <p className="eyebrow text-grey-600 mt-1 !text-[15px]">
                {locale === 'ar' ? 'الأناقة على مقاسك' : "L'élégance taillée pour vous"}
              </p>
            </div>
            <p className="h5 mb-8 max-w-md">{t('tagline')}</p>
            <Link href={`/${locale}/devis`} className="btn-primary mb-10">
              {n('quote')}
              <ArrowCircle />
            </Link>
            {/* Social */}
            <p className="label mb-3">{t('social')}</p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=100077938660833" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                className={social}>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="https://www.instagram.com/haithem_fourniture/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className={social}>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" aria-label="TikTok" className={social}>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9a8.19 8.19 0 004.77 1.52V7.1a4.85 4.85 0 01-1-.41z"/></svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2">
            <h4 className={colTitle}>{t('shop')}</h4>
            <ul className="space-y-3">
              {['sofas','tables','chandeliers','decoration'].map(k => (
                <li key={k}><Link href={`/${locale}/catalogue?cat=${k}`} className={linkCls}>{n(k as any)}</Link></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className={colTitle}>{t('company')}</h4>
            <ul className="space-y-3">
              <li><Link href={`/${locale}/a-propos`} className={linkCls}>{n('about')}</Link></li>
              <li><Link href={`/${locale}/realisations`} className={linkCls}>{n('gallery')}</Link></li>
              <li><Link href={`/${locale}/contact`} className={linkCls}>{n('contact')}</Link></li>
            </ul>
          </div>

          {/* Support + Contact */}
          <div className="lg:col-span-3">
            <h4 className={colTitle}>{t('support')}</h4>
            <ul className="space-y-3 mb-8">
              <li><Link href={`/${locale}/livraison`} className={linkCls}>{t('delivery')}</Link></li>
              <li><Link href={`/${locale}/faq`} className={linkCls}>{t('faq')}</Link></li>
            </ul>
            <div className="text-[14px] space-y-1 text-grey-700">
              <p className="label mb-2">Showroom</p>
              <p>{locale === 'ar' ? 'شارع بهلولي — العلمة، سطيف' : 'Rue Bahlouli — El-Eulma, Sétif'}</p>
              <p className="text-ink font-medium" dir="ltr">TODO: +213 XXX XXX XXX</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-grey-200 mt-16 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-grey-600">
          <p>© {new Date().getFullYear()} Haithem Fourniture. {t('rights')}.</p>
          <p>هيثم للمفروشات — El-Eulma, Sétif, Algérie</p>
        </div>
      </div>
    </footer>
  );
}
