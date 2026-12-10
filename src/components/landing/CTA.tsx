import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import homeEndImg from "@/assets/home_end.avif";

const CTA = () => {
  return (
    <section className="py-12 relative">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-card/80 via-card/60 to-background/60 p-8 md:p-12">
          <div className="absolute -top-16 -left-10 w-64 h-64 rounded-full bg-primary/15 blur-3xl" />
          <div className="absolute -bottom-20 right-0 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
            <div className="text-left max-w-xl">
              <p className="text-xs uppercase tracking-[0.3em] text-primary/80 mb-4">
                Ready to transform
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Ready to transform your business?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of businesses already using ChatB to connect with customers and grow faster.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="pulse-glow text-lg px-8 group"
                  onClick={() => window.open('https://dashboard.chatb.app/', '_blank')}
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10 text-lg px-8">
                  Schedule Demo
                </Button>
              </div>

              <p className="text-sm text-muted-foreground mt-6">
                No credit card required • 14-day free trial • Cancel anytime
              </p>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/50 shadow-lg floating">
                <img
                  src={homeEndImg.src}
                  alt="ChatB dashboard preview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
