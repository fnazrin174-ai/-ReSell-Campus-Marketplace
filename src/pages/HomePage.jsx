import HeroSection from '../components/home/HeroSection';
import CategorySection from '../components/home/CategorySection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import RecentProducts from '../components/home/RecentProducts';
import HowItWorks from '../components/home/HowItWorks';
import CtaSection from '../components/home/CtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <RecentProducts />
      <HowItWorks />
      <CtaSection />
    </>
  );
}
