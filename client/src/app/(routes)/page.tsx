import BestSellingProducts from "@/components/home/BestSellingProducts";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HeroSection from "@/components/home/HeroSection";
import NewArrivals from "@/components/home/NewArrivals";
import NewsletterSection from "@/components/home/NewsletterSection";
import PromotionalBanner from "@/components/home/PromotionalBanner";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <PromotionalBanner />
      <NewArrivals />
      <BestSellingProducts />
      <WhyChooseUs />
      <NewsletterSection />
    </>
  );
}
