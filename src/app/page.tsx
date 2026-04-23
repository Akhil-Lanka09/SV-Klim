import HeroSection from '@/components/hero/HeroSection';
import ProcessSection from '@/components/process/ProcessSection';
import TextureGallery from '@/components/texture/TextureGallery';
import TestimonialsSection from '@/components/testimonials/TestimonialsSection';
import HomeProductPreview from '@/components/home/HomeProductPreview';
import HomeCTA from '@/components/home/HomeCTA';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <HomeProductPreview />
      <ProcessSection />
      <TextureGallery />
      <TestimonialsSection />
      <HomeCTA />
    </div>
  );
}
