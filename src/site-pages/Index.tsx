"use client";

import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Industries from "@/components/landing/Industries";
import Integrations from "@/components/landing/Integrations";
import BuildDeploy from "@/components/landing/BuildDeploy";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <Hero />
      <Industries />
      <Integrations />
      <BuildDeploy />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
