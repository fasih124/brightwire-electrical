import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import EVChargerSection from "@/components/EVChargerSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CallbackForm from "@/components/CallbackForm";
import HowItWorks from "@/components/HowItWorks";
import Reviews from "@/components/Reviews";
import CoverageArea from "@/components/CoverageArea";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <TopBar />
      <Navigation />
      <Hero />
      <TrustBar />
      <Services />
      <EVChargerSection />
      <WhyChooseUs />
      <CallbackForm />
      <HowItWorks />
      <Reviews />
      <CoverageArea />
      <FinalCTA />
      <Footer />
    </main>
  );
}
