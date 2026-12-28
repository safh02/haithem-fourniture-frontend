import {NextRequest,NextResponse} from 'next/server';
export const dynamic='force-dynamic';
const origin=(process.env.NEXT_PUBLIC_API_URL||'https://haithem-fourniture-backend-production.up.railway.app').replace(/\/+$/,'').replace(/\/api$/,'');
const readable=/^(showroom\/public\/scenes|public\/(categories|products(?:\/\d+)?)|studio\/public\/(products\/\d+\/(config|availability)|delivery-zones))$/;
const writable=/^(public\/quotes|studio\/public\/(products\/\d+\/(price|configurations)|configurations\/[A-Za-z0-9_-]+\/(quote|whatsapp)))$/;
async function relay(req:NextRequest,{params}:{params:{path:string[]}}){
 const path=params.path.join('/'),post=req.method==='POST';
 if(!(post?writable:readable).test(path))return NextResponse.json({error:'Not found'},{status:404});
 if(post&&!path.endsWith('/price')&&process.env.VERCEL_ENV!=='production'&&!/^http:\/\/(localhost|127\.0\.0\.1)(:|$)/.test(origin))return NextResponse.json({error:'Mode aperçu : aucun envoi réel.'},{status:403});
 try{const body=post?await req.text():undefined;if(body&&body.length>64000)return NextResponse.json({error:'Requête trop volumineuse'},{status:413});const query=new URLSearchParams(req.nextUrl.searchParams);
 if(path==='public/products'){query.set('limit',String(Math.min(48,Math.max(1,Number(query.get('limit'))||24))));query.set('page',String(Math.min(1000,Math.max(1,Number(query.get('page'))||1))));}
 const res=await fetch(origin+'/api/'+path+'?'+query.toString(),{method:req.method,headers:{Accept:'application/json',...(post?{'Content-Type':'application/json'}:{})},body,cache:'no-store',signal:AbortSignal.timeout(12000),redirect:'error'});return new NextResponse(await res.text(),{status:res.status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})}
 catch{return NextResponse.json({error:'Service temporairement indisponible'},{status:502})}
}
export const GET=relay;export const POST=relay;
