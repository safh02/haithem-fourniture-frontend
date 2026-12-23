'use client';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import ArrowCircle from '@/components/ui/ArrowCircle';

const CATS = [
  {
    key: 'sofas',
    href: '/catalogue?cat=canapes',
    img: '/images/categories/canapes.webp',
  },
  {
    key: 'tables',
    href: '/catalogue?cat=tables',
    img: '/images/categories/tables.webp',
  },
  {
    key: 'chandeliers',
    href: '/catalogue?cat=lustres',
    img: '/images/categories/luminaires.webp',
  },
  {
    key: 'decoration',
    href: '/catalogue?cat=decoration',
    img: '/images/categories/decoration.webp',
  },
];

export default function Categories() {
  const t = useTranslations('categories');
  const locale = useLocale();

  return (
    <section className="section bg-white">
      <div className="container-page">
        {/* Header */}
        <div className="mb-10 lg:mb-14 max-w-text">
          <p className="eyebrow text-grey-700 mb-3">{t('subtitle')}</p>
          <h2 className="h2">{t('title')}</h2>
        </div>

        {/* Carousel on mobile, 4-up grid on desktop */}
        <div className="scroller scroll-px-[var(--layout-inline-space)] lg:scroll-px-0 -mx-[var(--layout-inline-space)] px-[var(--layout-inline-space)] flex gap-4 overflow-x-auto lg:mx-0 lg:px-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible">
          {CATS.map((cat) => (
            <Link
              key={cat.key}
              href={`/${locale}${cat.href}`}
              className="group flex-shrink-0 w-[72%] sm:w-[45%] lg:w-auto"
            >
              {/* Image tile */}
              <div className="relative overflow-hidden aspect-square bg-grey-50 rounded-sm">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-smooth group-hover:scale-[1.04]"
                  style={{ backgroundImage: `url('${cat.img}')` }}
                />
              </div>
              {/* Label */}
              <div className="pt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="h6"><span className="link-underline">{t(cat.key as any)}</span></h3>
                  <p className="text-grey-500 text-[14px] mt-1.5">{t(`${cat.key}_desc` as any)}</p>
                </div>
                <ArrowCircle className="mt-0.5 text-grey-400 group-hover:text-ink transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
