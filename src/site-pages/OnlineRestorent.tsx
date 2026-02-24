"use client";

import { Button } from "@/components/ui/button";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { useEffect } from "react";
import {
  ArrowRight,
  Store,
  MapPin,
  Truck,
  ShoppingBag,
  MessageCircle,
  ClipboardList,
  ReceiptIndianRupee,
  Users,
  Megaphone,
  UserRoundCheck,
  Clock3,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

import restaurantsImage from "@/assets/industries/restaurants.jpg";
import deliverySystemImage from "@/assets/local-business/delivery-system.png";
import catalogueImage from "@/assets/local-business/catalogue.png";
import multiChannelImage from "@/assets/local-business/multi-channel.png";

const whyRestaurantOwnersUse = [
  "Accept orders you can actually deliver with delivery radius and location rules",
  "Manage orders end-to-end from new to delivered",
  "Sell on WhatsApp with a ready store/catalog",
  "Run promotions and retarget customers to increase repeat orders",
  "Track tasks and staff responsibilities so shifts run smoothly",
];

const features = [
  {
    icon: MapPin,
    title: "Delivery & Location-Based Orders",
    points: [
      "Set business radius (2km / 5km / 10km)",
      "Allow delivery or pickup options",
      "Location checks for serviceable orders only",
      "Set delivery charges (fixed or distance-based)",
      "Optional delivery timings and slots",
    ],
  },
  {
    icon: Store,
    title: "WhatsApp Store Builder",
    points: [
      "Build a WhatsApp-ready store with your menu/items",
      "Share store link on Instagram, Google, QR, and more",
      "Simple flow: browse → order → confirm",
    ],
  },
  {
    icon: ShoppingBag,
    title: "Order Management",
    points: [
      "Central dashboard for all orders",
      "Status updates: Received → Preparing → Ready → Delivered",
      "Customer details and order history for faster repeats",
    ],
  },
  {
    icon: ReceiptIndianRupee,
    title: "POS System",
    points: [
      "Quick billing for daily service",
      "Basic sales tracking",
      "Works for counter orders and takeaway",
    ],
  },
  {
    icon: Users,
    title: "Team & Task Management",
    points: [
      "Add staff and assign responsibilities",
      "Create daily tasks (prep, stock, dispatch)",
      "Reduce missed handovers between shifts",
    ],
  },
  {
    icon: UserRoundCheck,
    title: "Lead & Customer Management",
    points: [
      "Capture leads from WhatsApp, website, and campaigns",
      "Maintain customer list and purchase history",
      "Improve repeat business with customer intelligence",
    ],
  },
  {
    icon: Megaphone,
    title: "Retargeting & Marketing Tools",
    points: [
      "Send offers to past customers",
      "Promote new items, combos, and weekend specials",
      "Bring customers back with automated repeat campaigns",
    ],
  },
  {
    icon: MessageCircle,
    title: "Instant Business Profile",
    points: [
      "Shareable restaurant profile page",
      "Add basic info, timings, menu/store link",
      "Enable direct contact action buttons",
    ],
  },
];

const OnlineRestorent = () => {
  useEffect(() => {
    document.title = "Online Restaurant Management Software | ChatB for Restaurants";

    const description =
      "ChatB for restaurants: manage WhatsApp store, delivery radius, orders, POS, staff tasks, and retargeting campaigns from mobile. Built for restaurant business owners.";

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

      <section className="pt-28 pb-16 relative overflow-hidden">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary mb-6">
                <Store className="w-4 h-4" />
                Online Restorent / Restaurant Growth Platform
              </p>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
                Chatb for <span className="text-primary glow-text">Restaurants</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Run orders, delivery, customers, and marketing — from your mobile. Chatb helps restaurant owners
                manage everything in one place: WhatsApp store, orders, delivery radius, POS, team tasks,
                proposals/quotes for catering, and customer retargeting.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg" className="pulse-glow text-base px-8" onClick={openDemo}>
                  Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-base px-8" onClick={openDemo}>
                  Start Free / Get WhatsApp Store
                </Button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  "Built for local food businesses",
                  "Mobile-first operations",
                  "Delivery + pickup workflows",
                  "Repeat-order focused growth",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-4">
              <img src={restaurantsImage.src} alt="Restaurant owner managing online orders with ChatB" className="w-full h-full object-cover rounded-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-primary font-medium mb-3">Why restaurant owners use Chatb</p>
            <h2 className="text-3xl md:text-4xl font-bold">Less chaos. More repeat customers.</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyRestaurantOwnersUse.map((point) => (
              <div key={point} className="glass-card p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <p className="text-muted-foreground leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-3">How Chatb works for restaurants</p>
            <h2 className="text-3xl md:text-4xl font-bold">From incoming order to repeat order</h2>
          </div>

          <div className="grid lg:grid-cols-4 gap-4">
            {[
              { icon: MessageCircle, title: "Capture", text: "Orders from WhatsApp, links, QR, social pages" },
              { icon: ClipboardList, title: "Fulfill", text: "Track status: Received → Preparing → Ready" },
              { icon: Truck, title: "Deliver", text: "Assign delivery within configured radius and slots" },
              { icon: Megaphone, title: "Retarget", text: "Send offers and bring past customers back" },
            ].map((step, index) => (
              <div key={step.title} className="relative glass-card p-6">
                <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                  <step.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-xs text-primary font-semibold mb-1">STEP {index + 1}</p>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.text}</p>
                {index < 3 && <ChevronRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-primary/70" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-3">Features built for food & local delivery businesses</p>
            <h2 className="text-3xl md:text-4xl font-bold">Everything needed to run your online restaurant</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-8">
            <div className="glass-card p-3"><img src={deliverySystemImage.src} alt="Delivery management and service radius map" className="rounded-xl w-full h-56 object-cover" /></div>
            <div className="glass-card p-3"><img src={catalogueImage.src} alt="Digital menu and catalog management" className="rounded-xl w-full h-56 object-cover" /></div>
            <div className="glass-card p-3"><img src={multiChannelImage.src} alt="Multi-channel communication for restaurant customers" className="rounded-xl w-full h-56 object-cover" /></div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {features.map((feature) => (
              <div key={feature.title} className="glass-card p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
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

      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="glass-card p-10 md:p-14 text-center relative overflow-hidden border-primary/30">
            <div className="absolute inset-0 bg-primary/5" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary mb-5">
                <Clock3 className="w-4 h-4" />
                Built for busy restaurant owners
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Attract more diners. Deliver better. Grow repeat sales.</h2>
              <p className="text-muted-foreground text-lg mb-8">
                If you run a restaurant, cloud kitchen, takeaway outlet, or local food brand, Chatb gives you one
                system to handle orders, operations, and customer growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="pulse-glow text-base px-10" onClick={openDemo}>
                  Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-base px-10" onClick={openDemo}>
                  Start Free / Get WhatsApp Store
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

export default OnlineRestorent;
