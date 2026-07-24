import Hero from '@/components/Hero';
import ProvenResults from '@/components/ProvenResults';
import Projects from '@/components/Projects';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProvenResults />
      <Projects />
      <Services />
      <Process />
      <Testimonials />
      <CTA />
    </>
  );
}
