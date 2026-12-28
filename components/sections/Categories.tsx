'use client';
import {useLocale} from 'next-intl';
import Link from 'next/link';
import {categories} from '@/components/showroom/Scene';

export default function Categories(){
 const ar=useLocale()==='ar',locale=ar?'ar':'fr';
 return <section className="hf-editorial container-page py-16 lg:py-24" id="univers">
  <div className="flex flex-wrap gap-5 items-end justify-between mb-8 lg:mb-12"><h2 className="h2">{ar?'عالم الأثاث':'Nos univers'}</h2><Link className="btn-secondary" href={`/${locale}/catalogue`}>{ar?'عرض الكتالوج':'Tout le catalogue'} →</Link></div>
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">{categories.map(c=><Link className="hf-collection-tile" key={c.key} href={`/${locale}/catalogue?cat=${c.key}`}><img src={`/images/showroom/${c.key}.webp`} alt={ar?c.ar:c.fr} loading="lazy"/><div><h3>{ar?c.ar:c.fr}</h3><span aria-hidden="true">↗</span></div></Link>)}</div>
 </section>
}
