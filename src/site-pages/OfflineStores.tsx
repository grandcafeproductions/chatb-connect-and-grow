"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  ArrowRight,
  CheckCircle2,
  Store,
  ReceiptIndianRupee,
  ShoppingBag,
  Truck,
  Users,
  UserRoundCheck,
  Megaphone,
  MessageCircle,
  Globe,
  ClipboardCheck,
  BarChart3,
} from "lucide-react";

import offlineStoreImg from "@/assets/industries/offline-store.jpg";
import deliverySystemImg from "@/assets/local-business/delivery-system.png";
import catalogueImg from "@/assets/local-business/catalogue.png";
import storeToOnlineImg from "@/assets/local-business/store-to-online.png";
import multiChannelImg from "@/assets/local-business/multi-channel.png";

const struggles = [
  "Billing and records scattered across apps/spreadsheets",
  "Stock updates not matching actual shelf stock",
  "Staff tasks and handovers getting missed",
  "No easy way to bring customers back",
  "No clear view of daily sales and performance",
];

const features = [
  {
    icon: ReceiptIndianRupee,
    title: "1) POS Billing & Counter Sales",
    points: [
      "Fast billing for walk-in customers",
      "Sales tracking (daily/weekly/monthly)",
      "Basic item management (SKU, price, category)",
    ],
    image: offlineStoreImg.src,
  },
  {
    icon: ShoppingBag,
    title: "2) Order Management (In-store + Phone Orders)",
    points: [
      "Track orders: confirmed → packed → delivered/picked up",
      "Manage special requests and advance orders",
      "Keep customer history for faster repeat orders",
    ],
    image: catalogueImg.src,
  },
  {
    icon: Truck,
    title: "3) Delivery Setup for Local Stores (Optional)",
    points: [
      "Set business radius and delivery zones",
      "Accept orders only inside service area",
      "Configure delivery fee and delivery/pickup options",
    ],
    image: deliverySystemImg.src,
  },
  {
    icon: Users,
    title: "4) Team & Task Management",
    points: [
      "Add staff and assign roles",
      "Daily tasks: opening, stock refill, dispatch, closing",
      "Track completion for smooth handovers",
    ],
    image: multiChannelImg.src,
  },
  {
    icon: UserRoundCheck,
    title: "5) Lead & Customer Management",
    points: [
      "Save contacts and purchase history",
      "Track high-value and repeat buyers",
      "Capture leads from walk-ins, calls, and WhatsApp",
    ],
    image: storeToOnlineImg.src,
  },
  {
    icon: Megaphone,
    title: "6) Retargeting & Marketing Tools",
    points: [
      "Send offers, new arrivals, and seasonal promos",
      "Re-engage inactive customers",
      "Broadcast updates: timings, launches, festive sales",
    ],
    image: offlineStoreImg.src,
  },
  {
    icon: MessageCircle,
    title: "7) WhatsApp Store + Instant Business Profile (Optional)",
    points: [
      "Create a shareable business profile",
      "Build a simple WhatsApp-style product catalog",
      "Let customers browse and enquire instantly",
    ],
    image: multiChannelImg.src,
  },
  {
    icon: Globe,
    title: "8) Website Builder (Optional)",
    points: [
      "Launch a basic branded store website",
      "Add location, timings, product categories, contact buttons",
      "Use it for discovery and trust",
    ],
    image: storeToOnlineImg.src,
  },
];

const bestFor = [
  "Grocery & supermarkets",
  "Boutique & clothing stores",
  "Electronics & mobile shops",
  "Pharmacies",
  "Beauty salons & spas",
  "Stationery, hardware, gift shops",
  "Any store that wants billing + repeat customers + simple operations",
];

const outcomes = [
  "Faster billing and cleaner records",
  "Better stock visibility and fewer mistakes",
  "Smooth staff handovers with task tracking",
  "More repeat visits with retargeting",
  "Less time on admin, more time on growth",
];

const OfflineStores = () => {
  useEffect(() => {
    document.title = "Offline Store Management Software | Chatb for Offline Stores";

    const description =
      "Chatb for Offline Stores: POS billing, inventory workflows, staff tasks, customer management, local delivery setup, and retargeting in one mobile-first platform.";

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", description);
  }, []);

  const openDemo = () => window.open("https://dashboard.chatb.app/", "_blank");

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-28 pb-14 relative overflow-hidden">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[850px] h-[850px] bg-primary/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary mb-6">
                <Store className="w-4 h-4" />
                Chatb for Offline Stores
              </p>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
                Billing, inventory, staff, and customers — <span className="text-primary glow-text">managed from your mobile</span>.
              </h1>
              <p className="text-lg text-muted-foreground mb-7">
                Running a store means constant interruptions: billing, stock checks, staff coordination, customer
                follow-ups, and daily reports. Chatb brings it all into one simple system—so you can run your store
                faster, with fewer errors, and more repeat customers.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="pulse-glow text-base px-8" onClick={openDemo}>
                  Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-base px-8" onClick={openDemo}>
                  Start Free
                </Button>
              </div>
            </div>

            <div className="glass-card p-3">
              <img src={offlineStoreImg.src} alt="Offline store operations managed with Chatb" className="w-full h-[420px] object-cover rounded-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-primary font-medium mb-3">Built for real store operations</p>
            <h2 className="text-3xl md:text-4xl font-bold">What store owners struggle with</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {struggles.map((item) => (
              <div key={item} className="glass-card p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <p className="text-muted-foreground">{item}</p>
              </div>
            ))}
            <div className="glass-card p-6 border-primary/30 md:col-span-2 lg:col-span-3">
              <p className="text-lg text-center">
                Chatb fixes this with <span className="text-primary font-semibold">POS + order management + staff tasks + customer retargeting</span> in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-3">Key Features for Offline Stores</p>
            <h2 className="text-3xl md:text-4xl font-bold">Everything needed to run daily operations smoothly</h2>
          </div>

          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={feature.title} className="glass-card p-5 md:p-7">
                <div className={`grid lg:grid-cols-2 gap-6 items-center ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <div className="rounded-xl overflow-hidden border border-border/60">
                    <img src={feature.image} alt={feature.title} className="w-full h-64 md:h-72 object-cover" />
                  </div>
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      {feature.points.map((point) => (
                        <li key={point} className="flex gap-2">
                          <span className="text-primary mt-[2px]">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="glass-card p-7">
              <h2 className="text-3xl font-bold mb-5">Who it’s best for</h2>
              <ul className="space-y-3 text-muted-foreground">
                {bestFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-7">
              <h2 className="text-3xl font-bold mb-5">How it works</h2>
              <div className="space-y-4">
                {[
                  "Add products/services and set up POS",
                  "Set staff roles and daily tasks",
                  "Start billing, track orders, and retarget customers",
                ].map((step, index) => (
                  <div key={step} className="rounded-xl border border-border/60 p-4">
                    <p className="text-xs text-primary font-semibold mb-1">STEP {index + 1}</p>
                    <p className="font-medium">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="glass-card p-8 md:p-10">
            <div className="text-center mb-8">
              <p className="text-primary font-medium mb-2">Outcomes you can expect</p>
              <h2 className="text-3xl md:text-4xl font-bold">Operational clarity + customer growth</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {outcomes.map((item) => (
                <div key={item} className="rounded-xl border border-border/60 p-4 flex gap-3 items-start">
                  <BarChart3 className="w-5 h-5 text-primary mt-0.5" />
                  <p className="text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-primary font-medium mb-3">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold">Answers for store owners</h2>
          </div>

          <div className="glass-card p-6 md:p-8">
            <Accordion type="single" collapsible>
              <AccordionItem value="faq-1">
                <AccordionTrigger>Do I need a website to use Chatb?</AccordionTrigger>
                <AccordionContent>
                  No. You can start with POS + customer management. Website is optional.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="faq-2">
                <AccordionTrigger>Can I use Chatb only for billing?</AccordionTrigger>
                <AccordionContent>
                  Yes. You can start with POS and add other modules later.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="faq-3">
                <AccordionTrigger>Can I set delivery only for nearby customers?</AccordionTrigger>
                <AccordionContent>
                  Yes. You can define a delivery radius/zone and accept orders within that area.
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
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Simplify store operations and grow repeat customers</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Replace scattered tools with one practical system for billing, staff, delivery, and customer retention.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="pulse-glow text-base px-10" onClick={openDemo}>
                  Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-base px-10" onClick={openDemo}>
                  Start Free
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

export default OfflineStores;
