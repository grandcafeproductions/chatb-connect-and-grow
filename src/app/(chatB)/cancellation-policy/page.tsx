import type { Metadata } from "next";
import CancellationPolicy from "@/site-pages/CancellationPolicy";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description:
    "Understand ChatB subscription cancellation terms, timing, plan changes, and account closure policies.",
  alternates: {
    canonical: "/cancellation-policy",
  },
};

export default function CancellationPolicyPage() {
  return <CancellationPolicy />;
}
