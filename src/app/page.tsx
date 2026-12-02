import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { About } from "@/components/About";
import { Gallery } from "@/components/Gallery";
import { CommercialSolutions } from "@/components/CommercialSolutions";
import { Testimonials } from "@/components/Testimonials";
import { ContactLocations } from "@/components/ContactLocations";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { FoldDivider } from "@/components/ui/FoldDivider";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Services />
        <FoldDivider from="ivory" to="navy" />
        <HowItWorks />
        <FoldDivider from="navy" to="ivory" flip />
        <About />
        <FoldDivider from="ivory" to="sand" />
        <Gallery />
        <FoldDivider from="sand" to="navy-deep" flip />
        <CommercialSolutions />
        <FoldDivider from="navy-deep" to="ivory" />
        <Testimonials />
        <ContactLocations />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
