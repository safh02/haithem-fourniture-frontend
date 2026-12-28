import Scene from '@/components/showroom/Scene';
import Categories from '@/components/sections/Categories';
import WhyUs from '@/components/sections/WhyUs';
import Testimonials from '@/components/sections/Testimonials';
import ContactCTA from '@/components/sections/ContactCTA';

export default function HomePage() {
  return (
    <>
      <Scene sceneKey="home" home />
      <Categories />
      <WhyUs />
      <Testimonials />
      <ContactCTA />
    </>
  );
}

