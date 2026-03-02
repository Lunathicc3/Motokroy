import Hero from "@/components/Hero";
import FeaturedAuctions from "@/components/FeaturedAuctions";
import SearchSection from "@/components/SearchSection";
import About from "@/components/About";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <SearchSection />
      <FeaturedAuctions />
      <About />
      <CTA />
    </>
  );
}
