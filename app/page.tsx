import dynamic from "next/dynamic";
import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";

// import TopBar from "@/components/TopBar";
// import Hero from "@/components/Hero";
// import TrustBar from "@/components/TrustBar";
// import Navigation from "@/components/Navigation";
// import Services from "@/components/Services";
// import EVChargerSection from "@/components/EVChargerSection";
// import WhyChooseUs from "@/components/WhyChooseUs";
// import CallbackForm from "@/components/CallbackForm";
// import HowItWorks from "@/components/HowItWorks";
// import Reviews from "@/components/Reviews";
// import CoverageArea from "@/components/CoverageArea";
// import FinalCTA from "@/components/FinalCTA";
// import Footer from "@/components/Footer";

// Lazy load everything below the fold
const Navigation = dynamic(() => import("@/components/Navigation"));
const Services = dynamic(() => import("@/components/Services"));
const EVChargerSection = dynamic(() => import("@/components/EVChargerSection"));
const WhyChooseUs = dynamic(() => import("@/components/WhyChooseUs"));
const CallbackForm = dynamic(() => import("@/components/CallbackForm"));
const HowItWorks = dynamic(() => import("@/components/HowItWorks"));
const Reviews = dynamic(() => import("@/components/Reviews"));
const CoverageArea = dynamic(() => import("@/components/CoverageArea"));
const FinalCTA = dynamic(() => import("@/components/FinalCTA"));
const Footer = dynamic(() => import("@/components/Footer"));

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
