import type { Metadata } from "next";
import DeliveryBusiness from "@/site-pages/DeliveryBusiness";

export const metadata: Metadata = {
  title: "Delivery Business Management Software",
  description:
    "Start and scale a delivery business with delivery zones, charges, order tracking, dispatch workflows, and route planning.",
  alternates: {
    canonical: "/delivery-business",
  },
};

export default function DeliveryBusinessPage() {
  return <DeliveryBusiness />;
}
