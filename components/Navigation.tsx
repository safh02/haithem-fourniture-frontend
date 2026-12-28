'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {useLocale,useTranslations} from 'next-intl';
import {usePathname,useRouter} from 'next/navigation';

export function Wordmark(){return <span className="hf-wordmark" dir="ltr"><span>Haithem</span><small>FOURNITURE</small></span>}
export default function Navigation(){
 const t=useTranslations('nav'),locale=useLocale(),router=useRouter(),path=usePathname(),ar=locale==='ar';
 const [open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false),[count,setCount]=useState(0);
 const home=path==='/'||path===`/${locale}`||path===`/${locale}/`;
 useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>28);scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll)},[]);
 useEffect(()=>{setOpen(false)},[path]);
 useEffect(()=>{const change=()=>{try{const d=JSON.parse(localStorage.getItem('hf-selection')||'[]');setCount(Array.isArray(d)?d.length:0)}catch{setCount(0)}};change();window.addEventListener('hf-selection-change',change);window.addEventListener('storage',change);return()=>{window.removeEventListener('hf-selection-change',change);window.removeEventListener('storage',change)}},[]);
 useEffect(()=>{if(!open)return;const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[open]);
 const links=[{to:'/catalogue?cat=canapes',text:t('sofas')},{to:'/catalogue?cat=tables',text:t('tables')},{to:'/catalogue?cat=lustres',text:t('chandeliers')},{to:'/catalogue?cat=decoration',text:t('decoration')},{to:'/realisations',text:t('gallery')},{to:'/studio-design',text:t('studio')}];
 function lang(){const next=locale==='ar'?'fr':'ar',rest=path.replace(/^\/(ar|fr)(?=\/|$)/,'');router.push('/'+next+(rest==='/'?'':rest)+window.location.search+window.location.hash)}
 const menu=<button type="button" className="hf-icon-button" aria-label={ar?'القائمة':'Menu'} aria-expanded={open} aria-controls="hf-menu" onClick={()=>setOpen(v=>!v)}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{open?<path d="M5 5l14 14M19 5L5 19"/>:<path d="M2.5 5h19M2.5 12h19M2.5 19h19"/>}</svg></button>;
 return <header className={`hf-header ${home&&!scrolled&&!open?'hf-header-clear':''}`} dir={ar?'rtl':'ltr'}>
  <div className="hf-header-row">
   <div className="hf-menu-mobile">{menu}</div>
   <Link href={`/${locale}`} className="hf-brand" aria-label="Haithem Fourniture"><Wordmark/></Link>
   <nav aria-label={ar?'التنقل':'Navigation principale'} className="hf-desktop-nav">{links.map(l=><Link key={l.to} href={`/${locale}${l.to}`} className="hf-nav-link">{l.text}</Link>)}</nav>
   <div className="hf-header-actions">
    <button type="button" className="hf-lang" onClick={lang} aria-label={ar?'Français':'العربية'}>{t('lang')}</button>
    <Link className="hf-icon-button hf-bag" href={`/${locale}/panier`} aria-label={t('cart')}><svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M5 7h14l2 14H3L5 7Z"/><path d="M8 9V5a4 4 0 0 1 8 0v4" strokeLinecap="round"/></svg>{count>0&&<span className="hf-bag-count">{count}</span>}</Link>
    <div className="hf-menu-desktop">{menu}</div>
   </div>
  </div>
  {open&&<nav className="hf-menu-panel" id="hf-menu" aria-label={ar?'القائمة':'Menu'}>{[{to:'',text:t('home')},...links,{to:'/a-propos',text:t('about')},{to:'/contact',text:t('contact')}].map(l=><Link key={l.to} href={`/${locale}${l.to}`} onClick={()=>setOpen(false)}>{l.text}<span>→</span></Link>)}<Link href={`/${locale}/devis`} onClick={()=>setOpen(false)} className="hf-action hf-menu-quote">{t('quote')} <span>→</span></Link></nav>}
 </header>
}
