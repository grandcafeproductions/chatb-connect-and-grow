import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Industries from "@/components/landing/Industries";
import Integrations from "@/components/landing/Integrations";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <Industries />
      <Integrations />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
