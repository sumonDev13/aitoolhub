import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SponsoredBanner from "@/components/SponsoredBanner";
import ToolsGrid from "@/components/ToolsGrid";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Marquee />
      <SponsoredBanner />
      <ToolsGrid />
      <Newsletter />
      <Footer />
    </main>
  );
}