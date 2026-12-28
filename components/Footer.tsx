'use client';
import {useTranslations,useLocale} from 'next-intl';
import Link from 'next/link';
import {Wordmark} from './Navigation';
import {categories} from './showroom/Scene';
export default function Footer(){
 const locale=useLocale(),ar=locale==='ar',t=useTranslations('footer'),n=useTranslations('nav');
 return <footer className="text-[#f9f4eb]"><div className="container-page py-12 lg:py-16">
 <div className="grid grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.25fr] gap-y-10 gap-x-8"><div className="col-span-2 lg:col-span-1"><Link href={`/${locale}`} className="inline-block"><Wordmark/></Link><p className="font-serif italic mt-5 text-lg leading-relaxed max-w-[270px]">{ar?'الأناقة على مقاسك':'L’élégance taillée pour vous'}</p></div>
 <div><h3 className="font-medium mb-5 text-white">{t('shop')}</h3><ul className="space-y-3 text-sm">{categories.map(c=><li key={c.key}><Link href={`/${locale}/catalogue?cat=${c.key}`}>{ar?c.ar:c.fr}</Link></li>)}</ul></div>
 <div><h3 className="font-medium mb-5 text-white">{t('company')}</h3><ul className="space-y-3 text-sm">{[{p:'/studio-design',l:n('studio')},{p:'/realisations',l:n('gallery')},{p:'/a-propos',l:n('about')},{p:'/contact',l:n('contact')}].map(x=><li key={x.p}><Link href={`/${locale}${x.p}`}>{x.l}</Link></li>)}</ul></div>
 <div className="col-span-2 lg:col-span-1"><h3 className="font-medium mb-5 text-white">Showroom</h3><p className="text-sm leading-relaxed">{ar?'شارع بهلولي — العلمة، سطيف':'Rue Bahlouli — El-Eulma, Sétif'}</p><Link className="btn-primary mt-4" href={`/${locale}/devis`}>{n('quote')} →</Link><div className="flex gap-5 text-sm mt-5"><a href="https://www.facebook.com/profile.php?id=100077938660833" target="_blank" rel="noopener noreferrer">Facebook ↗</a><a href="https://www.instagram.com/haithem_fourniture/" target="_blank" rel="noopener noreferrer">Instagram ↗</a></div></div></div>
 <div className="mt-12 border-t border-white/20 pt-5 flex gap-2 flex-wrap justify-between text-xs text-[#e6dfd0]"><span>© {new Date().getFullYear()} Haithem Fourniture. {t('rights')}.</span><span>El-Eulma, Sétif, Algérie</span></div></div></footer>
}
