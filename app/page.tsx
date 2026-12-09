import Hero from "@/components/landing/Hero";
import Mockup from "@/components/landing/Mockup";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main>
      <Hero />
      <Mockup />
      <Features />
      <HowItWorks />
      <FinalCTA />
      <Footer />
    </main>
  );
}