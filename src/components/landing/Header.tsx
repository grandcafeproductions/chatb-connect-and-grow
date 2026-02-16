import chatbLogo from "@/assets/chatb-logo-v2.png";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-border/30">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={chatbLogo} alt="ChatB" className="h-8 md:h-10" />
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">
            Features
          </a>
          <a href="#integrations" className="text-muted-foreground hover:text-primary transition-colors">
            Integrations
          </a>
          <a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">
            Pricing
          </a>
        </nav>

        <div className="flex items-center gap-4">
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
        </div>
      </div>
    </header>
  );
};

export default Header;
