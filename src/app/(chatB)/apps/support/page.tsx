import type { Metadata } from "next";
import AppsStore from "@/components/apps/AppsStore";

export const metadata: Metadata = { title: "Support | ChatB App Store", description: "Get help with ChatB apps and integrations." };
export default function SupportPage() { return <AppsStore section="support" />; }
