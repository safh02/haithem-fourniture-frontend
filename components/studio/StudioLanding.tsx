'use client';
import {useEffect,useState} from 'react';
import {useLocale} from 'next-intl';
import Link from 'next/link';

type Product={id:number;name_fr:string;name_ar:string;images?:{url:string}[]};
type StudioOption={id:string;category:string;types:string[];fr:string;ar:string;frDesc:string;arDesc:string;image:string;coffee?:boolean};
const options:StudioOption[]=[
 {id:'tables',category:'tables',types:['dining'],fr:'La table sur mesure',ar:'طاولة سفرة حسب الطلب',frDesc:'Plateau, dimensions, pieds et chaises à votre goût.',arDesc:'اختر السطح والأبعاد والأرجل والكراسي حسب ذوقك.',image:'/images/showroom/tables.webp'},
 {id:'canapes',category:'canapes',types:['sofa'],fr:'Le salon sur mesure',ar:'صالون حسب الطلب',frDesc:'Choisissez votre modèle, les dimensions, le tissu et les pieds.',arDesc:'اختر الموديل والأبعاد والقماش والأرجل.',image:'/images/showroom/canapes.webp'},
 {id:'tables-basses',category:'tables',types:['coffee_table','nesting_tables'],fr:'Les tables basses sur mesure',ar:'طاولات قهوة حسب الطلب',frDesc:'Personnalisez les plateaux, les dimensions, les pieds et les finitions de vos tables basses ou gigognes.',arDesc:'خصص الأسطح والأبعاد والأرجل والتشطيبات لطاولات القهوة أو الطاولات المتداخلة.',image:'/images/showroom/home.webp',coffee:true}
];
export default function StudioLanding({category}:{category:string}){
 const locale=useLocale(),ar=locale==='ar',cat=options.find(o=>o.id===category);
 const [items,setItems]=useState<Product[]>([]),[state,setState]=useState<'loading'|'ready'|'error'>('loading');
 useEffect(()=>{
  if(!cat)return;
  const c=new AbortController();
  setState('loading');
  (async()=>{try{
   const valid:Product[]=[];let failure=false;
   // Coffee and nesting tables are Studio types, not a new database category.
   const query=new URLSearchParams({limit:'48',category:cat.category});
   // Follow pages so the filter doesn't silently discard models beyond the first 48.
   for(let page=1;page<=20;page++){
    query.set('page',String(page));
    const r=await fetch('/api/storefront/public/products?'+query.toString(),{signal:c.signal});
    if(!r.ok)throw Error();
    const d=await r.json();
    if(!Array.isArray(d.products))throw Error();
    for(let i=0;i<d.products.length;i+=6){
     const results=await Promise.all(d.products.slice(i,i+6).map(async(p:Product)=>{
      try{
       const res=await fetch('/api/storefront/studio/public/products/'+p.id+'/availability',{signal:c.signal});
       if(!res.ok){failure=true;return null}
       const availability=await res.json();
       return availability.customizable===true&&cat.types.includes(availability.configurator_type)?p:null
      }catch{failure=true;return null}
     }));
     for(const p of results)if(p&&!valid.some(v=>v.id===p.id))valid.push(p);
     if(c.signal.aborted)return;
    }
    if(d.products.length<48)break;
    if(page===20)failure=true;
   }
   if(!c.signal.aborted){setItems(valid);setState(failure&&!valid.length?'error':'ready')}
  }catch{if(!c.signal.aborted)setState('error')}})();
  return()=>c.abort();
 },[cat]);
 const quoteHref=`/${locale}/devis${cat?'?selection='+encodeURIComponent(ar?cat.ar:cat.fr):''}`;
 return <section className="hf-editorial min-h-screen pt-header"><div className="container-page py-10 lg:py-16"><div className="grid lg:grid-cols-12 gap-8 items-center mb-12"><div className="lg:col-span-5"><p className="eyebrow mb-4">Studio Design</p><h1>{cat?(ar?cat.ar:cat.fr):(ar?'الأناقة على مقاسك':'Créez une pièce à votre image.')}</h1><p className="text-lg text-grey-700 mt-5">{cat?(ar?cat.arDesc:cat.frDesc):(ar?'اختر الموديل ثم خصص كل تفصيل.':'Choisissez votre modèle, puis personnalisez chaque détail. Nous fabriquons votre mobilier à la commande.')}</p></div><figure className="lg:col-span-7 rounded-xl overflow-hidden aspect-[2/1]"><img src={cat?.image||'/images/showroom/home.webp'} className={'object-cover w-full h-full '+(cat?.coffee?'scale-[2] object-[50%_86%] origin-[100%_90%]':'')} alt={ar?'تصميم داخلي توضيحي':'Inspiration pour votre intérieur'}/></figure></div>
 <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">{options.map(o=><Link key={o.id} className="hf-product-card group" aria-current={category===o.id?'page':undefined} href={`/${locale}/studio-design?cat=${o.id}#modeles`}><div className="aspect-[1.8] overflow-hidden"><img src={o.image} alt="" className={'w-full h-full object-cover transition-transform duration-500 '+(o.coffee?'scale-[2] object-[50%_86%] origin-[100%_90%] group-hover:scale-[2.05]':'group-hover:scale-[1.03]')}/></div><div><h2 className="font-serif text-2xl lg:text-3xl">{ar?o.ar:o.fr}</h2><p className="text-grey-700 mt-3 mb-5">{ar?o.arDesc:o.frDesc}</p><span className="hf-action">{ar?'اختر الموديل':'Choisir mon modèle'} →</span></div></Link>)}</div>
 {cat&&<section id="modeles" className="mt-12" style={{scrollMarginTop:'calc(var(--header-h) + 20px)'}}><h2 className="font-serif text-3xl mb-8">{cat.coffee?(ar?'طاولات القهوة القابلة للتخصيص':'Tables basses personnalisables'):(ar?'الموديلات المتاحة للتخصيص':'Modèles personnalisables')}</h2>{state==='loading'?<p role="status" className="py-8">{ar?'جاري التحميل…':'Chargement des modèles…'}</p>:state==='error'?<div className="hf-form-surface"><p>{ar?'الموديلات غير متاحة مؤقتا':'Le Studio est temporairement indisponible.'}</p><Link className="btn-secondary mt-5" href={quoteHref}>{ar?'اطلب عرض سعر':'Demander un devis'}</Link></div>:!items.length?<div className="hf-form-surface"><p>{ar?'لا يوجد موديل متاح للتخصيص حالياً':'Aucun modèle personnalisable publié pour le moment.'}</p><Link className="btn-secondary mt-5" href={quoteHref}>{ar?'اطلب عرض سعر':'Demander un devis'}</Link></div>:<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{items.map(p=><Link className="hf-product-card" key={p.id} href={`/${locale}/studio-design/${p.id}`}><div className="aspect-[4/5] bg-grey-100 overflow-hidden">{p.images?.[0]?.url&&<img className="w-full h-full object-cover" src={p.images[0].url} alt=""/>}</div><div><h3 className="text-lg font-medium">{ar?p.name_ar||p.name_fr:p.name_fr||p.name_ar}</h3><span className="hf-action mt-4">{ar?'تخصيص':'Personnaliser'} →</span></div></Link>)}</div>}</section>}</div></section>
}
