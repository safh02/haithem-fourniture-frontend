'use client';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import ArrowCircle from '@/components/ui/ArrowCircle';

export default function AboutPage() {
  const locale = useLocale();
  const t = useTranslations('about');

  return (
    <div className="min-h-screen bg-white pt-header">
      {/* Header */}
      <header className="container-page pt-12 lg:pt-20 pb-12 lg:pb-16 border-b border-grey-100">
        <p className="eyebrow text-grey-700 mb-4">
          {locale === 'ar' ? 'هيثم للمفروشات' : 'Haithem Fourniture'}
        </p>
        <h1 className="h1 max-w-text">{t('title')}</h1>
      </header>

      {/* Story */}
      <div className="container-page py-20 lg:py-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24 lg:mb-30">
          <div className="lg:col-span-5">
            <p className="eyebrow text-grey-700 mb-4">{t('story_title')}</p>
            <h2 className="h3 mb-8 text-balance">
              {locale === 'ar'
                ? 'علامة جزائرية متخصصة في الأثاث الفاخر'
                : 'Une marque algérienne spécialisée dans le mobilier de luxe'}
            </h2>
            <p className="text-grey-700 text-[16px] mb-4">{t('story')}</p>
            <p className="text-grey-700 text-[16px]">
              {locale === 'ar'
                ? 'نخدم عملاءنا من معرضنا في العلمة — سطيف، مع توصيل وتركيب لجميع ولايات الجزائر.'
                : 'Nous servons nos clients depuis notre showroom à El-Eulma — Sétif, avec livraison et installation dans toutes les wilayas d\'Algérie.'}
            </p>
          </div>
          <div className="lg:col-span-7 aspect-[4/3] overflow-hidden bg-grey-50 rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop"
              alt="Haithem Fourniture showroom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-10 lg:mb-14">
          <h2 className="h2">{t('values_title')}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: '◇', ar_title: 'الجودة', fr_title: 'Qualité', ar: 'نختار أجود المواد لكل قطعة أثاث', fr: 'Nous sélectionnons les meilleurs matériaux pour chaque pièce' },
            { icon: '◈', ar_title: 'الأصالة', fr_title: 'Authenticité', ar: 'تصاميم أصيلة تجمع بين التراث والعصرية', fr: 'Designs authentiques alliant tradition et modernité' },
            { icon: '◉', ar_title: 'الخدمة', fr_title: 'Service', ar: 'نرافقك من الاختيار إلى التركيب', fr: 'Nous vous accompagnons du choix à l\'installation' },
          ].map((v) => (
            <div key={v.ar_title} className="bg-grey-50 rounded-sm p-8 lg:p-10">
              <span className="text-2xl text-ink block mb-8" aria-hidden="true">{v.icon}</span>
              <h3 className="h5 mb-3">
                {locale === 'ar' ? v.ar_title : v.fr_title}
              </h3>
              <p className="text-grey-700 text-[15px]">
                {locale === 'ar' ? v.ar : v.fr}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 pt-12 border-t border-grey-100">
          <Link
            href={`/${locale}/contact`}
            className="btn-primary"
          >
            {locale === 'ar' ? 'تواصل معنا' : 'Nous contacter'}
            <ArrowCircle />
          </Link>
        </div>
      </div>
    </div>
  );
}
