'use client';
import {useEffect,useState} from 'react';
import {useLocale} from 'next-intl';
import {readSelection,writeSelection,type Selection} from '@/lib/selection';
export default function SelectionButton({item}:{item:Selection}){
 const ar=useLocale()==='ar',[added,setAdded]=useState(false);useEffect(()=>setAdded(readSelection().some(x=>x.id===item.id)),[item.id]);
 return <button className="btn-secondary !py-4" aria-pressed={added} onClick={()=>{const items=readSelection(),exists=items.some(x=>x.id===item.id);writeSelection(exists?items.filter(x=>x.id!==item.id):[...items,item]);setAdded(!exists)}}>{added?(ar?'✓ تمت الإضافة':'✓ Dans ma sélection'):(ar?'أضف إلى اختياراتي':'Ajouter à ma sélection')}</button>
}
