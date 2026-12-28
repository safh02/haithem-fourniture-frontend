'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {useLocale} from 'next-intl';
import defaults from './defaults.json';
export const categories=[{key:'tables',fr:'Tables',ar:'طاولات',navFr:'Salle à manger',navAr:'غرفة الطعام'},{key:'canapes',fr:'Salons',ar:'صالونات',navFr:'Salon',navAr:'صالون'},{key:'lustres',fr:'Lustres',ar:'ثريات',navFr:'Lustres',navAr:'ثريات'},{key:'decoration',fr:'Décoration',ar:'ديكور',navFr:'Décoration',navAr:'ديكور'}];
type Hotspot={id:string;x:number;y:number;mobile_x:number;mobile_y:number;label_fr:string;label_ar:string;target:{kind:string;category:string;product_id?:number;studio_type?:string}};
type SceneData={key:string;title_fr:string;title_ar:string;active:boolean;illustrative:boolean;image_url:string;mobile_url:string|null;hotspots:Hotspot[]};
type Size={w:number;h:number;iw:number;ih:number;src:string;anchorX:number;anchorY:number};
function clamp(n:number,min:number,max:number){return Math.max(min,Math.min(max,n))}
export default function Scene({sceneKey,home=false}:{sceneKey:string;home?:boolean}){
 const locale=useLocale(),ar=locale==='ar',L=(f:string,a:string)=>ar?a:f;
 const [scenes,setScenes]=useState<SceneData[]>(defaults),[selectedId,setSelectedId]=useState<string|null>(home?defaults[0].hotspots[0]?.id:null),[mobile,setMobile]=useState(false),[size,setSize]=useState<Size>({w:0,h:0,iw:0,ih:0,src:"",anchorX:.5,anchorY:.5});
 const frame=useRef<HTMLDivElement>(null),image=useRef<HTMLImageElement>(null);
 const s=scenes.find(s=>s.key===sceneKey);
 const selected=s?.hotspots.find(h=>h.id===selectedId)||null;
 useEffect(()=>{const m=window.matchMedia('(max-width:767px), (orientation:portrait)');const update=()=>setMobile(m.matches);update();m.addEventListener('change',update);const c=new AbortController();fetch('/api/storefront/showroom/public/scenes',{signal:c.signal}).then(r=>r.ok?r.json():null).then(d=>{if(Array.isArray(d)&&d.every(s=>typeof s.key==='string'&&Array.isArray(s.hotspots))){setScenes(d);if(home)setSelectedId(v=>v&&d.find(s=>s.key===sceneKey)?.hotspots.some((h:Hotspot)=>h.id===v)?v:d.find(s=>s.key===sceneKey)?.hotspots[0]?.id||null)}}).catch(()=>{});return()=>{m.removeEventListener('change',update);c.abort()}},[home,sceneKey]);
 const portrait=mobile&&!!s?.mobile_url,src=portrait?s!.mobile_url!:s?.image_url||'';
 function measure(){
   const f=frame.current,i=image.current;
   if(!f||!i?.naturalWidth||!i.complete)return;
   const {width:w,height:h}=f.getBoundingClientRect();
   const [px,py]=getComputedStyle(i).objectPosition.split(' ');
   const anchor=(value:string|undefined)=>value?.endsWith('%')?parseFloat(value)/100:.5;
   setSize({w,h,iw:i.naturalWidth,ih:i.naturalHeight,src,anchorX:anchor(px),anchorY:anchor(py)});
 }
 useEffect(()=>{const f=frame.current;if(!f)return;const o=new ResizeObserver(measure);o.observe(f);measure();return()=>o.disconnect()},[src]);
 // Project the image-relative coordinates through the actual object-fit crop.
 // Do not move a marker to a different object by clamping an offscreen position.
 function pos(h:Hotspot){
   const x=portrait?h.mobile_x:h.x,y=portrait?h.mobile_y:h.y;
   if(size.src!==src||!size.w||!size.h||!size.iw||!size.ih)return {left:x,top:y,visible:false};
   const scale=Math.max(size.w/size.iw,size.h/size.ih);
   const left=(x/100*size.iw*scale-(size.iw*scale-size.w)*size.anchorX)/size.w*100;
   const top=(y/100*size.ih*scale-(size.ih*scale-size.h)*size.anchorY)/size.h*100;
   const margin=mobile?15:18;
   const visible=left*size.w/100>=margin&&(100-left)*size.w/100>=margin&&top*size.h/100>=margin&&(100-top)*size.h/100>=margin;
   return {left,top,visible};
 }
 if(!s?.active)return home?<div className="pt-header container-page py-16"><h1 className="h1">Haithem Fourniture</h1><Link className="btn-primary mt-6" href={`/${locale}/catalogue`}>{L('Voir le catalogue','الكتالوج')}</Link></div>:null;
 const title=L(s.title_fr,s.title_ar),t=selected?.target,custom=t&&['tables','canapes'].includes(t.category),category=t?.category||sceneKey,activeCategory=home?(t?.studio_type==='coffee_tables'?'tables-basses':t?.category||'tables'):sceneKey;
 const studioCategory=t?.category==='tables'&&t.studio_type==='coffee_tables'?'tables-basses':category;
 const href=t?.kind==='product'&&t.product_id?`/${locale}/produit/${t.product_id}`:custom?`/${locale}/studio-design?cat=${studioCategory}`:`/${locale}/catalogue?cat=${category}${category===sceneKey?'#collection':''}`;
 const point=selected?pos(selected):{left:50,top:50,visible:false},cardWidth=Math.min(350,Math.max(270,size.w*.265)),cardLeft=size.w?clamp(point.left/100*size.w-cardWidth*.28,16,size.w-cardWidth-16):undefined;
 const visibleCategories=categories.filter(c=>scenes.find(v=>v.key===c.key)?.active!==false);
 return <section className={`hf-showroom ${home?'hf-home':'hf-universe'} ${sceneKey==='lustres'?'hf-lustres':''}`}>
  <div className="hf-scene">
   <div className="hf-photo-stage" ref={frame}>
    <img key={src} className="hf-room" ref={image} src={src} alt={title} fetchPriority={home?'high':'auto'} onLoad={measure}/>
    <div className="hf-shade" aria-hidden="true"/>
    <div className="hf-scene-heading"><h1>{home&&!ar&&title==="L’élégance taillée pour vous"?<><span className="hf-title-line">L’élégance</span><span> taillée pour vous</span></>:title}</h1><span className="hf-gold-rule" aria-hidden="true"/></div>
    {s.hotspots.map(h=>{const p=pos(h);return p.visible?<button key={h.id} className="hf-spot" style={{left:p.left+'%',top:p.top+'%'}} aria-label={L(h.label_fr,h.label_ar)} aria-expanded={selectedId===h.id} onClick={()=>setSelectedId(v=>v===h.id?null:h.id)}>+</button>:null})}
    {selected&&point.visible&&<div className="hf-selection hf-selection-desktop" style={{left:cardLeft??point.left+'%',top:point.top+'%',width:cardWidth,transform:point.top>30?'translateY(calc(-100% - 78px))':'translateY(26px)'}}>
      <div role="img" aria-label={L(selected.label_fr,selected.label_ar)} className="hf-card-thumb" style={{backgroundImage:`url("${src}")`,backgroundPosition:selected.id==="home-1"?"27% 77%":`${selected.x}% ${selected.y}%`}}/>
      <div className="hf-card-info"><p>{L(selected.label_fr,selected.label_ar)}</p><Link href={href} className="hf-action">{custom?L('Personnaliser','تخصيص'):L('Découvrir','اكتشف')} <span aria-hidden="true">→</span></Link></div>
      <button className="hf-card-dismiss" onClick={()=>setSelectedId(null)} aria-label={L('Fermer','إغلاق')}>×</button>
    </div>}
    {s.illustrative&&<span className="hf-credit">{L('Mise en scène illustrative','صورة توضيحية')}</span>}
   </div>
   <div className="hf-scene-controls">
    {selected&&<div className="hf-selection hf-selection-mobile"><span className="hf-handle" aria-hidden="true"/><div role="img" aria-label={L(selected.label_fr,selected.label_ar)} className="hf-card-thumb" style={{backgroundImage:`url("${s.image_url}")`,backgroundPosition:selected.id==="home-1"?"27% 77%":`${selected.x}% ${selected.y}%`}}/><div className="hf-card-info"><p>{L(selected.label_fr,selected.label_ar)}</p><Link className="hf-action" href={href}>{custom?L('Personnaliser','تخصيص'):L('Découvrir','اكتشف')} <span aria-hidden="true">→</span></Link></div><button className="hf-card-dismiss" onClick={()=>setSelectedId(null)} aria-label={L('Fermer','إغلاق')}>×</button></div>}
    <nav className="hf-room-nav" aria-label={L('Univers du showroom','أقسام صالة العرض')}>{!home&&<Link href={`/${locale}`}>{L('Showroom','صالة العرض')}</Link>}{visibleCategories.map(c=><Link key={c.key} aria-current={activeCategory===c.key?'page':undefined} href={`/${locale}/catalogue?cat=${c.key}`}>{L(c.navFr,c.navAr)}</Link>)}</nav>
    <Link className="hf-catalogue-cta" href={home?`/${locale}/catalogue`:'#collection'}>{L('Voir le catalogue','عرض الكتالوج')} <span aria-hidden="true">⟶</span></Link>
   </div>
  </div>
 </section>
}
