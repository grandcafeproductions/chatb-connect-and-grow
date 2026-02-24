import type { Metadata } from "next";
import CookiePolicy from "@/site-pages/CookiePolicy";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Learn how ChatB uses cookies and similar technologies, and how you can manage cookie settings.",
  alternates: {
    canonical: "/cookie-policy",
  },
};

export default function CookiePolicyPage() {
  return <CookiePolicy />;
}
