import DecorativeSwirls from "./decorativeSwirls";
import HeroContent from "./heroContent";
import LightningEffects from "./lightningEffects";
import Navbar from "./navbar";
import PhoneMockup from "./phoneMockup";
import SpeedConnectAnimations from "./speedConnectAnimations";
import "./landing-styles.css";

export default function LandingPage() {
  return (
    <div className="fixed inset-0 bg-background overflow-hidden landing-page">
      {/* Decorative background swirls */}
      <DecorativeSwirls />

      {/* Lightning speed effects */}
      <LightningEffects />
      
      {/* Speed and connection animations */}
      <SpeedConnectAnimations />

      {/* Navigation */}
      <Navbar />

      {/* Main hero section */}
      <main className="h-full flex items-center justify-center px-6 pt-16">
        <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          {/* Left: Phone mockup */}
          <div className="hidden lg:block flex-shrink-0">
            <PhoneMockup />
          </div>

          {/* Center: Hero content */}
          <div className="flex-1 flex justify-center">
            <HeroContent />
          </div>

          {/* Right: Second phone mockup (hidden on smaller screens) */}
          <div className="hidden xl:block flex-shrink-0 opacity-60">
            <div className="transform scale-75">
              <PhoneMockup />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom social media tag */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <p className="text-muted-foreground text-sm">@ChatBusiness</p>
      </div>
    </div>
  );
}