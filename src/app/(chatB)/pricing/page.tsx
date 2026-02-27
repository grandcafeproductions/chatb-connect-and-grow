import type { Metadata } from "next";
import PricingPage from "@/site-pages/Pricing";

export const metadata: Metadata = {
  title: "Pricing | ChatB",
  description:
    "Compare ChatB's Free, Starter, and Premium plans. Find the best website builder, CRM, analytics, and automation features for your business. Transparent pricing, no hidden fees.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "ChatB Pricing Plans",
    description:
      "See ChatB's Free, Starter, and Premium plans. Website builder, CRM, analytics, WhatsApp, Instagram, and more. Choose the right plan for your business.",
    url: "/pricing",
    siteName: "ChatB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ChatB Pricing Plans",
    description:
      "See ChatB's Free, Starter, and Premium plans. Website builder, CRM, analytics, WhatsApp, Instagram, and more. Choose the right plan for your business.",
  },
};

export default function Page() {
  return <PricingPage />;
}
