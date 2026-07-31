import type { Metadata } from "next";
import Support from "@/site-pages/Support";

export const metadata: Metadata = {
  title: "ChatB Support",
  description: "Welcome to the ChatB Support Center. Get help with your ChatB account and integrations, including Vercel Integration support.",
  alternates: {
    canonical: "/support",
  },
};

export default function SupportPage() {
  return <Support />;
}
