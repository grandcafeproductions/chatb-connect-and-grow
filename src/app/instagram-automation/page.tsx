import type { Metadata } from "next";
import InstagramAutomation from "@/site-pages/InstagramAutomation";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chatb.app";
const pageUrl = `${siteUrl}/instagram-automation`;

export const metadata: Metadata = {
  title: "Instagram Automation (DM + Comment Reply Automation) | Chatb",
  description:
    "Automate Instagram DMs and comment replies with Chatb. Capture leads from buyer signals, run follow-ups, and close faster with CRM + team inbox.",
  keywords: [
    "instagram automation",
    "instagram dm automation",
    "instagram comment reply automation",
    "instagram lead capture",
    "instagram crm",
  ],
  alternates: {
    canonical: "/instagram-automation",
  },
  openGraph: {
    title: "Instagram Automation (DM + Comment Reply Automation) | Chatb",
    description:
      "Automate Instagram DMs and comment replies with Chatb. Capture leads, follow up automatically, and convert faster.",
    url: pageUrl,
    siteName: "ChatB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram Automation (DM + Comment Reply Automation) | Chatb",
    description:
      "Automate Instagram DMs and comment replies with Chatb. Capture leads, follow up automatically, and convert faster.",
  },
};

export default function InstagramAutomationPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Instagram Automation by Chatb",
        serviceType: "Instagram DM and comment reply automation",
        provider: {
          "@type": "Organization",
          name: "ChatB",
          url: siteUrl,
        },
        areaServed: "Worldwide",
        url: pageUrl,
        description:
          "Chatb automates Instagram DMs and comment replies, captures leads into CRM, and helps teams follow up faster.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can Chatb auto-DM people who comment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Chatb can send private replies to commenters on professional Instagram accounts.",
            },
          },
          {
            "@type": "Question",
            name: "Can Chatb reply publicly under the comment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Public comment replies are supported through Instagram comment reply endpoints.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <InstagramAutomation />
    </>
  );
}
