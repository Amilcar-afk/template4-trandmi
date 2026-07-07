import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import HeroSection from './components/HeroSection';
import FeaturedProductsSection from './components/FeaturedProductsSection';
import TestimonialsSection from './components/TestimonialsSection';
import AboutBrandSection from './components/AboutBrandSection';
import CTASection from './components/CTASection';

export default function Home() {
  return (
    <div className="relative w-full min-h-screen bg-background-50">
      <Navbar />
      <HeroSection />
      <FeaturedProductsSection />
      <AboutBrandSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}