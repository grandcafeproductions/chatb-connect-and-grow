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
        name: "ChatB",
        url: siteUrl,
        logo: `${siteUrl}/favicon.ico?v=20260222`,
      },
      {
        "@type": "WebSite",
        name: "ChatB",
        url: siteUrl,
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteUrl}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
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
