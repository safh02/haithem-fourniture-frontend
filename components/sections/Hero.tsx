'use client';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import ArrowCircle from '@/components/ui/ArrowCircle';

export default function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale();

  return (
    <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-ink">
      {/* Full-bleed photograph */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=2400&auto=format&fit=crop')" }}
      />
      {/* Dark overlay for legibility */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="relative z-10 container-page w-full pt-40 pb-24 lg:pb-32">
        <div className="max-w-3xl animate-fade-up">
          {/* Label */}
          <p className="eyebrow text-white/90 mb-5">
            {t('label')}
          </p>

          {/* Title */}
          <h1 className="h1 text-white mb-6 text-balance">
            {t('title')}
          </h1>

          {/* Subtitle */}
          <p className="text-white/85 text-[16px] lg:text-[18px] mb-10 max-w-xl">
            {t('subtitle')}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Link href={`/${locale}/catalogue`} className="btn-white">
              {t('cta_shop')}
              <ArrowCircle />
            </Link>
            <Link href={`/${locale}/catalogue?cat=tables`} className="btn-outline-white">
              {t('cta_design')}
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-white/60">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-white/60" />
        <span className="text-[10px] tracking-[0.2em] uppercase">scroll</span>
      </div>
    </section>
  );
}
