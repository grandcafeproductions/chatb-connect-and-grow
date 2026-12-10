import type { Metadata } from "next";
import { AttendanceStudentsScreen } from "@/components/attendance-overview/AttendanceScreens";

export const metadata: Metadata = {
  title: "Students Directory | ChatB",
  description: "Search the student directory and open profiles with attendance history and payment records.",
};

export default function StudentsDirectoryPage() {
  return <AttendanceStudentsScreen />;
}
