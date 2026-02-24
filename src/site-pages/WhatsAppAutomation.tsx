"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { ArrowRight, CheckCircle2, MessageSquareText, Bot, BellRing, Megaphone, Files, Users, PlugZap, ShieldCheck } from "lucide-react";

import marketingImg from "@/assets/industries/ecommerce.jpg";
import supportImg from "@/assets/local-business/multi-channel.png";
import crmImg from "@/assets/local-business/store-to-online.png";
import updatesImg from "@/assets/local-business/delivery-system.png";
import templateImg from "@/assets/local-business/catalogue.png";
import chatbWhatsappImg from "@/assets/whatsapp-automation/chatb whatsapp.jpg";
import chatbWhatsappEndImg from "@/assets/whatsapp-automation/chatb whatsapp end.jpg";

const heroImg = "/whatsapp-automation-hero.jpg?v=20260222";

const automationFeatures = [
  {
    icon: MessageSquareText,
    title: "1) Lead capture & CRM on WhatsApp",
    theme: "Lead Qualification",
    points: [
      "Auto-capture lead details (name, product interest, budget, location)",
      "Assign leads to team members and track stages (New → Follow-up → Won)",
      "Save conversation history + customer profile for future sales",
    ],
    statLabel: "Lead completion",
    statValue: "86%",
    steps: ["Capture", "Qualify", "Assign", "Close"],
    tags: ["Budget", "Location", "Intent"],
    image: crmImg,
  },
  {
    icon: Bot,
    title: "2) Chatbot builder (no-code flows)",
    theme: "Self-Service Bot",
    points: [
      "Build FAQ bots (pricing, timing, availability, policies)",
      "Guided menus + quick actions (buttons, lists, rich media)",
      "Smooth human handoff to your team when needed",
    ],
    statLabel: "Auto-resolved",
    statValue: "72%",
    steps: ["Greeting", "Intent", "Answer", "Handoff"],
    tags: ["FAQs", "Buttons", "Escalation"],
    image: supportImg,
  },
  {
    icon: BellRing,
    title: "3) Order updates & service notifications",
    theme: "Status Broadcasts",
    points: [
      "Order confirmation, dispatch, delivery status",
      "Appointment reminders, payment reminders",
      "Support ticket updates",
      "Aligned with utility-style customer notifications commonly used on WhatsApp",
    ],
    statLabel: "Delivery updates",
    statValue: "Real-time",
    steps: ["Placed", "Packed", "Out for delivery", "Delivered"],
    tags: ["Orders", "Appointments", "Tickets"],
    image: updatesImg,
  },
  {
    icon: Megaphone,
    title: "4) Retargeting & campaigns (opt-in based)",
    theme: "Re-Engagement",
    points: [
      "Broadcast offers to segmented customer lists",
      "Win-back campaigns for inactive customers",
      "Cart/checkout nudges and repeat purchase reminders",
      "Use approved message templates where required",
    ],
    statLabel: "Campaign uplift",
    statValue: "+28%",
    steps: ["Segment", "Template", "Send", "Convert"],
    tags: ["Offers", "Win-back", "Cart"],
    image: marketingImg,
  },
  {
    icon: Files,
    title: "5) Template & category-ready messaging",
    theme: "Template Governance",
    points: [
      "Create message templates for outbound messages",
      "Organize templates by category like marketing / utility / authentication",
    ],
    statLabel: "Templates live",
    statValue: "120+",
    steps: ["Draft", "Review", "Approve", "Use"],
    tags: ["Marketing", "Utility", "Auth"],
    image: templateImg,
  },
  {
    icon: Users,
    title: "6) Team inbox & productivity",
    theme: "Team Collaboration",
    points: [
      "Complement WhatsApp Business App team workflows",
      "Quick replies, labels, greeting/away messages for small teams",
    ],
    statLabel: "Avg. first reply",
    statValue: "<2 min",
    steps: ["Queue", "Assign", "Respond", "Resolve"],
    tags: ["Quick replies", "Labels", "SLA"],
    image: supportImg,
  },
  {
    icon: PlugZap,
    title: "7) Integrations & automation triggers",
    theme: "Connected Workflows",
    points: [
      "Connect your website/app/store to WhatsApp automation",
      "Trigger messages from events like new lead, payment received, order shipped",
      "Receive customer messages and events via webhooks",
    ],
    statLabel: "Connected systems",
    statValue: "API + Webhooks",
    steps: ["Event", "Trigger", "Message", "Sync"],
    tags: ["CRM", "Payments", "Shipping"],
    image: updatesImg,
  },
  {
    icon: ShieldCheck,
    title: "8) Compliance-first opt-in management",
    theme: "Policy & Consent",
    points: [
      "Capture and store customer opt-ins",
      "Provide clear opt-out paths and honor opt-outs",
      "Opt-in is a key requirement in WhatsApp business terms/policy",
    ],
    statLabel: "Consent tracking",
    statValue: "100% logged",
    steps: ["Opt-in", "Store", "Audit", "Opt-out"],
    tags: ["Consent", "Policy", "Audit trail"],
    image: crmImg,
  },
];

const whatsappTemplateSlides = [
  {
    type: "Verification Message",
    category: "Authentication",
    business: "Chatb Secure",
    customer: "Hi Alex, verify my login.",
    preview: "Your OTP is 483920. This code expires in 10 minutes.",
    action: "Use code 483920",
  },
  {
    type: "Carousel Template",
    category: "Marketing",
    business: "CleanPro Services",
    customer: "Show me your cleaning packages.",
    preview: "Available Services • Deep Cleaning $120 • Full House $200",
    action: "Next slot: Tomorrow 10:00 AM",
  },
  {
    type: "Product Template",
    category: "Commerce",
    business: "Urban Fashion",
    customer: "Do you have this in medium?",
    preview: "Linen Overshirt • M / L / XL • ₹1,999",
    action: "Add to cart",
  },
  {
    type: "Invoice Template",
    category: "Utility",
    business: "Grand Cafe",
    customer: "Please send my bill.",
    preview: "Invoice #INV-24018 • Total ₹2,460 • Due today",
    action: "Pay invoice",
  },
  {
    type: "Quick Reply Templates",
    category: "Support",
    business: "Chatb Support",
    customer: "Need help with my order.",
    preview: "Choose one: Track Order • Cancel Order • Talk to Agent",
    action: "Suggested reply buttons",
  },
];

const bestFor = [
  "eCommerce & D2C brands",
  "Local stores taking WhatsApp orders",
  "Service businesses (appointments, support, bookings)",
  "Delivery businesses and aggregators",
  "Build follow-up system",
  "WhatsApp store setup",
  "Template-based marketing system",
];

const whoThisIsFor = [
  {
    title: "Local businesses",
    description: "restaurants, grocery, clinics, salons, stores",
  },
  {
    title: "Ecommerce sellers",
    description: "WhatsApp/Instagram sellers, D2C brands",
  },
  {
    title: "Delivery businesses",
    description: "store-connected delivery partners, hyperlocal services",
  },
  {
    title: "Travel & tourism",
    description: "lead follow-ups + ticket updates",
  },
  {
    title: "Service businesses",
    description: "inquiries, appointments, status updates",
  },
];

const setupSteps = [
  "Connect your WhatsApp number (Business App or API-based setup depending on your scale)",
  "Build your chatbot flows + FAQ replies",
  "Create message templates for notifications (approval required by Meta)",
  "Go live: team inbox + CRM + automation running",
];

const faqItems = [
  {
    question: "Can Chatb automate WhatsApp replies and handoff to humans?",
    answer: "Yes. Chatb supports no-code chatbot flows, FAQ automation, and smart human handoff when the bot cannot resolve a query.",
  },
  {
    question: "Can Chatb manage WhatsApp leads in a CRM pipeline?",
    answer: "Yes. Every WhatsApp enquiry can be captured as a lead and tracked across pipeline stages such as New, Contacted, Quoted, and Won or Lost.",
  },
  {
    question: "Does Chatb support order updates and delivery workflows on WhatsApp?",
    answer: "Yes. Chatb supports order status updates, delivery setup, and location-based order handling for local delivery operations.",
  },
  {
    question: "When are approved WhatsApp templates required?",
    answer: "Outside WhatsApp's 24-hour customer service window, approved message templates are required. Chatb helps teams set up and manage these templates.",
  },
];

const whatsappWhatYouGet = [
  {
    title: "Shared Team Inbox",
    points: [
      "Multiple agents on one WhatsApp number",
      "Assign chats, internal notes, “open / pending / closed” workflow",
      "Stop losing leads when one person is busy",
    ],
  },
  {
    title: "Chatbot Builder (No-code)",
    points: [
      "Build flows like:",
      "“Order now” → collect items → address → confirm",
      "“Get a quote” → requirement → budget → callback time",
      "“Track my order” → order ID → status update",
      "Smart fallback: if bot can’t help, handoff to human",
    ],
  },
  {
    title: "Lead Management CRM (Built-in)",
    points: [
      "Every WhatsApp enquiry becomes a lead",
      "Pipeline stages (New → Contacted → Quoted → Won/Lost)",
      "Follow-up reminders so you close faster",
    ],
  },
  {
    title: "WhatsApp Store / Catalog Selling",
    points: [
      "Share products/services quickly",
      "Guide users to bestsellers, bundles, add-ons",
      "Works great for ecommerce + local shops",
    ],
  },
  {
    title: "Order Management + Delivery Setup",
    points: [
      "Order status tracking (new → packed → out for delivery → delivered)",
      "Location-based ordering: accept orders only inside your service area",
      "Delivery charges by zone/radius (perfect for local delivery businesses)",
    ],
  },
  {
    title: "Broadcasts & Retargeting",
    points: [
      "Bring customers back with offers and reminders (with proper consent/opt-ins)",
      "Audience segmentation (new leads, repeat buyers, inactive customers)",
    ],
  },
];

const openDemo = () => window.open("https://dashboard.chatb.app/", "_blank");

export default function WhatsAppAutomation() {
  const [templatesCarouselApi, setTemplatesCarouselApi] = React.useState<CarouselApi>();

  React.useEffect(() => {
    if (!templatesCarouselApi) {
      return;
    }

    const autoScroll = window.setInterval(() => {
      templatesCarouselApi.scrollNext();
    }, 2800);

    return () => window.clearInterval(autoScroll);
  }, [templatesCarouselApi]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src={heroImg} alt="WhatsApp automation" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl text-white">
            <p className="text-primary font-semibold mb-3">WhatsApp Automation</p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
              Convert chats into sales, support, and repeat customers — automatically.
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              With Chatb, you can automate conversations on WhatsApp using compliant messaging workflows: capture leads,
              answer FAQs, send order updates, run retargeting campaigns, and route chats to your team—without losing
              the personal touch. Built on the WhatsApp Business Platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="pulse-glow px-8 text-base" onClick={openDemo}>
                Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="px-8 text-base border-white text-white hover:bg-white/10" onClick={openDemo}>
                Start Free
                onClick={() => window.open('https://dashboard.chatb.app/', '_blank')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-primary font-semibold mb-3">WhatsApp Templates</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Template types you can automate</h2>
            <p className="text-muted-foreground">
              Verification messages, carousel cards, product updates, invoices, and quick reply templates.
            </p>
          </div>

          <Carousel
            opts={{ align: "start", loop: true }}
            setApi={setTemplatesCarouselApi}
            className="w-full max-w-7xl mx-auto px-3 md:px-4"
          >
            <CarouselContent>
              {whatsappTemplateSlides.map((template) => (
                <CarouselItem key={template.type} className="md:basis-1/2 lg:basis-1/4">
                  <div className="glass-card h-full p-3">
                    <div className="rounded-[26px] border border-border/70 bg-background/80 p-3 h-full min-h-[420px] flex flex-col">
                      <div className="rounded-2xl border border-border/60 bg-card/80 px-3 py-2 mb-3">
                        <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-2">
                          <span>9:41</span>
                          <span className="text-primary font-semibold">{template.type}</span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-xs text-primary font-semibold">
                              {template.business.charAt(0)}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold truncate">{template.business}</p>
                              <p className="text-xs text-primary">Online</p>
                            </div>
                          </div>
                          <span className="text-[10px] uppercase tracking-wide rounded-full border border-primary/40 bg-primary/10 text-primary px-2 py-1">
                            {template.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1 space-y-3">
                        <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-border/60 bg-background/70 px-3 py-2.5 text-sm text-foreground">
                          {template.customer}
                        </div>

                        <div className="max-w-[92%] ml-auto rounded-2xl rounded-tr-md border border-primary/50 bg-primary/10 px-3 py-3 text-sm text-foreground">
                          <p className="text-primary font-semibold mb-1">{template.type}</p>
                          <p className="text-muted-foreground">{template.preview}</p>
                          <div className="mt-2 rounded-lg border border-primary/40 bg-background/40 px-2.5 py-1.5 text-xs text-primary font-medium">
                            {template.action}
                          </div>
                        </div>

                        <div className="max-w-[78%] rounded-2xl rounded-tl-md border border-border/60 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                          Sent via approved WhatsApp template
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-border/50">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs">✓</div>
                          <div>
                            <p className="text-sm font-semibold">Template delivered</p>
                            <p className="text-xs text-muted-foreground">Status updated just now</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 border-border/70 bg-background/90 hover:bg-accent" />
            <CarouselNext className="right-0 border-border/70 bg-background/90 hover:bg-accent" />
          </Carousel>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-8 items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-5">
              Turn WhatsApp into your sales + support + order system.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Customers already message you on WhatsApp. Chatb helps you automate replies, capture leads, manage
              orders, send updates, and route chats to your team—so you scale without missing messages.
            </p>
          </div>

          <div className="glass-card p-3">
            <Image
              src={chatbWhatsappImg}
              alt="People using Chatb on WhatsApp"
              width={chatbWhatsappImg.width}
              height={chatbWhatsappImg.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="w-full h-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">FAQ</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5 max-w-6xl mx-auto">
            {faqItems.map((item) => (
              <div key={item.question} className="glass-card p-6">
                <h3 className="text-lg font-semibold mb-2">{item.question}</h3>
                <p className="text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Who this is for</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whoThisIsFor.map((item) => (
              <div key={item.title} className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">What Chatb gives you for WhatsApp</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {whatsappWhatYouGet.map((item) => (
              <div key={item.title} className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-primary mt-[2px]">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="glass-card p-6 md:p-7 mt-5">
            <h3 className="text-xl font-semibold mb-3">Notifications & Message Templates Support</h3>
            <p className="text-muted-foreground mb-4">
              WhatsApp has a 24-hour customer service window: you can send free-form replies within 24 hours of the
              last customer message, but outside that window you must use approved message templates.
            </p>
            <p className="text-muted-foreground">Chatb helps you set up:</p>
            <ul className="space-y-2 text-muted-foreground mt-2">
              <li className="flex gap-2">
                <span className="text-primary mt-[2px]">•</span>
                <span>Templates for order updates, reminders, re-engagement, etc.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">How setup works</h2>
            <p className="text-muted-foreground">Simple 4-step setup</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {setupSteps.map((step, index) => (
              <div key={step} className="relative">
                <div className="glass-card p-5 h-full">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/50 text-primary font-semibold flex items-center justify-center mb-4">
                    {index + 1}
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{step}</p>
                </div>

                {index < setupSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-9 -right-3 w-6 h-[2px] bg-primary/40" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-8 items-start">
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
            <h2 className="text-3xl font-bold mb-5">Related solutions</h2>
            <div className="space-y-3">
              {[
                { href: "/local-business", label: "Local Business Automation" },
                { href: "/ecommerce", label: "Ecommerce Automation" },
                { href: "/delivery-business", label: "Delivery Business Automation" },
                { href: "/travel-and-tourism", label: "Travel & Tourism Messaging" },
                { href: "/unified-messaging", label: "Unified Messaging Platform" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl border border-border/60 p-4 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl border border-border/60 min-h-[440px] md:min-h-[520px]">
            <Image
              src={chatbWhatsappEndImg}
              alt="Chatb WhatsApp automation"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/20 to-background/65" />

            <div className="relative z-10 p-6 md:p-10 lg:p-12">
              <div className="grid md:grid-cols-2 gap-6 items-start">
                <div aria-hidden="true" />
                <div className="md:justify-self-end md:max-w-xl">
                  <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4 text-foreground">
                    Ready to automate WhatsApp the right way?
                  </h2>
                  <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                    Use Chatb to run WhatsApp sales, support, orders, delivery rules, and retargeting—with a team
                    inbox + CRM + chatbot builder.
                  </p>
                  <div className="mt-6">
                    <Button size="lg" className="pulse-glow px-8 text-base" onClick={openDemo}>
                      Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
