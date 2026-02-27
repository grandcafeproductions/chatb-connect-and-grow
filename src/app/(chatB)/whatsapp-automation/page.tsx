import type { Metadata } from "next";
import WhatsAppAutomation from "@/site-pages/WhatsAppAutomation";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chatb.app";
const pageUrl = `${siteUrl}/whatsapp-automation`;
const ogImage = `${siteUrl}/whatsapp-automation-hero.jpg?v=20260222`;

export const metadata: Metadata = {
  title: "WhatsApp Automation for Sales, Support & Retention",
  description:
    "Automate WhatsApp workflows with Chatb: lead capture, chatbot flows, order updates, retargeting campaigns, team inbox, integrations, and compliance-first messaging.",
  keywords: [
    "whatsapp automation",
    "whatsapp business automation",
    "whatsapp chatbot",
    "whatsapp crm",
    "whatsapp order management",
    "whatsapp retargeting",
  ],
  alternates: {
    canonical: "/whatsapp-automation",
  },
  openGraph: {
    title: "WhatsApp Automation for Sales, Support & Retention",
    description:
      "Automate WhatsApp workflows with Chatb: lead capture, chatbot flows, order updates, retargeting campaigns, team inbox, integrations, and compliance-first messaging.",
    url: pageUrl,
    siteName: "ChatB",
    type: "website",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Chatb WhatsApp Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsApp Automation for Sales, Support & Retention",
    description:
      "Automate WhatsApp workflows with Chatb: lead capture, chatbot flows, order updates, retargeting campaigns, team inbox, integrations, and compliance-first messaging.",
    images: [ogImage],
  },
};

export default function WhatsAppAutomationPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "WhatsApp Automation by Chatb",
        serviceType: "WhatsApp sales, support, and order automation",
        provider: {
          "@type": "Organization",
          name: "ChatB",
          url: siteUrl,
        },
        areaServed: "Worldwide",
        url: pageUrl,
        description:
          "Chatb helps businesses automate WhatsApp messaging, team inbox workflows, CRM lead capture, order updates, delivery coordination, and retargeting campaigns.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can Chatb automate WhatsApp replies and handoff to humans?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Chatb supports no-code chatbot flows, FAQ automation, and smart human handoff when the bot cannot resolve a query.",
            },
          },
          {
            "@type": "Question",
            name: "Can Chatb manage WhatsApp leads in a CRM pipeline?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Every WhatsApp enquiry can be captured as a lead and tracked across pipeline stages such as New, Contacted, Quoted, and Won or Lost.",
            },
          },
          {
            "@type": "Question",
            name: "Does Chatb support order updates and delivery workflows on WhatsApp?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Chatb supports order status updates, delivery setup, and location-based order handling for local delivery operations.",
            },
          },
          {
            "@type": "Question",
            name: "When are approved WhatsApp templates required?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Outside WhatsApp's 24-hour customer service window, approved message templates are required. Chatb helps teams set up and manage these templates.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <WhatsAppAutomation />
    </>
  );
}
