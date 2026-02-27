import type { Metadata } from "next";
import DataDeletionInstructions from "@/site-pages/DataDeletionInstructions";

export const metadata: Metadata = {
  title: "Data Deletion Instructions",
  description:
    "Find the steps to request deletion of personal data associated with your ChatB account.",
  alternates: {
    canonical: "/data-deletion-instructions",
  },
};

export default function DataDeletionInstructionsPage() {
  return <DataDeletionInstructions />;
}
