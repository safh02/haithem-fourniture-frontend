import Catalogue from '@/components/showroom/Catalogue';
export default function CataloguePage({searchParams}:{searchParams:{cat?:string}}){const category=['canapes','tables','lustres','decoration'].includes(searchParams.cat||'')?searchParams.cat!:'';return <Catalogue key={category} category={category}/>}
