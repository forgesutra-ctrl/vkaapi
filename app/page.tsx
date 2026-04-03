import Hero from '@/components/home/Hero';
import Marquee from '@/components/home/Marquee';
import ProductShowcase from '@/components/home/ProductShowcase';
import RitualSection from '@/components/home/RitualSection';
import HeritageSection from '@/components/home/HeritageSection';
import StatsSection from '@/components/home/StatsSection';
import Testimonials from '@/components/home/Testimonials';
import Newsletter from '@/components/home/Newsletter';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <ProductShowcase />
      <RitualSection />
      <HeritageSection />
      <StatsSection />
      <Testimonials />
      <Newsletter />
    </>
  );
}
