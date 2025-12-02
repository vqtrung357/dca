import { Navigation } from "@/components/dca/navigation";
import { Hero } from "@/components/dca/hero";
import { StatsBar } from "@/components/dca/stats-bar";
import { Features } from "@/components/dca/features";
import { HowItWorks } from "@/components/dca/how-it-works";
import { Pricing } from "@/components/dca/pricing";
import { Faq } from "@/components/dca/faq";
import { FinalCta } from "@/components/dca/final-cta";
import { Footer } from "@/components/dca/footer";

export default function DcaLandingPage() {
  return (
    <div className="bg-background min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <StatsBar />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}