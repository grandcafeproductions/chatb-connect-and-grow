import { MessageCircle, Instagram, Globe, Store, Smartphone, Mail } from "lucide-react";

const channels = [
  { icon: MessageCircle, name: "WhatsApp", color: "bg-green-500/20 text-green-400" },
  { icon: Instagram, name: "Instagram", color: "bg-pink-500/20 text-pink-400" },
  { icon: Globe, name: "Website", color: "bg-blue-500/20 text-blue-400" },
  { icon: Store, name: "In-Store", color: "bg-orange-500/20 text-orange-400" },
  { icon: Smartphone, name: "Mobile App", color: "bg-purple-500/20 text-purple-400" },
  { icon: Mail, name: "Email", color: "bg-red-500/20 text-red-400" },
];

const Integrations = () => {
  return (
    <section id="integrations" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-4">All Channels, One Platform</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Connect every customer touchpoint
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Unify conversations from every channel into one intelligent inbox. Never miss a lead again.
          </p>
        </div>

        {/* Channel grid with connecting lines */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-primary/30 flex items-center justify-center z-10 pulse-glow">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">B</span>
            </div>
          </div>

          {/* Channels in a grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 md:gap-8">
            {channels.map((channel) => (
              <div
                key={channel.name}
                className="flex flex-col items-center gap-3 group"
              >
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl ${channel.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                  <channel.icon className="w-8 h-8 md:w-10 md:h-10" />
                </div>
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {channel.name}
                </span>
              </div>
            ))}
          </div>

          {/* Data flow animation lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line
                key={i}
                x1="50%"
                y1="50%"
                x2={`${20 + (i % 3) * 30}%`}
                y2={i < 3 ? "15%" : "85%"}
                stroke="hsl(168 70% 50% / 0.3)"
                strokeWidth="1"
                strokeDasharray="5,5"
                className="animate-pulse"
              />
            ))}
          </svg>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {[
            { value: "10k+", label: "Businesses" },
            { value: "1M+", label: "Messages/day" },
            { value: "99.9%", label: "Uptime" },
            { value: "<1s", label: "Response time" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary glow-text">{stat.value}</p>
              <p className="text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Integrations;
