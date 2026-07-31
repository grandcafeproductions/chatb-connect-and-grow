import type { Metadata } from "next";
import { AttendanceRegisterScreen } from "@/components/attendance-overview/AttendanceScreens";

export const metadata: Metadata = {
  title: "Attendance Register | ChatB",
  description: "Mark present, late, or absent for each student and switch between dates.",
};

export default function AttendanceRegisterPage() {
  return <AttendanceRegisterScreen />;
}
