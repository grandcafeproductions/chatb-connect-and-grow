import type { Metadata } from "next";
import TravelTourism from "@/site-pages/TravelTourism";

export const metadata: Metadata = {
  title: "Travel & Tourism CRM, Ticketing & Notifications Software",
  description:
    "Chatb helps travel agencies and tour operators generate leads, manage CRM pipelines, share tickets, and automate travel updates.",
  alternates: {
    canonical: "/travel-and-tourism",
  },
};

export default function TravelAndTourismPage() {
  return <TravelTourism />;
}
