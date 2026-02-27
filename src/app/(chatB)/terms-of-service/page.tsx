import type { Metadata } from "next";
import TermsOfService from "@/site-pages/TermsOfService";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read ChatB terms and conditions, platform usage rules, legal obligations, and governing law information.",
  alternates: {
    canonical: "/terms-of-service",
  },
};

export default function TermsOfServicePage() {
  return <TermsOfService />;
}
