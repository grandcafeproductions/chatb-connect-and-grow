import Link from "next/link";

const CHATB_LOGO_SRC = "/ChatB Business Chat Logo (1).png";

const Footer = ({ wide = false }: { wide?: boolean }) => {
  return (
    <footer className="py-14">
      <div className={wide ? "mx-auto w-full max-w-[1600px] px-6 md:pl-9 md:pr-0" : "container mx-auto px-6"}>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-6 md:gap-y-14 md:gap-x-8 mb-12">
          <div className="min-w-0 overflow-hidden">
            <img src={CHATB_LOGO_SRC} alt="ChatB" className="h-8 mb-4" />
            <p className="text-muted-foreground text-sm whitespace-pre-line break-words">
              Chatb is an all-in-one business platform for WhatsApp & Instagram automation, CRM, order and POS management, website builder, proposals, and digital marketing—built to help small businesses grow faster from mobile.
            </p>
          </div>
          
          <div className="min-w-0 overflow-hidden">
            <h4 className="font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground break-words">
              <li><a href="#" className="hover:text-primary transition-colors">WhatsApp Automation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Team Management</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Task Management</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Lead Management (CRM)</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Instagram Automation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Chatbot Builder</a></li>
            </ul>
          </div>

          <div className="min-w-0 overflow-hidden">
            <h4 className="font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground break-words">
              <li><a href="#" className="hover:text-primary transition-colors">Proposal Builder</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Order Management</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">POS System</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Website Builder</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Online Classroom</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Digital Marketing Tools</a></li>
            </ul>
          </div>
          
          <div className="min-w-0 overflow-hidden">
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground break-words">
              <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div className="min-w-0 overflow-hidden">
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground break-words">
              <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/eula" className="hover:text-primary transition-colors">EULA</Link></li>
              <li><Link href="/cancellation-policy" className="hover:text-primary transition-colors">Cancellation Policy</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
              <li><Link href="/platform-rules" className="hover:text-primary transition-colors">Platform Rules</Link></li>
              <li><Link href="/support" className="hover:text-primary transition-colors">Support</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              © 2025 ChatB. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/70 mt-1">
              A Product of <span className="font-semibold text-muted-foreground">GRANDCAFE PRODUCTIONS</span>
            </p>
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-2 text-xs sm:text-sm">
            <Link href="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="/eula" className="text-muted-foreground hover:text-primary transition-colors">
              EULA
            </Link>
            <Link href="/support" className="text-muted-foreground hover:text-primary transition-colors">
              Support
            </Link>
            <Link href="/cancellation-policy" className="text-muted-foreground hover:text-primary transition-colors">
              Cancellation Policy
            </Link>
            <Link href="/cookie-policy" className="text-muted-foreground hover:text-primary transition-colors">
              Cookie Policy
            </Link>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              @ChatBusiness
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
