import { Hero } from "@/components/home/Hero";
import { ServicesMarquee } from "@/components/home/ServicesMarquee";
import { ParallaxDivider } from "@/components/home/ParallaxDivider";
import { About } from "@/components/home/About";
import { PinnedServices } from "@/components/home/PinnedServices";
import { IndustryMarquee } from "@/components/home/IndustryMarquee";
import { CaseStudies } from "@/components/home/CaseStudies";
import { TeamMarquee } from "@/components/home/TeamMarquee";
import { Insights } from "@/components/home/Insights";
import { ContactCta } from "@/components/home/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesMarquee />
      <ParallaxDivider />
      <About />
      <PinnedServices />
      <IndustryMarquee />
      <CaseStudies />
      <TeamMarquee />
      <Insights />
      <ContactCta />
    </>
  );
}
