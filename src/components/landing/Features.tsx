import { MessageSquare, Globe, Users, Zap, BarChart3, Shield } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Unified Messaging",
    description: "Connect WhatsApp, Instagram, website chat, and offline leads in one powerful dashboard."
  },
  {
    icon: Globe,
    title: "Instant Website",
    description: "Launch your business online in minutes with AI-powered website creation tools."
  },
  {
    icon: Users,
    title: "Smart CRM",
    description: "Track customers, manage leads, and build lasting relationships with intelligent CRM."
  },
  {
    icon: Zap,
    title: "AI Automation",
    description: "Automate responses, qualify leads, and close sales 24/7 with AI-powered chat."
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Real-time insights into customer behavior, sales performance, and team productivity."
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance to keep your business data safe and secure."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-4">Powerful Features</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need to grow your business
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From customer conversations to sales automation, ChatB provides all the tools SMEs need to thrive in the digital economy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
