'use client';
import { Suspense, useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { categories, categorySlug, getProducts, pageSize, priceDA } from '@/lib/storefront.mjs';

interface Product {
  id: number;
  name_fr: string;
  name_ar: string;
  description_fr: string;
  description_ar: string;
  price: string | number | null;
  is_quote_only: boolean;
  images: { url: string }[];
  category_name: string;
  category_slug: string;
}

export default function CataloguePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" aria-busy="true" />}>
      <CatalogueFilter />
    </Suspense>
  );
}

function CatalogueFilter() {
  const category = categorySlug(useSearchParams().get('cat'));
  return <Catalogue key={category ?? 'all'} cat={category} />;
}

function Catalogue({ cat }: { cat: string | null }) {
  const locale = useLocale();
  const t = useTranslations('nav');
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const [more, setMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    setLoading(true);
    setFailed(false);
    getProducts(cat, page, request.signal)
      .then((items: Product[]) => {
        if (request.signal.aborted) return;
        setProducts(previous => {
          if (page === 1) return items;
          const ids = new Set(previous.map(item => item.id));
          return previous.concat(items.filter(item => !ids.has(item.id)));
        });
        setMore(items.length === pageSize);
      })
      .catch(() => {
        if (!request.signal.aborted) setFailed(true);
      })
      .finally(() => {
        if (!request.signal.aborted) setLoading(false);
      });
    return () => request.abort();
  }, [cat, page, attempt]);

  const getName = (p: Product) => locale === 'ar' ? p.name_ar || p.name_fr : p.name_fr || p.name_ar;
  const getDesc = (p: Product) => locale === 'ar' ? p.description_ar || p.description_fr : p.description_fr || p.description_ar;

  const filters = [
    { key: null, label: locale === 'ar' ? 'الكل' : 'Tout voir' },
    ...categories.map(c => ({ key: c.slug, label: t(c.label) })),
  ];

  return (
    <div className="min-h-screen bg-[#EDE8D0] pt-16">
      {/* Header */}
      <div className="bg-[#1A1A1A] py-16 px-4 sm:px-8 text-center">
        <p className="text-[#C9A84C] text-[11px] tracking-[0.3em] uppercase font-medium mb-3">
          {locale === 'ar' ? 'اكتشف مجموعتنا' : 'Découvrez notre gamme'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          {locale === 'ar' ? 'الكتالوج' : 'Catalogue'}
        </h1>
      </div>

      {/* Filter tabs */}
      <div className="bg-white border-b border-[#EDE8D0] sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-1 overflow-x-auto py-3">
          {filters.map((c) => (
            <Link
              key={c.key ?? 'all'}
              aria-current={cat === c.key ? 'page' : undefined}
              href={c.key ? `/${locale}/catalogue?cat=${c.key}` : `/${locale}/catalogue`}
              className={`whitespace-nowrap px-5 py-2 text-[13px] font-medium transition-all border ${
                cat === c.key
                  ? 'bg-[#008E47] text-white border-[#008E47]'
                  : 'bg-transparent text-dark/60 border-transparent hover:text-[#008E47]'
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 xl:px-24 py-12">
        {loading && !products.length ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white animate-pulse aspect-[3/4]" />
            ))}
          </div>
        ) : !products.length && !failed ? (
          <div className="text-center py-24">
            <p className="text-dark/40 text-lg font-display">
              {locale === 'ar' ? 'لا توجد منتجات حالياً' : 'Aucun produit disponible pour le moment'}
            </p>
            <p className="text-dark/30 text-[13px] mt-2">
              {locale === 'ar' ? 'تواصل معنا للاستفسار' : 'Contactez-nous pour plus d\'informations'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((p) => {
              const category = categories.find(c => c.slug === p.category_slug);
              const price = p.is_quote_only ? null : priceDA(p.price);
              return (
                <Link key={p.id} href={`/${locale}/produit/${p.id}`} className="group bg-white overflow-hidden">
                  {/* Image */}
                  <div className="relative aspect-[4/3] bg-[#F5F5F5] overflow-hidden">
                    {p.images?.[0] ? (
                      <img
                        src={p.images[0].url}
                        alt={getName(p)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#C9A84C]/30">
                        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      </div>
                    )}
                    {/* Category badge */}
                    {(category || p.category_name) && (
                      <span className="absolute top-3 start-3 bg-[#1A1A1A]/70 text-white text-[10px] px-2 py-0.5 tracking-wide">
                        {category ? t(category.label) : p.category_name}
                      </span>
                    )}
                  </div>
                  {/* Info */}
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-dark text-[15px] leading-tight mb-1 line-clamp-1">
                      {getName(p)}
                    </h3>
                    <p className="text-dark/50 text-[12px] line-clamp-2 mb-3">{getDesc(p)}</p>
                    <div className="flex items-center justify-between">
                      {!price ? (
                        <span className="text-[#008E47] text-[13px] font-medium">
                          {locale === 'ar' ? 'السعر عند الطلب' : 'Prix sur devis'}
                        </span>
                      ) : (
                        <span className="text-dark font-bold text-[15px]">
                          <bdi>{price}</bdi>
                        </span>
                      )}
                      <span className="text-[#C9A84C] text-[20px] group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {failed ? (
          <div className="text-center py-10" role="alert">
            <p className="mb-4 text-dark">
              {locale === 'ar' ? 'تعذّر تحميل المنتجات.' : 'Impossible de charger les produits.'}
            </p>
            <button className="bg-green-dark text-white px-6 py-3" onClick={() => setAttempt(n => n + 1)}>
              {locale === 'ar' ? 'إعادة المحاولة' : 'Réessayer'}
            </button>
          </div>
        ) : more && (
          <div className="text-center mt-10">
            <button
              disabled={loading}
              aria-busy={loading}
              onClick={() => setPage(n => n + 1)}
              className="border border-green-dark text-green-dark px-6 py-3 disabled:opacity-60"
            >
              {loading ? (locale === 'ar' ? 'جارٍ التحميل…' : 'Chargement…')
                : (locale === 'ar' ? 'عرض المزيد' : 'Voir plus de produits')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
