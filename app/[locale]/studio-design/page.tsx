import StudioLanding from '@/components/studio/StudioLanding';
export default function Page({searchParams}:{searchParams:{cat?:string}}){return <StudioLanding key={searchParams.cat||''} category={searchParams.cat||''}/>}
