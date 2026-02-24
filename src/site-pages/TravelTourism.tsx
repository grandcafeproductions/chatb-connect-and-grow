"use client";

import { Button } from "@/components/ui/button";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import {
  ArrowRight,
  Plane,
  Megaphone,
  Users,
  FileText,
  Ticket,
 Bell,
  Bot,
  ClipboardCheck,
  CheckCircle2,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import travelImg from "@/assets/industries/travel-tourism.jpg";
import travelHeroImg from "@/assets/travel and tourisum/chatb for travel agency.jpg";
import travelNotificationImg from "@/assets/travel and tourisum/chatb travel whatsapp notification.png";
import travelMarketingToolsImg from "@/assets/travel and tourisum/chatb marketing tools.png";
import travelProposalImg from "@/assets/travel and tourisum/chatb proposal.jpg";
import travelTicketPrintingImg from "@/assets/travel and tourisum/chatb ticket printing.jpg";
import travelChatCustomersImg from "@/assets/travel and tourisum/chat using customers.jpg";
import travelTeamManagerImg from "@/assets/travel and tourisum/chatb team mananger.jpg";
import multiChannelImg from "@/assets/local-business/multi-channel.png";
import catalogueImg from "@/assets/local-business/catalogue.png";
import storeToOnlineImg from "@/assets/local-business/store-to-online.png";

const problems = [
  "Leads coming from Instagram/WhatsApp/website but no proper tracking",
  "Slow follow-ups causing lost bookings",
  "Manual ticket sharing and repeated customer calls",
  "Customers asking where their ticket is, reporting time, and change updates",
];

const features = [
  {
    icon: Megaphone,
    title: "1) Marketing Tools to Generate Leads",
    points: [
      "Run campaigns for packages, seasonal offers, and group tours",
      "Promote deals across WhatsApp and social channels",
      "Track which campaigns bring inquiries",
    ],
    image: travelMarketingToolsImg.src,
  },
  {
    icon: Users,
    title: "2) Lead Management CRM (Sales Pipeline)",
    points: [
      "Capture leads from WhatsApp, website, calls, and ads",
      "Organize leads by stages: New → Contacted → Quoted → Booked → Traveled",
      "Assign leads to team members and set follow-up reminders",
      "Store customer history for repeat bookings",
    ],
    image: multiChannelImg.src,
  },
  {
    icon: FileText,
    title: "3) Proposal & Itinerary Builder (Optional but useful)",
    points: [
      "Create professional travel quotations with your branding",
      "Share itineraries quickly with inclusions/exclusions and pricing",
      "Reduce time spent on manual quotes",
    ],
    image: travelProposalImg.src,
  },
  {
    icon: Ticket,
    title: "4) Ticket Printing & Sharing",
    points: [
      "Print tickets for customers (bus/flight/train/hotel vouchers as needed)",
      "Share tickets on WhatsApp/email with one click",
      "Maintain record of issued tickets for easy re-send",
    ],
    image: travelTicketPrintingImg.src,
  },
  {
    icon: Bot,
    title: "5) Chatbot for Enquiries (24/7)",
    points: [
      "Auto-reply to pricing, inclusions, dates, and availability",
      "Collect details (travel date, destination, passengers, budget)",
      "Hand over to your team when ready to close",
    ],
    image: travelChatCustomersImg.src,
  },
  {
    icon: ClipboardCheck,
    title: "6) Team & Task Management",
    points: [
      "Assign quote preparation, vendor booking, and ticket issuance",
      "Track completion so operations don’t break during peak season",
    ],
    image: travelTeamManagerImg.src,
  },
];

const bestFor = [
  "Travel agencies (domestic/international)",
  "Tour operators (group & customized packages)",
  "Corporate travel desks",
  "Ticketing & visa assistance offices",
  "Local experience and activity providers",
];

const TravelTourism = () => {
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
                <Plane className="w-4 h-4" />
                Chatb for Travel & Tourism
              </p>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
                Get more leads. Convert faster. Send travel updates automatically.
              </h1>
              <p className="text-lg text-muted-foreground mb-7">
                Running a travel business means nonstop follow-ups, itinerary changes, ticket sharing, and customer
                questions. Chatb helps travel agencies and tour operators manage marketing, leads (CRM), tickets,
                and travel notifications—all from your mobile.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="pulse-glow text-base px-8" onClick={openDemo}>
                  Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-base px-8" onClick={openDemo}>
                  Start Free
                  onClick={() => window.open('https://dashboard.chatb.app/', '_blank')}
                </Button>
              </div>
            </div>

            <div className="glass-card p-3">
              <img
                src={travelHeroImg.src}
                alt="Travel and tourism operations dashboard"
                className="w-full h-[420px] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-primary font-medium mb-3">Built for travel agencies, tour operators & ticketing desks</p>
            <h2 className="text-3xl md:text-4xl font-bold">What Chatb helps you solve</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            {problems.map((problem) => (
              <div key={problem} className="glass-card p-6">
                <p className="text-muted-foreground leading-relaxed">{problem}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-7 text-center">
            <p className="text-lg md:text-xl font-medium">
              Chatb turns it into a system: <span className="text-primary">capture lead → follow up → confirm booking → share ticket → send notifications.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-primary font-medium mb-3">Send Travel reminder</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">WhatsApp travel reminder</h2>
              <p className="text-muted-foreground mb-6">
                Send travel reminders automatically on WhatsApp so customers never miss reporting time,
                pickup point details, ticket updates, or schedule changes.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-primary mt-0.5" /><span>Trip day reminder with reporting time and location</span></li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-primary mt-0.5" /><span>Ticket issued message with quick re-send support</span></li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-primary mt-0.5" /><span>Instant change alerts for timing, gate, or pickup updates</span></li>
              </ul>

              <div className="mt-6 rounded-xl border border-border/60 bg-card/50 p-4">
                <p className="text-sm font-semibold text-primary mb-2">WhatsApp travel reminder template</p>
                <p className="text-sm text-muted-foreground whitespace-pre-line">{`Hi {CustomerName}, your {TripName} trip is scheduled for {TripDate}.\n\nReporting Time: {ReportingTime}\nPickup Point: {PickupPoint}\nTicket Status: {TicketStatus}\n\nImportant update: {ChangeNote}\n\nNeed help? Reply to this message and our team will assist you.`}</p>
                <div className="mt-4 space-y-2">
                  <p className="text-xs text-muted-foreground">Template Buttons</p>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className="rounded-lg border border-border/60 bg-background px-3 py-1.5 text-xs font-medium text-foreground">View Ticket</button>
                    <button type="button" className="rounded-lg border border-border/60 bg-background px-3 py-1.5 text-xs font-medium text-foreground">Get Pickup Location</button>
                    <button type="button" className="rounded-lg border border-border/60 bg-background px-3 py-1.5 text-xs font-medium text-foreground">Contact Support</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-5">
              <div className="rounded-2xl border border-border/60 bg-card/70 overflow-hidden flex items-center justify-center p-4">
                <img
                  src={travelNotificationImg.src}
                  alt="Chatb travel WhatsApp notification"
                  className="w-[50%] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-3">Key Features</p>
            <h2 className="text-3xl md:text-4xl font-bold">Scale travel operations without missing follow-ups</h2>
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
              <h2 className="text-3xl font-bold mb-5">How it works (3 steps)</h2>
              <div className="space-y-4">
                {[
                  "Launch marketing + capture leads into CRM",
                  "Send quotes, confirm booking, and issue tickets",
                  "Automate travel notifications + follow-ups",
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
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-primary font-medium mb-3">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold">Travel teams ask this before scaling</h2>
          </div>

          <div className="glass-card p-6 md:p-8">
            <Accordion type="single" collapsible>
              <AccordionItem value="item-1">
                <AccordionTrigger>Can I use Chatb only for lead management?</AccordionTrigger>
                <AccordionContent>
                  Yes. Start with CRM and add tickets/notifications later.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>Can Chatb send updates on WhatsApp?</AccordionTrigger>
                <AccordionContent>
                  Yes. You can send travel notifications and reminders through your customer communication flow.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>Can I print and re-send tickets easily?</AccordionTrigger>
                <AccordionContent>
                  Yes. Tickets can be managed and re-shared whenever needed.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <section className="py-14 pb-20">
        <div className="container mx-auto px-6 text-center">
          <div className="glass-card p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to convert more travel leads—without missing follow-ups?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Use Chatb to manage marketing, CRM, ticket printing, and travel notifications in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="pulse-glow text-base px-8" onClick={openDemo}>
                Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8" onClick={openDemo}>
                Start Free
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TravelTourism;
