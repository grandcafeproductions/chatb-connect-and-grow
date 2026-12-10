import type { Metadata } from "next";
import AppsStore from "@/components/apps/AppsStore";

export const metadata: Metadata = { title: "Android Apps | ChatB App Store", description: "Explore ChatB apps available for Android." };
export default function AndroidAppsPage() { return <AppsStore initialPlatform="Android" />; }
