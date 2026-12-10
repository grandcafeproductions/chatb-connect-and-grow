import { MessageCircle, Instagram, Globe, Store, Smartphone, Mail } from "lucide-react";

const CHATB_ICON_SRC = "/assets/chatb-icon-v2.png";

const channels = [
  { icon: MessageCircle, name: "WhatsApp", color: "bg-green-500/20 text-green-400", borderColor: "border-green-500/50" },
  { icon: Instagram, name: "Instagram", color: "bg-pink-500/20 text-pink-400", borderColor: "border-pink-500/50" },
  { icon: Globe, name: "Website", color: "bg-blue-500/20 text-blue-400", borderColor: "border-blue-500/50" },
  { icon: Store, name: "In-Store", color: "bg-orange-500/20 text-orange-400", borderColor: "border-orange-500/50" },
  { icon: Smartphone, name: "Mobile App", color: "bg-purple-500/20 text-purple-400", borderColor: "border-purple-500/50" },
  { icon: Mail, name: "Email", color: "bg-red-500/20 text-red-400", borderColor: "border-red-500/50" },
];

const Integrations = () => {
  // Calculate positions for channels in a circle
  const getChannelPosition = (index: number, total: number, radius: number) => {
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2; // Start from top
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    return { x, y, angle };
  };

  return (
    <section id="integrations" className="py-12 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] md:w-[600px] md:h-[600px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-left mb-16">
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 lg:hidden">
            {channels.map((channel) => (
              <div
                key={channel.name}
                className={`rounded-xl ${channel.color} border ${channel.borderColor} p-3 flex items-center gap-2 backdrop-blur-sm`}
              >
                <channel.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{channel.name}</span>
              </div>
            ))}
          </div>

          {/* Hub and Spoke Design */}
          <div className="hidden lg:block relative max-w-lg aspect-square scale-90 origin-center">
            {/* Connecting lines from channels to center */}
            <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(168 70% 50% / 0.1)" />
                  <stop offset="50%" stopColor="hsl(168 70% 50% / 0.5)" />
                  <stop offset="100%" stopColor="hsl(168 70% 50% / 0.1)" />
                </linearGradient>
              </defs>
              {channels.map((_, index) => {
                const { x, y } = getChannelPosition(index, channels.length, 42);
                return (
                  <g key={index}>
                    {/* Static line */}
                    <line
                      x1="50%"
                      y1="50%"
                      x2={`${50 + x}%`}
                      y2={`${50 + y}%`}
                      stroke="hsl(168 70% 50% / 0.2)"
                      strokeWidth="2"
                    />
                    {/* Animated particle moving toward center */}
                    <circle r="4" fill="hsl(168 70% 60%)">
                      <animateMotion
                        dur={`${2 + index * 0.3}s`}
                        repeatCount="indefinite"
                        path={`M${(50 + x) * 5.12},${(50 + y) * 5.12} L256,256`}
                      />
                      <animate
                        attributeName="opacity"
                        values="0;1;1;0"
                        dur={`${2 + index * 0.3}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                );
              })}
            </svg>

            {/* Center Hub */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative">
                {/* Outer glow ring */}
                <div className="absolute inset-0 w-28 h-28 md:w-32 md:h-32 rounded-full bg-primary/20 animate-pulse" />
                {/* Middle ring */}
                <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary/40 to-primary/20 border-2 border-primary/50 flex items-center justify-center pulse-glow">
                  {/* Inner hub */}
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/30">
                    <img src={CHATB_ICON_SRC} alt="ChatB" className="w-12 h-12 md:w-14 md:h-14 object-contain" />
                  </div>
                </div>
              </div>
            </div>

            {/* Channel nodes positioned in a circle */}
            {channels.map((channel, index) => {
              const { x, y } = getChannelPosition(index, channels.length, 42);
              return (
                <div
                  key={channel.name}
                  className="absolute z-10 group"
                  style={{
                    left: `${50 + x}%`,
                    top: `${50 + y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-14 h-14 md:w-18 md:h-18 rounded-2xl ${channel.color} border ${channel.borderColor} flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg backdrop-blur-sm`}>
                      <channel.icon className="w-7 h-7 md:w-9 md:h-9" />
                    </div>
                    <span className="text-xs md:text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap">
                      {channel.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="max-w-xl">
            <h3 className="text-2xl md:text-3xl font-semibold mb-6">
              One inbox for every conversation
            </h3>
            <p className="text-muted-foreground mb-6">
              Unified communication and automation platform that helps businesses manage, automate, and scale customer conversations across multiple channels — from a single intelligent dashboard.
            </p>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <span>API Integration for WhatsApp and Instagram</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <span>Website customer communication</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <span>Email organizer</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <span>Internal platform communication</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Integrations;
