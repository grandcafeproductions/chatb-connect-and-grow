import type { Metadata } from "next";
import AppsStore from "@/components/apps/AppsStore";

export const metadata: Metadata = { title: "My Apps | ChatB App Store", description: "Manage your installed ChatB apps." };
export default function MyAppsPage() { return <AppsStore section="my-apps" />; }
