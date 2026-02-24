import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { ReactNode } from "react";

type LegalSection = {
  title: string;
  content: ReactNode;
};

type LegalPageTemplateProps = {
  title: string;
  lastUpdated: string;
  description: string;
  intro?: ReactNode;
  sections: LegalSection[];
};

const LegalPageTemplate = ({ title, lastUpdated, description, intro, sections }: LegalPageTemplateProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-28 pb-20 relative overflow-hidden">
        <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <section className="container mx-auto px-6 max-w-5xl relative z-10">
          <div className="mb-12 rounded-3xl border border-border/60 bg-card/60 backdrop-blur-sm p-8 md:p-12 text-center">
            <p className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-4">
              Legal
            </p>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">{title}</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-3">{description}</p>
            <p className="text-xs text-muted-foreground/80">Last updated: {lastUpdated}</p>
          </div>

          <div className="space-y-5">
            {intro && (
              <section className="rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm p-6 md:p-8">
                <div className="text-muted-foreground leading-relaxed space-y-3">{intro}</div>
              </section>
            )}

            {sections.map((section, index) => (
              <section
                key={section.title}
                className="rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm p-6 md:p-8"
              >
                <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-3">
                  <span className="text-primary mr-2">{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                <div className="text-muted-foreground leading-relaxed space-y-3">{section.content}</div>
              </section>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LegalPageTemplate;
