import { 
  Plane, 
  UtensilsCrossed, 
  ShoppingCart, 
  Store, 
  Truck, 
  Megaphone, 
  PanelTop, 
  GraduationCap, 
  Sofa, 
  HardHat, 
  Car, 
  Key, 
  Instagram, 
  Sparkles 
} from "lucide-react";

const industries = [
  {
    icon: Plane,
    title: "Travel & Tourism",
    description: "Engage travelers with instant booking confirmations and personalized trip recommendations."
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    description: "Handle reservations, menu inquiries, and delivery orders seamlessly across channels."
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Automate order updates, returns, and product recommendations 24/7."
  },
  {
    icon: Store,
    title: "Offline Stores",
    description: "Bridge online inquiries with in-store experiences for unified customer journeys."
  },
  {
    icon: Truck,
    title: "Delivery Business",
    description: "Real-time tracking updates and instant customer support for logistics."
  },
  {
    icon: Megaphone,
    title: "Advertising Agencies",
    description: "Manage client communications and campaign updates from one dashboard."
  },
  {
    icon: PanelTop,
    title: "Billboard Renting",
    description: "Streamline booking inquiries and availability checks for outdoor advertising."
  },
  {
    icon: GraduationCap,
    title: "Institutions",
    description: "Handle admissions, student queries, and parent communications efficiently."
  },
  {
    icon: Sofa,
    title: "Interior Designing",
    description: "Showcase portfolios and manage project consultations with ease."
  },
  {
    icon: HardHat,
    title: "Construction",
    description: "Coordinate with clients, vendors, and teams for project updates."
  },
  {
    icon: Car,
    title: "Car Service Centers",
    description: "Appointment booking, service updates, and follow-up reminders automated."
  },
  {
    icon: Key,
    title: "Rental Business",
    description: "Property inquiries, bookings, and tenant communications simplified."
  },
  {
    icon: Instagram,
    title: "Instagram Business",
    description: "Convert DM inquiries into sales with automated responses and catalogs."
  },
  {
    icon: Sparkles,
    title: "Salons & Spa",
    description: "Appointment scheduling, service menus, and loyalty programs in one place."
  }
];

const Industries = () => {
  // Duplicate for seamless infinite scroll
  const duplicatedIndustries = [...industries, ...industries];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <div className="text-center">
          <p className="text-primary font-medium mb-4">Versatile Solutions</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Industries We Connect
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From restaurants to real estate, ChatB empowers businesses across every sector to deliver exceptional customer experiences.
          </p>
        </div>
      </div>

      {/* Auto-scrolling carousel */}
      <div className="relative">
        {/* Gradient overlays for smooth edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        
        {/* Scrolling container */}
        <div className="flex animate-scroll hover:pause-animation">
          {duplicatedIndustries.map((industry, index) => (
            <div
              key={`${industry.title}-${index}`}
              className="flex-shrink-0 w-[300px] mx-3"
            >
              <div className="glass-card p-6 h-full hover:border-primary/50 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <industry.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{industry.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
