import Configurator from '@/components/studio/Configurator';
export default function Page({params}:{params:{id:string}}){return <Configurator key={params.id} id={params.id}/>}
