"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import {
  ArrowRight,
  Truck,
  MapPin,
  BadgeIndianRupee,
  ClipboardList,
  Route,
  Users,
  MessageCircle,
  UserRoundCheck,
  CheckCircle2,
  Clock3,
} from "lucide-react";

import deliveryImg from "@/assets/industries/delivery.jpg";
import deliverySystemImg from "@/assets/local-business/delivery-system.png";
import nearbyVisibilityImg from "@/assets/local-business/nearby-visibility.png";
import multiChannelImg from "@/assets/local-business/multi-channel.png";

const launchSteps = [
  {
    title: "1) Connect with local stores",
    description:
      "Partner with nearby restaurants, grocery stores, pharmacies, bakeries, or retail shops and handle their deliveries.",
  },
  {
    title: "2) Set delivery charges & delivery zone",
    description:
      "Define your service area and pricing rules so you only accept orders you can deliver.",
  },
  {
    title: "3) Manage orders + deliveries in one system",
    description:
      "Track every order from confirmation to delivery with clear status updates.",
  },
  {
    title: "4) Plan routes and deliver faster",
    description:
      "Use a route planner to reduce travel time and improve on-time delivery.",
  },
];

const features = [
  {
    icon: MapPin,
    title: "Delivery Zones & Charges",
    points: [
      "Set delivery zones / business radius",
      "Accept orders only within your serviceable area",
      "Configure delivery charges (fixed, zone-based, or distance-based)",
      "Offer pickup vs delivery options",
      "Optional: set timings/slots (working hours)",
    ],
    image: nearbyVisibilityImg.src,
  },
  {
    icon: ClipboardList,
    title: "Order Management System",
    points: [
      "Manage orders end-to-end: New → Confirmed → Picked Up → Out for Delivery → Delivered",
      "Customer details, notes, and delivery instructions",
      "Order history for repeat deliveries",
    ],
    image: deliverySystemImg.src,
  },
  {
    icon: Route,
    title: "Delivery Route Planner",
    points: [
      "Optimize delivery route for multiple orders",
      "Reduce delivery time and fuel cost",
      "Better planning for peak-hour delivery",
    ],
    image: deliveryImg.src,
  },
  {
    icon: Users,
    title: "Team & Dispatch Management",
    points: [
      "Add delivery staff and assign roles",
      "Assign tasks: pickup, packing, dispatch, delivery",
      "Track progress and avoid missed handovers",
    ],
    image: multiChannelImg.src,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Store + Chatbot (Optional but powerful)",
    points: [
      "Take orders directly from WhatsApp",
      "Chatbot handles FAQs (charges, zones, timings) and captures details",
      "Smooth handoff to a human agent",
    ],
    image: multiChannelImg.src,
  },
  {
    icon: UserRoundCheck,
    title: "Customer Management + Retargeting",
    points: [
      "Save customers and delivery history",
      "Send follow-up offers and reminders",
      "Build repeat customers for stores you serve",
    ],
    image: nearbyVisibilityImg.src,
  },
];

const bestFor = [
  "Local courier / parcel delivery",
  "Hyperlocal delivery operators",
  "Pickup & drop services",
  "Delivery partners serving multiple local stores",
  "Any delivery business where zone + pricing + order tracking + routing matters",
];

const DeliveryBusiness = () => {
  useEffect(() => {
    document.title = "Delivery Business Management Software | Chatb for Delivery Businesses";

    const description =
      "Start and scale a delivery business with Chatb: manage delivery zones, charges, order tracking, dispatch, and route planning from your mobile.";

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
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[850px] h-[850px] bg-primary/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary mb-6">
                <Truck className="w-4 h-4" />
                Chatb for Delivery Businesses
              </p>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
                Start a delivery business in days — manage zones, charges, orders, and routes from your mobile.
              </h1>
              <p className="text-lg text-muted-foreground mb-7">
                Want to run a delivery service without building a complex system? Chatb helps you start quickly,
                connect with local stores, set delivery charges + delivery zones, manage orders, and plan delivery
                routes — all in one place.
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
              <img src={deliveryImg.src} alt="Delivery operations dashboard for local delivery business" className="w-full h-[420px] object-cover rounded-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-primary font-medium mb-3">Start your delivery business — the simple way</p>
            <h2 className="text-3xl md:text-4xl font-bold">Launch faster with a clear operating flow</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {launchSteps.map((step) => (
              <div key={step.title} className="glass-card p-6">
                <p className="text-xl font-semibold mb-2">{step.title}</p>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-3">Features Built for Delivery Operations</p>
            <h2 className="text-3xl md:text-4xl font-bold">Control zones, pricing, dispatch, and delivery speed</h2>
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
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="glass-card p-7">
              <h2 className="text-3xl font-bold mb-5">Best for</h2>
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
              <h2 className="text-3xl font-bold mb-5">How Chatb works (3 steps)</h2>
              <div className="space-y-4">
                {[
                  "Create delivery zones + set charges",
                  "Connect stores + start receiving orders",
                  "Track orders, plan routes, and deliver efficiently",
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

      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="glass-card p-10 md:p-14 text-center border-primary/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary mb-5">
                <Clock3 className="w-4 h-4" />
                Final CTA
              </p>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Ready to launch your delivery business?</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Start Chatb and run delivery zones, charges, order management, and route planning from your phone.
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

export default DeliveryBusiness;
