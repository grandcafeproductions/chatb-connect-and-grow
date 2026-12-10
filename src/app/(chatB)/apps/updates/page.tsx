import type { Metadata } from "next";
import AppsStore from "@/components/apps/AppsStore";

export const metadata: Metadata = { title: "Updates | ChatB App Store", description: "See the latest updates for ChatB apps." };
export default function UpdatesPage() { return <AppsStore section="updates" />; }
