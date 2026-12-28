'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {useLocale} from 'next-intl';
import defaults from './defaults.json';
export const categories=[{key:'tables',fr:'Tables',ar:'طاولات'},{key:'canapes',fr:'Salons',ar:'صالونات'},{key:'lustres',fr:'Lustres',ar:'ثريات'},{key:'decoration',fr:'Décoration',ar:'ديكور'}];
type Hotspot={id:string;x:number;y:number;mobile_x:number;mobile_y:number;label_fr:string;label_ar:string;target:{kind:string;category:string;product_id?:number}};
type SceneData={key:string;title_fr:string;title_ar:string;active:boolean;illustrative:boolean;image_url:string;mobile_url:string|null;hotspots:Hotspot[]};
export default function Scene({sceneKey,home=false}:{sceneKey:string;home?:boolean}){
 const locale=useLocale(),ar=locale==='ar';const [scenes,setScenes]=useState<SceneData[]>(defaults),[selected,setSelected]=useState<Hotspot|null>(null),[mobile,setMobile]=useState(false);
 useEffect(()=>{const m=window.matchMedia('(max-width:767px)');const update=()=>{setMobile(m.matches);setSelected(null)};update();m.addEventListener('change',update);const c=new AbortController();fetch('/api/storefront/showroom/public/scenes',{signal:c.signal}).then(r=>r.ok?r.json():null).then(d=>{if(Array.isArray(d)&&d.every(s=>typeof s.key==='string'&&Array.isArray(s.hotspots)))setScenes(d)}).catch(()=>{});return()=>{m.removeEventListener('change',update);c.abort()}},[]);
 useEffect(()=>setSelected(null),[sceneKey]);
 const s=scenes.find(s=>s.key===sceneKey);if(!s?.active)return home?<div className="pt-header container-page py-16"><h1 className="h1">Haithem Fourniture</h1><Link className="btn-primary mt-6" href={`/${locale}/catalogue`}>{ar?'الكتالوج':'Voir le catalogue'}</Link></div>:null;
 const portrait=mobile&&!!s.mobile_url,title=ar?s.title_ar:s.title_fr,t=selected?.target;
 const href=t?.kind==='product'&&t.product_id?`/${locale}/produit/${t.product_id}`:`/${locale}/catalogue?cat=${t?.category||sceneKey}${t?.category===sceneKey?'#collection':''}`;
 return <section className={`hf-showroom ${home?'hf-home':'hf-universe'}`}><div className="hf-scene">
  <img className="hf-room" src={portrait?s.mobile_url!:s.image_url} alt={title} fetchPriority={home?'high':'auto'}/>
  <div className="hf-shade" aria-hidden="true"/><div className="hf-scene-heading"><p>{home?(ar?'صالة العرض':'Le showroom'):(ar?'المجموعة':'La collection')}</p><h1>{title}</h1>{home?<p className="hf-hint">{ar?'اضغط على قطعة الأثاث لاكتشاف مجموعتها.':'Touchez un détail pour explorer son univers.'}</p>:<a className="hf-small-link" href="#collection">{ar?'اكتشف المجموعة':'Voir la collection'} ↓</a>}</div>
  {s.hotspots.map(h=><button key={h.id} className={`hf-spot ${selected?.id===h.id?'on':''}`} style={{left:`${portrait?h.mobile_x:h.x}%`,top:`${portrait?h.mobile_y:h.y}%`}} aria-label={ar?h.label_ar:h.label_fr} aria-expanded={selected?.id===h.id} onClick={()=>setSelected(selected?.id===h.id?null:h)}>{selected?.id===h.id?'−':'+'}</button>)}
  {selected&&<div className="hf-selection"><button className="hf-close" onClick={()=>setSelected(null)} aria-label={ar?'إغلاق':'Fermer'}>×</button><p>{ar?selected.label_ar:selected.label_fr}</p><Link href={href} className="hf-action" onClick={()=>setSelected(null)}>{t?.kind==='product'?(ar?'عرض المنتج':'Voir le produit'):(ar?'اكتشف المجموعة':'Explorer la collection')} →</Link></div>}
  {s.illustrative&&<span className="hf-credit">{ar?'صورة توضيحية':'Mise en scène illustrative'}</span>}
 </div><nav className="hf-room-nav" aria-label={ar?'الأقسام':'Univers du showroom'}>{!home&&<Link href={`/${locale}`}>{ar?'صالة العرض':'Showroom'}</Link>}{categories.filter(c=>scenes.find(v=>v.key===c.key)?.active!==false).map(c=><Link key={c.key} aria-current={sceneKey===c.key?'page':undefined} href={`/${locale}/catalogue?cat=${c.key}`}>{ar?c.ar:c.fr}<span>↗</span></Link>)}</nav></section>
}
