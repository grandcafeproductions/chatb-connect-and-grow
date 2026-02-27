import type { Metadata } from "next";
import UnifiedMessaging from "@/site-pages/UnifiedMessaging";

export const metadata: Metadata = {
  title: "Unified Messaging",
  description:
    "Manage WhatsApp, Instagram, email, and web chat conversations in one unified inbox with automation and analytics.",
  alternates: {
    canonical: "/unified-messaging",
  },
};

export default function UnifiedMessagingPage() {
  return <UnifiedMessaging />;
}
