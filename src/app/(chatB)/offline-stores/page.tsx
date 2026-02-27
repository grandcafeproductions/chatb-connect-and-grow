import type { Metadata } from "next";
import OfflineStores from "@/site-pages/OfflineStores";

export const metadata: Metadata = {
  title: "Offline Store Management Software",
  description:
    "Manage POS billing, inventory workflows, staff task tracking, orders, and customer retargeting for offline stores.",
  alternates: {
    canonical: "/offline-stores",
  },
};

export default function OfflineStoresPage() {
  return <OfflineStores />;
}
