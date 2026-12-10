import type { Metadata } from "next";
import AppsStore from "@/components/apps/AppsStore";

export const metadata: Metadata = {
  title: "App Store | ChatB Apps for Every Business",
  description:
    "Explore ChatB apps for education, HR, CRM, finance, ecommerce, marketing, and more. Discover tools for Android, iOS, and web.",
  keywords: [
    "ChatB apps",
    "business apps",
    "CRM app",
    "attendance app",
    "business management software",
  ],
  alternates: { canonical: "/apps" },
  openGraph: {
    title: "ChatB App Store",
    description:
      "Explore, install, and manage ChatB apps for Android, iOS, and web.",
    url: "https://chatb.app/apps",
    siteName: "ChatB",
    type: "website",
  },
};

export default function AppsPage() {
  return <AppsStore />;
}
