import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import ServicesSection from "@/components/ServicesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import WhoWeServeStrip from "@/components/WhoWeServeStrip";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title:
    "Scale Mint — Marketing and Sales Process for Local Service Businesses",
  description:
    "We run the ads, SEO and website that bring work in. Then we handle the follow up and sales process so no lead goes cold and no ad dollar goes to waste. Built and managed for local service businesses.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ProblemSection />
      <HowItWorksSection />
      <WhoWeServeStrip />
      <FinalCTASection />
      <Footer />
    </div>
  );
}
