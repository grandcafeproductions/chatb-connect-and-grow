import type { Metadata } from "next";
import AppsStore from "@/components/apps/AppsStore";

export const metadata: Metadata = { title: "iOS Apps | ChatB App Store", description: "Explore ChatB apps available for iPhone and iPad." };
export default function IOSAppsPage() { return <AppsStore initialPlatform="iOS" />; }
