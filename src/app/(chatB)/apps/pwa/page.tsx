import type { Metadata } from "next";
import AppsStore from "@/components/apps/AppsStore";

export const metadata: Metadata = { title: "PWA Apps | ChatB App Store", description: "Explore ChatB apps available as progressive web apps." };
export default function PWAAppsPage() { return <AppsStore initialPlatform="PWA" />; }
