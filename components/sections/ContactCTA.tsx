'use client';
import {useLocale,useTranslations} from 'next-intl';
import Link from 'next/link';
export default function ContactCTA(){
 const locale=useLocale(),ar=locale==='ar',t=useTranslations('contact_cta');
 const number=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||'';
 return <section className="grid lg:grid-cols-[1.05fr_1fr] bg-[#e7ddce] text-[#19372b]">
  <div className="min-h-[300px] lg:min-h-[470px] relative overflow-hidden"><img src="/images/showroom/tables.webp" alt={ar?'طاولة حسب الطلب':'Ambiance de salle à manger'} className="absolute inset-0 w-full h-full object-cover" loading="lazy"/></div>
  <div className="flex flex-col items-start justify-center gap-5 p-8 lg:px-16 lg:py-20"><h2 className="h2 max-w-xl">{t('title')}</h2><p className="text-grey-700 max-w-md">{t('subtitle')}</p><div className="flex flex-wrap gap-3 mt-2"><Link href={`/${locale}/devis`} className="btn-primary">{t('cta_quote')} →</Link>{/^\+?\d{8,15}$/.test(number)&&<a className="btn-secondary" href={`https://wa.me/${number.replace(/^\+/,'')}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>}</div></div>
 </section>
}
