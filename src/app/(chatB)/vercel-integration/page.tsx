import type { Metadata } from "next";
import VercelIntegration from "@/site-pages/VercelIntegration";

export const metadata: Metadata = {
  title: "Vercel Integration",
  description: "Connect your Vercel account to ChatB and manage your deployments directly from your business dashboard.",
  alternates: {
    canonical: "/vercel-integration",
  },
};

export default function VercelIntegrationPage() {
  return <VercelIntegration />;
}
