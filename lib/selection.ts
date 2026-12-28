export type Selection={id:number;name_fr:string;name_ar:string;image?:string};
export function readSelection():Selection[]{try{const d=JSON.parse(localStorage.getItem('hf-selection')||'[]');return Array.isArray(d)?d.filter(x=>x&&Number.isSafeInteger(x.id)&&typeof x.name_fr==='string'):[]}catch{return []}}
export function writeSelection(items:Selection[]){localStorage.setItem('hf-selection',JSON.stringify(items));window.dispatchEvent(new Event('hf-selection-change'))}
