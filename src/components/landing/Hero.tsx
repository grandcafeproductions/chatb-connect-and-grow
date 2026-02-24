import { Button } from "@/components/ui/button";
import ChatMockup from "./ChatMockup";
import DataTransferEffect from "./DataTransferEffect";
import chatbIcon from "@/assets/chatb-icon.png";

const Hero = () => {
  const bannerItems = [
    "Host Website",
    "Publish with GitHub",
    "1:1 & Group Business Chat",
    "Project-Based Team Channels",
    "Task Creation",
    "Project Management",
    "Lead Management",
    "Activity Timeline",
    "Role-Based Access",
    "API Integrations",
    "Custom Proposal Builder",
    "Build Catalogue",
    "Build Website",
    "Invoice Manager",
    "Chatbot Builder",
    "WhatsApp Campaign",
  ];

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <DataTransferEffect />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left content */}
          <div className="text-left max-w-2xl">
            <p className="text-primary font-medium mb-4 opacity-0 animate-fade-in-up">
              Connect instantly with any business
            </p>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 opacity-0 animate-fade-in-up animation-delay-200">
              <span className="text-foreground">Chat with </span>
              <span className="text-primary glow-text">Business</span>
              <br />
              <span className="text-foreground">the </span>
              <span className="text-primary glow-text">smart</span>
              <span className="text-foreground"> way</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 opacity-0 animate-fade-in-up animation-delay-400">
              One app to connect with all your favorite businesses. Get support, make orders, and stay updated.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-start items-start opacity-0 animate-fade-in-up animation-delay-600">
              <Button
                size="lg"
                className="pulse-glow text-lg px-8"
                onClick={() => window.open('https://dashboard.chatb.app/', '_blank')}
              >
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10 text-lg px-8">
                Watch Demo
              </Button>
            </div>

            {/* Social proof */}
            <div className="flex items-center justify-start gap-4 mt-12 opacity-0 animate-fade-in-up animation-delay-800">
              <div className="flex -space-x-2">
                {['A', 'B', 'C', 'D'].map((letter, i) => (
                  <div
                    key={letter}
                    className="w-8 h-8 rounded-full bg-primary/80 flex items-center justify-center text-primary-foreground font-bold text-sm border-2 border-background"
                    style={{ zIndex: 4 - i }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="text-primary font-semibold">10k+</span> businesses connected
              </p>
            </div>
          </div>

          {/* Right chat mockups - hidden on mobile */}
          <div className="hidden lg:flex flex-row gap-6 opacity-0 animate-fade-in-up animation-delay-600">
            <ChatMockup side="right" variant="cleaning" />
            <ChatMockup side="right" variant="fashion" />
          </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      <div className="relative z-10">
        <div className="overflow-hidden border-y border-border/40 bg-background/70 backdrop-blur">
          <div className="flex w-max animate-scroll items-center gap-8 py-3">
            <div className="flex items-center gap-8 pr-8">
              {bannerItems.map((item) => (
                <span
                  key={item}
                  className="text-xs md:text-sm font-medium uppercase tracking-widest text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-8 pr-8" aria-hidden="true">
              {bannerItems.map((item) => (
                <span
                  key={`${item}-duplicate`}
                  className="text-xs md:text-sm font-medium uppercase tracking-widest text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
