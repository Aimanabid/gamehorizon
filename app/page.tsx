import { buildMetadata } from "@/lib/seo";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import FeaturedGames from "@/components/home/FeaturedGames";
import PlayOnline from "@/components/home/PlayOnline";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import LatestNews from "@/components/home/LatestNews";
import CTASection from "@/components/home/CTASection";

export const metadata = buildMetadata({
  title: "Mobile Game Studio in Lahore, Pakistan",
  description:
    "PlayGame Horizon is a Lahore game studio behind Dessert Crush, Football Strike: Soccer League and Village Farm Simulator 2027 for Android.",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedGames />
      <PlayOnline />
      <WhyChooseUs />
      <LatestNews />
      <CTASection />
    </>
  );
}
