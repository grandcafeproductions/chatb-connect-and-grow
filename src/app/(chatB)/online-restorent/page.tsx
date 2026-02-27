import type { Metadata } from "next";
import OnlineRestorent from "@/site-pages/OnlineRestorent";

export const metadata: Metadata = {
  title: "Online Restaurant Management Software",
  description:
    "Run restaurant orders, delivery radius, WhatsApp store, POS, staff tasks, and retargeting from one mobile-first platform.",
  alternates: {
    canonical: "/online-restorent",
  },
};

export default function OnlineRestorentPage() {
  return <OnlineRestorent />;
}
