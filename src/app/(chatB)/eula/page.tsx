import type { Metadata } from "next";
import EULA from "@/site-pages/EULA";

export const metadata: Metadata = {
  title: "End User License Agreement (EULA)",
  description: "Read ChatB's End User License Agreement governing your access to and use of the ChatB platform, software, applications, APIs, integrations, and related services.",
  alternates: {
    canonical: "/eula",
  },
};

export default function EULAPage() {
  return <EULA />;
}
