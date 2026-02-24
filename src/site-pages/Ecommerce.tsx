"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import {
  ArrowRight,
  CheckCircle2,
  ShoppingCart,
  Truck,
  MessageCircle,
  Bot,
  Users,
  Megaphone,
  ReceiptIndianRupee,
  ClipboardCheck,
  FileText,
  Globe,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

import ecommerceImg from "@/assets/industries/ecommerce.jpg";
import instagramImg from "@/assets/industries/instagram.jpg";
import deliveryImg from "@/assets/industries/delivery.jpg";
import offlineStoreImg from "@/assets/industries/offline-store.jpg";
import catalogueImg from "@/assets/local-business/catalogue.png";
import deliverySystemImg from "@/assets/local-business/delivery-system.png";
import multiChannelImg from "@/assets/local-business/multi-channel.png";
import storeToOnlineImg from "@/assets/local-business/store-to-online.png";
import nearbyVisibilityImg from "@/assets/local-business/nearby-visibility.png";
import homeEndImg from "@/assets/home_end.avif";
import unifiedMessagingImg from "@/assets/powerfulfeatures/Unified Messaging.png";

const heroSlides = [
  {
    image: ecommerceImg.src,
    title: "Manage every order channel in one place",
    subtitle: "WhatsApp, Instagram, website, and calls — unified for faster fulfillment.",
  },
  {
    image: deliveryImg.src,
    title: "Ship smarter with location-based rules",
    subtitle: "Avoid wrong pincode orders and late deliveries with serviceability checks.",
  },
  {
    image: instagramImg.src,
    title: "Turn chats into repeat revenue",
    subtitle: "Recover abandoned carts and run targeted campaigns from mobile.",
  },
  {
    image: offlineStoreImg.src,
    title: "Connect online + offline selling",
    subtitle: "One operating system for counter billing, shipping, and customer retention.",
  },
];

const visualGallery = [
  {
    image: ecommerceImg.src,
    title: "Unified Commerce Dashboard",
    caption: "Track orders, fulfillment, and customer operations in one view.",
  },
  {
    image: catalogueImg.src,
    title: "Catalog & Product Setup",
    caption: "Organize product listings for quick sharing and conversion.",
  },
  {
    image: deliverySystemImg.src,
    title: "Shipping Rule Engine",
    caption: "Set delivery zones, serviceability checks, and shipping controls.",
  },
  {
    image: multiChannelImg.src,
    title: "Channel Inbox Workflow",
    caption: "Handle WhatsApp, Instagram, and web customer queries together.",
  },
  {
    image: storeToOnlineImg.src,
    title: "Store-to-Online Journey",
    caption: "Convert offline/DM demand into structured ecommerce operations.",
  },
  {
    image: nearbyVisibilityImg.src,
    title: "Serviceability Visualization",
    caption: "Improve delivery accuracy with location-aware operational flow.",
  },
];

const problems = [
  "Orders are scattered across WhatsApp, Instagram, website, and calls",
  "Delivery rules aren’t clear (wrong pincode orders, late deliveries, extra cost)",
  "No follow-up system for abandoned carts and repeat customers",
  "Team tasks are in chats, not tracked",
  "Owners spend the whole day switching between apps",
];

const featureBlocks = [
  {
    icon: ShoppingCart,
    title: "1) Order Management (End-to-End)",
    image: unifiedMessagingImg.src,
    points: [
      "Track lifecycle: placed → packed → shipped → delivered → return/refund",
      "Live order status tracking",
      "Customer history and repeat-order handling",
      "Notes, internal assignments, and follow-ups",
    ],
  },
  {
    icon: Truck,
    title: "2) Delivery & Shipping Setup (Location-Based)",
    image: deliverySystemImg.src,
    points: [
      "Accept orders only where you can deliver",
      "Delivery zones/radius + serviceability checks",
      "Configure delivery fees and options (pickup vs delivery)",
      "Shipping workflow support for label/tracking operations",
    ],
  },
  {
    icon: MessageCircle,
    title: "3) WhatsApp Store + Catalog Selling",
    image: catalogueImg.src,
    points: [
      "Build and share a WhatsApp-ready product catalog",
      "Distribute catalog through campaigns, messages, and status",
      "Keep menu/catalog updated to drive repeat buying",
      "Supports familiar small-business WhatsApp selling workflows",
    ],
  },
  {
    icon: Bot,
    title: "4) Chatbot Builder (Sales + Support Automation)",
    image: multiChannelImg.src,
    points: [
      "Automate FAQ: delivery, payment, returns, product info",
      "Capture leads (name, phone, requirements)",
      "Share order updates and status replies",
      "Smart handoff to human support when needed",
    ],
  },
  {
    icon: Users,
    title: "5) Lead Management (Simple CRM)",
    image: storeToOnlineImg.src,
    points: [
      "Capture leads from ads, WhatsApp, website, and campaigns",
      "Track stages: new → contacted → converted",
      "Assign owners and reminder follow-ups",
    ],
  },
  {
    icon: Megaphone,
    title: "6) Customer Retargeting & Digital Marketing Tools",
    image: instagramImg.src,
    points: [
      "Repeat-purchase campaigns",
      "Abandoned checkout/cart follow-ups",
      "New launch announcements, offers, and upsells",
      "Cart recovery messaging to improve ecommerce revenue",
    ],
  },
  {
    icon: ReceiptIndianRupee,
    title: "7) POS System (Online + Offline)",
    image: offlineStoreImg.src,
    points: [
      "Billing for walk-ins, pop-ups, and counters",
      "Basic sales tracking",
      "Single view of sales across channels",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "8) Team & Task Management",
    image: homeEndImg.src,
    points: [
      "Add team members and define roles",
      "Create daily tasks: packing, dispatch, customer support",
      "Track progress and avoid missed handovers",
    ],
  },
  {
    icon: FileText,
    title: "9) Customized Proposal Builder",
    image: ecommerceImg.src,
    points: [
      "Generate branded proposals/quotes for B2B and bulk orders",
      "Speed up approvals",
      "Increase trust with professional documents",
    ],
  },
  {
    icon: Globe,
    title: "10) Instant Business Profile + Website Builder",
    image: deliveryImg.src,
    points: [
      "Launch a trust-building business profile instantly",
      "Build a custom website when ready",
      "Use for ads, SEO, and product discovery",
    ],
  },
];

const Ecommerce = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3800);

    return () => window.clearInterval(interval);
  }, []);

  const bestFor = useMemo(
    () => [
      "D2C brands (beauty, fashion, accessories, home decor)",
      "WhatsApp/Instagram sellers",
      "Grocery and local-to-online sellers",
      "Multi-channel sellers (online + offline)",
      "Brands focused on repeat customers, not one-time orders",
    ],
    [],
  );

  const openDemo = () => window.open("https://dashboard.chatb.app/", "_blank");

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-28 pb-14 relative overflow-hidden">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-primary/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary mb-6">
                <ShoppingCart className="w-4 h-4" />
                Chatb for eCommerce
              </p>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
                Sell more. Ship faster. <span className="text-primary glow-text">Retain customers</span> — from your mobile.
              </h1>
              <p className="text-lg text-muted-foreground mb-7">
                Chatb is an all-in-one ecommerce operating system to manage orders, delivery/shipping rules, POS,
                leads, customer retargeting, proposals/quotes, team tasks, and chatbot + WhatsApp store in one place.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg" className="pulse-glow text-base px-8" onClick={openDemo}>
                  Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-base px-8" onClick={openDemo}>
                  Start Free
                  onClick={() => window.open('https://dashboard.chatb.app/', '_blank')}
                </Button>
              </div>

              <p className="text-sm text-muted-foreground">
                Online cart abandonment averages around 70% across studies, so recovery + retargeting matters a lot for
                revenue.
              </p>
            </div>

            <div className="glass-card p-4 relative">
              <div className="relative h-[380px] md:h-[430px] rounded-xl overflow-hidden">
                {heroSlides.map((slide, index) => (
                  <div
                    key={slide.title}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      index === activeSlide ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image src={slide.image} alt={slide.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-white text-xl font-semibold mb-1">{slide.title}</h3>
                      <p className="text-white/90 text-sm">{slide.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="absolute left-8 right-8 bottom-8 flex items-center justify-between">
                <button
                  className="w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
                  onClick={() => setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-2">
                  {heroSlides.map((_, index) => (
                    <button
                      key={index}
                      className={`h-2 rounded-full transition-all ${index === activeSlide ? "w-8 bg-primary" : "w-2 bg-white/70"}`}
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
                <button
                  className="w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % heroSlides.length)}
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 mt-4">
                {heroSlides.map((slide, index) => (
                  <button
                    key={`thumb-${slide.title}`}
                    className={`relative rounded-lg overflow-hidden border transition-all ${
                      activeSlide === index ? "border-primary" : "border-border/60"
                    }`}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Open slide preview ${index + 1}`}
                  >
                    <Image src={slide.image} alt={`${slide.title} preview`} width={180} height={56} className="w-full h-14 object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-primary font-medium mb-3">The ecommerce problem Chatb solves</p>
            <h2 className="text-3xl md:text-4xl font-bold">Why growth stalls without an operating system</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-5">
              {problems.map((problem) => (
                <div key={problem} className="glass-card p-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{problem}</p>
                </div>
              ))}
            </div>

            <div className="glass-card p-3">
              <Image
                src={deliverySystemImg}
                alt="eCommerce shipping and delivery workflow visual"
                width={deliverySystemImg.width}
                height={deliverySystemImg.height}
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="w-full h-[240px] object-cover rounded-xl mb-3"
              />
              <Image
                src={nearbyVisibilityImg}
                alt="serviceability and delivery-zone operations"
                width={nearbyVisibilityImg.width}
                height={nearbyVisibilityImg.height}
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="w-full h-[240px] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-primary font-medium mb-3">How it works</p>
            <h2 className="text-3xl md:text-4xl font-bold">Set up once. Operate faster every day.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              "Set up products/store and your business profile",
              "Configure delivery zones, shipping rules, and order flow",
              "Launch chatbot + retargeting to increase repeat orders",
            ].map((item, index) => (
              <div key={item} className="glass-card p-6">
                <p className="text-xs text-primary font-semibold mb-2">STEP {index + 1}</p>
                <p className="text-lg font-semibold mb-2">{item}</p>
                <p className="text-muted-foreground text-sm">
                  Designed for owners and teams who need clarity across operations, support, and growth.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Ecommerce workflow</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visualGallery.map((item) => (
              <div key={item.title} className="glass-card p-3">
                <Image src={item.image} alt={item.title} width={640} height={192} className="w-full h-48 object-cover rounded-xl mb-4" />
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-3">What you can do with Chatb</p>
            <h2 className="text-3xl md:text-4xl font-bold">Feature depth for serious ecommerce operators</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featureBlocks.map((feature) => (
              <div key={feature.title} className="glass-card p-6 md:p-7 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold mb-3">{feature.title}</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {feature.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-primary mt-[2px]">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="glass-card p-7">
              <h2 className="text-3xl font-bold mb-4">Who Chatb is best for</h2>
              <ul className="space-y-3 text-muted-foreground">
                {bestFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-3">
              <Image
                src={ecommerceImg}
                alt="eCommerce business owner scaling multi-channel operations with Chatb"
                width={ecommerceImg.width}
                height={ecommerceImg.height}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="w-full h-[320px] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-primary font-medium mb-3">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold">Questions ecommerce teams ask before scaling</h2>
          </div>

          <div className="glass-card p-6 md:p-8">
            <Accordion type="single" collapsible>
              <AccordionItem value="item-1">
                <AccordionTrigger>Can I restrict orders by service area (pincode/radius/zone)?</AccordionTrigger>
                <AccordionContent>
                  Yes — Chatb supports location-based ordering and delivery/shipping settings so you accept only
                  deliverable orders.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Can I sell on WhatsApp?</AccordionTrigger>
                <AccordionContent>
                  Yes — you can build a WhatsApp-style store/catalog and share products quickly.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Is Chatb only for ecommerce?</AccordionTrigger>
                <AccordionContent>
                  Chatb supports many local businesses, but this page is optimized for ecommerce workflows: orders,
                  shipping, retargeting, and automation.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>Can my team use it too?</AccordionTrigger>
                <AccordionContent>
                  Yes — add team members and manage tasks and responsibilities.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="glass-card p-10 md:p-14 text-center border-primary/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Ready to grow ecommerce revenue with less operational chaos?</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Centralize operations, automate recovery workflows, and give your team one system to scale across
                channels.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="pulse-glow text-base px-10" onClick={openDemo}>
                  Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-base px-10" onClick={openDemo}>
                  Start Free
                  onClick={() => window.open('https://dashboard.chatb.app/', '_blank')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Ecommerce;
