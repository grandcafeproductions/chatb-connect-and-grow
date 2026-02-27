import type { Metadata } from "next";
import LocalBusiness from "@/site-pages/LocalBusiness";

export const metadata: Metadata = {
  title: "Local Business Solutions",
  description:
    "Convert your local business to online with delivery setup, catalog management, and multi-channel customer communication.",
  alternates: {
    canonical: "/local-business",
  },
};

export default function LocalBusinessPage() {
  return <LocalBusiness />;
}
