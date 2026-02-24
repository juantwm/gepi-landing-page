import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "../components/HeroSection";
import SocialProof from "../components/SocialProof";
import PortfolioSection from "../components/PortfolioSection";
import ServicesSection from "../components/ServicesSection";
import TechStackSection from "../components/TechStackSection";
import ContactSection from "../components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <SocialProof />
      <PortfolioSection />
      <ServicesSection />
      <TechStackSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
