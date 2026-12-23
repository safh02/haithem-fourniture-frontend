'use client';
import { useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const API = process.env.NEXT_PUBLIC_API_URL || 'https://haithem-fourniture-backend-production.up.railway.app';

interface Product {
  id: number;
  name_fr: string;
  name_ar: string;
  description_fr: string;
  description_ar: string;
  price: number | null;
  is_quote_only: boolean;
  images: { url: string }[];
  category_name: string;
  status: string;
}

export default function CataloguePage() {
  const locale = useLocale();
  const searchParams = useSearchParams();
  const cat = searchParams.get('cat');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = cat
      ? `${API}/api/products?status=published&category=${cat}`
      : `${API}/api/products?status=published`;
    fetch(url)
      .then(r => r.json())
      .then(d => { setProducts(d.products || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [cat]);

  const getName = (p: Product) => locale === 'ar' ? p.name_ar || p.name_fr : p.name_fr || p.name_ar;
  const getDesc = (p: Product) => locale === 'ar' ? p.description_ar || p.description_fr : p.description_fr || p.description_ar;

  const CATEGORIES = [
    { key: null, label_ar: 'الكل', label_fr: 'Tout voir' },
    { key: 'canapes', label_ar: 'أرائك', label_fr: 'Canapés' },
    { key: 'tables', label_ar: 'طاولات', label_fr: 'Tables' },
    { key: 'lustres', label_ar: 'ثريات', label_fr: 'Lustres' },
    { key: 'decoration', label_ar: 'ديكور', label_fr: 'Décoration' },
  ];

  return (
    <div className="min-h-screen bg-white pt-header">
      {/* Header */}
      <header className="container-page pt-12 lg:pt-20 pb-10 lg:pb-12">
        <p className="eyebrow text-grey-700 mb-4">
          {locale === 'ar' ? 'اكتشف مجموعتنا' : 'Découvrez notre gamme'}
        </p>
        <h1 className="h1 max-w-text">
          {locale === 'ar' ? 'الكتالوج' : 'Catalogue'}
        </h1>
      </header>

      {/* Filter tabs */}
      <div className="bg-white/[.85] backdrop-blur-md border-y border-grey-100 sticky top-[var(--header-h)] z-40">
        <div className="container-page scroller flex gap-2 overflow-x-auto py-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c.key ?? 'all'}
              href={c.key ? `/${locale}/catalogue?cat=${c.key}` : `/${locale}/catalogue`}
              className={`whitespace-nowrap rounded-full px-5 py-2 text-[14px] font-medium transition-colors duration-150 border ${
                cat === c.key
                  ? 'bg-ink text-white border-ink'
                  : 'bg-transparent text-ink border-grey-200 hover:border-ink'
              }`}
            >
              {locale === 'ar' ? c.label_ar : c.label_fr}
            </Link>
          ))}
        </div>
      </div>

      {/* Products grid */}
      <div className="container-page py-10 lg:py-14">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-14">
            {[...Array(8)].map((_, i) => (
              <div key={i}><div className="bg-grey-50 animate-pulse aspect-[4/5] rounded-sm" /><div className="h-3 w-2/3 bg-grey-50 mt-4 rounded-sm" /><div className="h-3 w-1/3 bg-grey-50 mt-2 rounded-sm" /></div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24 lg:py-32 max-w-text mx-auto">
            <p className="h4">
              {locale === 'ar' ? 'لا توجد منتجات حالياً' : 'Aucun produit disponible pour le moment'}
            </p>
            <p className="text-grey-500 text-[15px] mt-4">
              {locale === 'ar' ? 'تواصل معنا للاستفسار' : 'Contactez-nous pour plus d\'informations'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-14">
            {products.map((p) => (
              <Link key={p.id} href={`/${locale}/produit/${p.id}`} className="group block">
                {/* Image */}
                <div className="relative aspect-[4/5] bg-grey-50 overflow-hidden rounded-sm">
                  {p.images?.[0] ? (
                    <img
                      src={p.images[0].url}
                      alt={getName(p)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-grey-300">
                      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                  )}
                  {/* Category badge */}
                  {p.category_name && (
                    <span className="absolute top-3 start-3 bg-white border border-grey-200 text-ink text-[11px] px-2 py-1 rounded-sm tracking-[0.02em]">
                      {p.category_name}
                    </span>
                  )}
                </div>
                {/* Info */}
                <div className="pt-4">
                  <h3 className="text-ink text-[15px] font-normal leading-tight mb-1.5 line-clamp-1">
                    {getName(p)}
                  </h3>
                  <p className="text-grey-500 text-[13px] line-clamp-2 mb-3">{getDesc(p)}</p>
                  <div className="flex items-center justify-between">
                    {p.is_quote_only || !p.price ? (
                      <span className="text-grey-600 text-[14px]">
                        {locale === 'ar' ? 'السعر عند الطلب' : 'Prix sur devis'}
                      </span>
                    ) : (
                      <span className="text-ink font-bold text-[15px]">
                        {p.price.toLocaleString()} DA
                      </span>
                    )}
                    <span className="text-grey-400 group-hover:text-ink text-[18px] transition-colors flip-rtl inline-block" aria-hidden="true">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
