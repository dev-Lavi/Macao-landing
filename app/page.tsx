import { AnalyticsSection } from "@/components/analytics-section";
import { Features } from "@/components/features";
import { FinalCta } from "@/components/final-cta";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { LanguageMarquee } from "@/components/language-marquee";
import { Languages } from "@/components/languages";
import { Missions } from "@/components/missions";
import { PreviewSection } from "@/components/preview-section";
import { ProblemSection } from "@/components/problem-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <div id="top">
      <SiteHeader />
      <main id="main">
        <Hero />
        <LanguageMarquee />
        <PreviewSection />
        <ProblemSection />
        <Features />
        <HowItWorks />
        <Missions />
        <AnalyticsSection />
        <Languages />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
