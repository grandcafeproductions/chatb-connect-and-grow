import type { Metadata } from "next";
import PrivacyPolicy from "@/site-pages/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read ChatB's privacy policy and learn how personal information is collected, used, and protected.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
