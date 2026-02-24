"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Store, MapPin, BookOpen, Eye, MessageCircle, Users, TrendingUp, ShieldCheck, ChevronRight } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

import storeToOnline from "@/assets/local-business/store-to-online.png";
import deliverySystem from "@/assets/local-business/delivery-system.png";
import catalogue from "@/assets/local-business/catalogue.png";
import nearbyVisibility from "@/assets/local-business/nearby-visibility.png";
import multiChannel from "@/assets/local-business/multi-channel.png";

const steps = [
  {
    number: "01",
    icon: Store,
    title: "Go Online Instantly",
    description: "Convert your local business to a powerful online presence. No coding, no hassle — just results.",
    image: storeToOnline,
  },
  {
    number: "02",
    icon: MapPin,
    title: "Location-Based Delivery",
    description: "Set up delivery zones, manage orders by area, and serve customers with precision using smart location tools.",
    image: deliverySystem,
  },
  {
    number: "03",
    icon: BookOpen,
    title: "List Your Catalogues",
    description: "Simply upload your products and services. Beautiful, browsable catalogues that customers love.",
    image: catalogue,
  },
  {
    number: "04",
    icon: Eye,
    title: "Get Discovered Nearby",
    description: "Nearby people will find your business fast. Boost local visibility and attract walk-in and online customers.",
    image: nearbyVisibility,
  },
  {
    number: "05",
    icon: MessageCircle,
    title: "Multi-Channel Communication",
    description: "Connect with customers on WhatsApp, Instagram, Web Chat, and more — all from one unified inbox.",
    image: multiChannel,
  },
];

const stats = [
  { value: "3x", label: "More Local Reach" },
  { value: "85%", label: "Customer Retention" },
  { value: "10min", label: "Setup Time" },
  { value: "24/7", label: "Always Online" },
];

const LocalBusiness = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Animated glow orbs */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] floating" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[100px] floating-delayed" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8 opacity-0 animate-fade-in-up">
            <Store className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">For Local Businesses</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 opacity-0 animate-fade-in-up animation-delay-200">
            <span className="text-foreground">Convert Your </span>
            <span className="text-primary glow-text">Local Business</span>
            <br />
            <span className="text-foreground">to </span>
            <span className="text-primary glow-text">Online</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in-up animation-delay-400">
            Reach nearby customers, manage deliveries, list your catalogue, and communicate across channels — all in one platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up animation-delay-600">
            <Button
              size="lg"
              className="pulse-glow text-lg px-8 gap-2"
              onClick={() => window.open("https://dashboard.chatb.app/", "_blank")}
            >
              Get Started Free <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 hover:bg-primary/10 text-lg px-8"
            >
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Stats Bar */}
      <section className="py-12 relative">
        <div className="container mx-auto px-6">
          <div className="glass-card p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={stat.label} className="text-center opacity-0 animate-fade-in-up" style={{ animationDelay: `${i * 150}ms` }}>
                <p className="text-3xl md:text-4xl font-bold text-primary glow-text">{stat.value}</p>
                <p className="text-muted-foreground mt-1 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infographic Flow Steps */}
      <section className="py-20 relative">
        {/* Vertical connecting line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden lg:block" />

        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-primary font-medium mb-4">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Your Journey to <span className="text-primary glow-text">Digital Success</span>
            </h2>
          </div>

          <div className="space-y-24 lg:space-y-32">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={step.number}
                  className="relative opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Step number dot on the center line */}
                  <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="w-14 h-14 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center pulse-glow">
                      <span className="text-primary font-bold text-sm">{step.number}</span>
                    </div>
                  </div>

                  <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16`}>
                    {/* Image side */}
                    <div className="w-full lg:w-5/12">
                      <div className="glass-card p-4 overflow-hidden group">
                        <img
                          src={typeof step.image === "string" ? step.image : step.image.src}
                          alt={step.title}
                          className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Spacer for center line */}
                    <div className="hidden lg:block w-2/12" />

                    {/* Content side */}
                    <div className="w-full lg:w-5/12">
                      <div className="flex items-center gap-3 mb-4 lg:hidden">
                        <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary flex items-center justify-center">
                          <span className="text-primary font-bold text-xs">{step.number}</span>
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-3">{step.title}</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4">Why ChatB?</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Built for <span className="text-primary glow-text">Local Businesses</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Users, title: "Build Customer Database", desc: "Automatically capture and organize every customer interaction into a smart, searchable database." },
              { icon: TrendingUp, title: "Grow Revenue", desc: "Turn foot traffic into online orders. Expand your reach beyond your physical location." },
              { icon: ShieldCheck, title: "Secure & Reliable", desc: "Enterprise-grade security protecting your business data around the clock." },
              { icon: MapPin, title: "Hyperlocal Targeting", desc: "Reach customers in your neighbourhood with location-aware promotions and visibility." },
              { icon: BookOpen, title: "Easy Catalogue Management", desc: "Add, update, and organize products in minutes. Beautiful storefronts that convert." },
              { icon: MessageCircle, title: "Unified Inbox", desc: "Never miss a message. WhatsApp, Instagram, web chat — all in one place." },
            ].map((benefit, i) => (
              <div
                key={benefit.title}
                className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="glass-card p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 rounded-2xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to take your business <span className="text-primary glow-text">online?</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
                Join thousands of local businesses already growing with ChatB. Set up in under 10 minutes.
              </p>
              <Button
                size="lg"
                className="pulse-glow text-lg px-10 gap-2"
                onClick={() => window.open("https://dashboard.chatb.app/", "_blank")}
              >
                Start Free Trial <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LocalBusiness;
