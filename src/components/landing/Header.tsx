const CHATB_LOGO_SRC = "/assets/chatb-logo-v2.png";
// import { Button } from "@/components/ui/button";
import {
  MessageSquareText,
  Users,
  ClipboardCheck,
  UserRoundSearch,
  CalendarCheck,
  Bot,
  FileText,
  ShoppingCart,
  Receipt,
  BookOpen,
  Building2,
  Video,
  Sparkles,
  Store,
  Globe,
  GraduationCap,
  Megaphone,
} from "lucide-react";

const featureMenuItems = [
  { label: "WhatsApp Automation", href: "/whatsapp-automation", icon: MessageSquareText },
  { label: "Team Management", icon: Users },
  { label: "Task Management", icon: ClipboardCheck },
  { label: "Lead Management (CRM)", icon: UserRoundSearch },
  { label: "Instagram Automation", href: "/instagram-automation", icon: MessageSquareText },
  { label: "Chatbot Builder", icon: Bot },
  { label: "Proposal Builder", icon: FileText },
  { label: "Order Management", icon: ShoppingCart },
  { label: "invoice manager", icon: Receipt },
  { label: "Catalogues", icon: BookOpen },
  { label: "Business Profile", icon: Building2 },
  { label: "Virtual meet", icon: Video },
  { label: "Ai Product image generator", icon: Sparkles },
  { label: "Attendance Overview", href: "/attendance-overview", icon: CalendarCheck },
  { label: "POS System", icon: Store },
  { label: "Website Builder", icon: Globe },
  { label: "Online Classroom", icon: GraduationCap },
  { label: "Digital Marketing Tools", icon: Megaphone },
];

const integrationMenuItems = [
  { label: "Whatsapp", href: "/whatsapp-automation" },
  { label: "Instagram", href: "/instagram-automation" },
  { label: "Website" },
  { label: "Business Profile" },
];

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-border/30">
      <div className="container mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center">
        <a href="/" className="flex items-center gap-2" aria-label="Go to home page">
          <img src={CHATB_LOGO_SRC} alt="ChatB" className="h-7 md:h-10" />
        </a>

        <div className="ml-auto flex items-center gap-2 md:gap-8">
          <nav className="hidden md:flex items-center gap-8">
            <div className="relative group">
              <span className="cursor-default text-muted-foreground hover:text-primary transition-colors select-none">
                Features
              </span>

              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[920px] rounded-2xl border border-primary/20 bg-background/95 backdrop-blur-md shadow-xl p-4 opacity-0 invisible translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 z-50">
                <div className="grid grid-cols-3 gap-3">
                  {featureMenuItems.map((item) =>
                    item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        className="group/item block rounded-xl border border-border/70 bg-card/50 px-4 py-3.5 text-base text-foreground hover:border-primary/40 hover:bg-primary/10 transition-all"
                      >
                        <span className="flex items-start gap-2">
                          <item.icon className="w-5 h-5 mt-0.5 text-primary" />
                          <span className="block leading-tight">{item.label}</span>
                        </span>
                      </a>
                    ) : (
                      <button
                        key={item.label}
                        type="button"
                        className="group/item w-full text-left rounded-xl border border-border/70 bg-card/50 px-4 py-3.5 text-base text-foreground hover:border-primary/40 hover:bg-primary/10 transition-all"
                      >
                        <span className="flex items-start gap-2">
                          <item.icon className="w-5 h-5 mt-0.5 text-primary" />
                          <span className="block leading-tight">{item.label}</span>
                        </span>
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="relative group">
              <span className="cursor-default text-muted-foreground hover:text-primary transition-colors select-none">
                Integrations
              </span>

              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[420px] rounded-2xl border border-primary/20 bg-background/95 backdrop-blur-md shadow-xl p-4 opacity-0 invisible translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 z-50">
                <div className="grid grid-cols-2 gap-3">
                  {integrationMenuItems.map((item) =>
                    item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block w-full text-left rounded-xl border border-border/70 bg-card/50 px-4 py-3.5 text-base text-foreground hover:border-primary/40 hover:bg-primary/10 transition-all"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <button
                        key={item.label}
                        type="button"
                        className="w-full text-left rounded-xl border border-border/70 bg-card/50 px-4 py-3.5 text-base text-foreground hover:border-primary/40 hover:bg-primary/10 transition-all"
                      >
                        {item.label}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>

           
            {/* Only one Pricing link, now points to /pricing */}
            <a href="/pricing" className="text-muted-foreground hover:text-primary transition-colors">
              Pricing
            </a>
            <a href="/partner" className="text-muted-foreground hover:text-primary transition-colors">
              Partner with us
            </a>
            
          </nav>

<div className="flex items-center gap-2 sm:gap-3 md:gap-4">
  <a
    href="https://dashboard.chatb.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="hidden sm:inline-flex items-center justify-center rounded-md px-3 md:px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
  >
    Login
  </a>

  <a
    href="https://dashboard.chatb.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center rounded-md px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium pulse-glow whitespace-nowrap"
  >
    Get Started
  </a>
</div>

          {/* <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              className="text-foreground hover:text-primary"
              onClick={() => window.open("https://dashboard.chatb.app/", "_blank")}
            >
              Login
            </Button>
            <Button
              className="pulse-glow"
              onClick={() => window.open("https://dashboard.chatb.app/", "_blank")}
            >
              Get Started
            </Button>
          </div> */}
        </div>
      </div>
    </header>
  );
};

export default Header;
