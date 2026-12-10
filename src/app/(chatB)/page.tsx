import type { Metadata } from "next";
import Index from "@/site-pages/Index";
import homeEndImg from "@/assets/home_end.avif";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chatb.app";
const pageUrl = `${siteUrl}/`;

export const metadata: Metadata = {
  title: "AI-Powered Chat Commerce Platform for Business",
  description:
    "ChatB helps businesses connect with customers through WhatsApp, Instagram, and website chat with unified messaging and automation.",
  keywords: [
    "chat commerce platform",
    "whatsapp automation",
    "instagram automation",
    "business messaging platform",
    "lead management crm",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI-Powered Chat Commerce Platform for Business",
    description:
      "ChatB helps businesses connect with customers through WhatsApp, Instagram, and website chat with unified messaging and automation.",
    url: pageUrl,
    siteName: "ChatB",
    type: "website",
    images: [
      {
        url: homeEndImg.src,
        width: homeEndImg.width,
        height: homeEndImg.height,
        alt: "ChatB platform overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Powered Chat Commerce Platform for Business",
    description:
      "ChatB helps businesses connect with customers through WhatsApp, Instagram, and website chat with unified messaging and automation.",
    images: [homeEndImg.src],
  },
};

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "ChatB",
        url: siteUrl,
        logo: `${siteUrl}/assets/chatb-logo-v2.png`,
        description:
          "ChatB is a chat commerce platform for WhatsApp, Instagram, website messaging, CRM workflows, and business automation.",
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "ChatB",
        url: siteUrl,
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteUrl}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "WebPage",
        name: "AI-Powered Chat Commerce Platform for Business",
        url: pageUrl,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        description:
          "ChatB helps businesses connect with customers through WhatsApp, Instagram, and website chat with unified messaging and automation.",
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Index />
    </>
  );
}
