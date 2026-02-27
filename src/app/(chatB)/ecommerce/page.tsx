import type { Metadata } from "next";
import Ecommerce from "@/site-pages/Ecommerce";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chatb.app";
const pageUrl = `${siteUrl}/ecommerce`;
const ogImage = `${siteUrl}/favicon.ico?v=20260222`;

export const metadata: Metadata = {
  title: "eCommerce Management Platform",
  description:
    "Manage ecommerce orders, shipping rules, WhatsApp catalog, chatbot automation, CRM, and retargeting with ChatB.",
  keywords: [
    "ecommerce management platform",
    "whatsapp ecommerce",
    "ecommerce crm",
    "catalog selling",
    "ecommerce retargeting",
    "order and shipping management",
  ],
  alternates: {
    canonical: "/ecommerce",
  },
  openGraph: {
    title: "eCommerce Management Platform",
    description:
      "Manage ecommerce orders, shipping rules, WhatsApp catalog, chatbot automation, CRM, and retargeting with ChatB.",
    url: pageUrl,
    siteName: "ChatB",
    type: "website",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Chatb eCommerce management platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Management Platform",
    description:
      "Manage ecommerce orders, shipping rules, WhatsApp catalog, chatbot automation, CRM, and retargeting with ChatB.",
    images: [ogImage],
  },
};

export default function EcommercePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "eCommerce Management Platform by Chatb",
        serviceType: "eCommerce operations, CRM, automation, and retargeting",
        provider: {
          "@type": "Organization",
          name: "ChatB",
          url: siteUrl,
        },
        areaServed: "Worldwide",
        url: pageUrl,
        description:
          "Chatb helps ecommerce teams manage orders, shipping rules, WhatsApp catalog selling, chatbot automation, team workflows, and customer retention campaigns.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can I restrict orders by service area (pincode/radius/zone)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Chatb supports location-based ordering and delivery and shipping settings so you accept only deliverable orders.",
            },
          },
          {
            "@type": "Question",
            name: "Can I sell on WhatsApp?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. You can build a WhatsApp-style store and catalog and share products quickly.",
            },
          },
          {
            "@type": "Question",
            name: "Is Chatb only for ecommerce?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Chatb supports many local businesses, but this page is optimized for ecommerce workflows including orders, shipping, retargeting, and automation.",
            },
          },
          {
            "@type": "Question",
            name: "Can my team use it too?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. You can add team members and manage tasks and responsibilities.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Ecommerce />
    </>
  );
}
