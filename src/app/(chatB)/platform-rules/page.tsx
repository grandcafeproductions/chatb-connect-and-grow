import type { Metadata } from "next";
import PlatformRules from "@/site-pages/PlatformRules";

export const metadata: Metadata = {
  title: "Platform Rules",
  description:
    "Read ChatB's platform rules, including acceptable use, prohibited activities, messaging guidelines, and more.",
  alternates: {
    canonical: "/platform-rules",
  },
};

export default function PlatformRulesPage() {
  return <PlatformRules />;
}
