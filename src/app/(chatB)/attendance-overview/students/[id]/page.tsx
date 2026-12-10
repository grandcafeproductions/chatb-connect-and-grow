import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AttendanceStudentDetailScreen } from "@/components/attendance-overview/AttendanceScreens";
import { students } from "@/lib/attendance-overview-data";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const student = students.find((item) => item.id === id);

  if (!student) {
    return {
      title: "Student Profile | ChatB",
      description: "Student profile with attendance history and payment records.",
    };
  }

  return {
    title: `${student.name} | ChatB`,
    description: `Attendance history and payment records for ${student.name} (${student.roll}).`,
  };
}

export default async function StudentDetailPage({ params }: PageProps) {
  const { id } = await params;
  const student = students.find((item) => item.id === id);

  if (!student) notFound();

  return <AttendanceStudentDetailScreen studentId={id} />;
}
