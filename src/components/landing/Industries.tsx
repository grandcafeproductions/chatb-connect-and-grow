import travelImg from "@/assets/industries/travel-tourism.jpg";
import restaurantsImg from "@/assets/industries/restaurants.jpg";
import ecommerceImg from "@/assets/industries/ecommerce.jpg";
import offlineStoreImg from "@/assets/industries/offline-store.jpg";
import deliveryImg from "@/assets/industries/delivery.jpg";
import advertisingImg from "@/assets/industries/advertising.jpg";
import billboardImg from "@/assets/industries/billboard.jpg";
import institutionsImg from "@/assets/industries/institutions.jpg";
import interiorImg from "@/assets/industries/interior.jpg";
import constructionImg from "@/assets/industries/construction.jpg";
import carServiceImg from "@/assets/industries/car-service.jpg";
import rentalImg from "@/assets/industries/rental.jpg";
import instagramImg from "@/assets/industries/instagram.jpg";
import salonSpaImg from "@/assets/industries/salon-spa.jpg";

const industries = [
  {
    image: travelImg,
    title: "Travel & Tourism",
    description: "Engage travelers with instant booking confirmations and personalized trip recommendations."
  },
  {
    image: restaurantsImg,
    title: "Restaurants",
    description: "Handle reservations, menu inquiries, and delivery orders seamlessly across channels."
  },
  {
    image: ecommerceImg,
    title: "E-commerce",
    description: "Automate order updates, returns, and product recommendations 24/7."
  },
  {
    image: offlineStoreImg,
    title: "Offline Stores",
    description: "Bridge online inquiries with in-store experiences for unified customer journeys."
  },
  {
    image: deliveryImg,
    title: "Delivery Business",
    description: "Real-time tracking updates and instant customer support for logistics."
  },
  {
    image: advertisingImg,
    title: "Advertising Agencies",
    description: "Manage client communications and campaign updates from one dashboard."
  },
  {
    image: billboardImg,
    title: "Billboard Renting",
    description: "Streamline booking inquiries and availability checks for outdoor advertising."
  },
  {
    image: institutionsImg,
    title: "Institutions",
    description: "Handle admissions, student queries, and parent communications efficiently."
  },
  {
    image: interiorImg,
    title: "Interior Designing",
    description: "Showcase portfolios and manage project consultations with ease."
  },
  {
    image: constructionImg,
    title: "Construction",
    description: "Coordinate with clients, vendors, and teams for project updates."
  },
  {
    image: carServiceImg,
    title: "Car Service Centers",
    description: "Appointment booking, service updates, and follow-up reminders automated."
  },
  {
    image: rentalImg,
    title: "Rental Business",
    description: "Property inquiries, bookings, and tenant communications simplified."
  },
  {
    image: instagramImg,
    title: "Instagram Business",
    description: "Convert DM inquiries into sales with automated responses and catalogs."
  },
  {
    image: salonSpaImg,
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
              <div className="glass-card overflow-hidden hover:border-primary/50 transition-all duration-300 group">
                {/* Image container */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={industry.image} 
                    alt={industry.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                </div>
                
                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2">{industry.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
