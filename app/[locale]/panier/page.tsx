'use client';
import {useEffect,useState} from 'react';
import {useLocale} from 'next-intl';
import Link from 'next/link';
import {readSelection,writeSelection,type Selection} from '@/lib/selection';
export default function Page(){
 const locale=useLocale(),ar=locale==='ar',[items,setItems]=useState<Selection[]>([]),[ready,setReady]=useState(false);useEffect(()=>{setItems(readSelection());setReady(true)},[]);
 const label=(p:Selection)=>ar?p.name_ar||p.name_fr:p.name_fr||p.name_ar;
 return <section className="hf-editorial min-h-screen pt-header"><div className="container-page max-w-5xl py-12 lg:py-20"><h1>{ar?'اختياراتي':'Ma sélection'}</h1><p className="mt-5 text-grey-700">{ar?'اجمع الموديلات التي ترغب في طلب عرض سعر لها.':'Retrouvez vos modèles favoris pour préparer une demande de devis.'}</p>{ready&&(!items.length?<div className="hf-form-surface mt-10 text-center"><p>{ar?'لم تختر أي موديل بعد.':'Votre sélection est encore vide.'}</p><Link className="btn-primary mt-6" href={`/${locale}/catalogue`}>{ar?'عرض الكتالوج':'Explorer le catalogue'} →</Link></div>:<div className="mt-10 space-y-4">{items.map(p=><div className="hf-list-card flex items-center gap-4 p-4" key={p.id}><Link className="w-24 aspect-square bg-grey-100 shrink-0 rounded overflow-hidden" href={`/${locale}/produit/${p.id}`}>{p.image&&<img className="object-cover w-full h-full" src={p.image} alt=""/>}</Link><Link className="flex-1 font-serif text-xl" href={`/${locale}/produit/${p.id}`}>{label(p)}</Link><button className="text-sm underline" onClick={()=>{const next=items.filter(x=>x.id!==p.id);writeSelection(next);setItems(next)}}>{ar?'حذف':'Retirer'}</button></div>)}<Link className="btn-primary mt-7" href={`/${locale}/devis?selection=${encodeURIComponent(items.map(p=>label(p)+' (#'+p.id+')').join(', '))}`}>{ar?'اطلب عرض سعر':'Demander un devis'} →</Link></div>)}</div></section>
}
