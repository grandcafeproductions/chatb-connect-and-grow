"use client";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import {
  MessageCircle,
  Instagram,
  Globe,
  Mail,
  Smartphone,
  Store,
  Inbox,
  Bot,
  BarChart3,
  Users,
  Zap,
  Shield,
  ArrowRight,
  Check,
} from "lucide-react";
import chatbIcon from "@/assets/chatb-icon-v2.png";

const channels = [
  { icon: MessageCircle, name: "WhatsApp", desc: "Engage customers on the world's most popular messaging app with automated replies and rich media." },
  { icon: Instagram, name: "Instagram DM", desc: "Convert followers into customers by responding to DMs, story replies, and comments instantly." },
  { icon: Globe, name: "Website Chat", desc: "Embed a live chat widget on your site to capture leads and support visitors in real-time." },
  { icon: Mail, name: "Email", desc: "Manage email conversations alongside chats for a complete view of every customer interaction." },
  { icon: Smartphone, name: "Mobile App", desc: "In-app messaging SDK lets you reach users inside your own mobile application seamlessly." },
  { icon: Store, name: "In-Store", desc: "Bridge offline and online with QR-based chat, enabling in-store customers to message you directly." },
];

const features = [
  {
    icon: Inbox,
    title: "Unified Inbox",
    description: "Every message from every channel lands in one smart inbox. No more switching between apps or missing conversations.",
  },
  {
    icon: Bot,
    title: "AI-Powered Routing",
    description: "Automatically assign conversations to the right team member based on topic, language, sentiment, or priority.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Track response times, resolution rates, customer satisfaction, and team performance across all channels.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Internal notes, mentions, and shared conversation history keep your team aligned on every customer issue.",
  },
  {
    icon: Zap,
    title: "Automation Workflows",
    description: "Set up auto-replies, drip sequences, and trigger-based actions to handle repetitive tasks at scale.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "End-to-end encryption, role-based access, audit logs, and GDPR compliance built into every conversation.",
  },
];

const benefits = [
  "Reduce response time by 80%",
  "Increase customer satisfaction by 3x",
  "Handle 10x more conversations",
  "Zero messages lost across channels",
  "One dashboard for your entire team",
  "Seamless handoff between AI and agents",
];

const UnifiedMessaging = () => {
  const handleGetStarted = () => {
    window.open("https://dashboard.chatb.app/", "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/8 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8">
              <MessageCircle className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Unified Messaging System</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Every conversation.{" "}
              <span className="text-primary glow-text">One platform.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Connect WhatsApp, Instagram, Email, Web Chat, and more into a single intelligent inbox.
              Never miss a message, never lose a lead.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6" onClick={handleGetStarted}>
                Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6" onClick={handleGetStarted}>
                Book a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Channel Cards */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4">Supported Channels</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet your customers where they are
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Connect all your communication channels in minutes. Every message flows into one unified inbox.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {channels.map((channel) => (
              <div key={channel.name} className="glass-card p-6 group hover:border-primary/40 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-colors">
                  <channel.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{channel.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{channel.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              From chaos to clarity in 3 steps
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Connect Channels", desc: "Link WhatsApp, Instagram, Email and more in just a few clicks. No coding required." },
              { step: "02", title: "Unify & Automate", desc: "All messages flow into one inbox. Set up AI routing, auto-replies, and smart workflows." },
              { step: "03", title: "Engage & Grow", desc: "Respond faster, close more deals, and delight customers with seamless conversations." },
            ].map((item) => (
              <div key={item.step} className="text-center relative">
                <div className="text-6xl font-bold text-primary/10 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4">Powerful Features</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to manage conversations
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature) => (
              <div key={feature.title} className="glass-card p-6 group hover:border-primary/40 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <p className="text-primary font-medium mb-4">Why ChatB?</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                Results that speak for themselves
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
                <div className="relative w-56 h-56 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-primary/40 flex items-center justify-center pulse-glow">
                  <img src={typeof chatbIcon === "string" ? chatbIcon : chatbIcon.src} alt="ChatB" className="w-28 h-28 object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="glass-card max-w-3xl mx-auto p-12 text-center border-primary/30">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to unify your messaging?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join thousands of businesses using ChatB to deliver seamless customer experiences across every channel.
            </p>
            <Button size="lg" className="text-lg px-8 py-6" onClick={handleGetStarted}>
              Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default UnifiedMessaging;
