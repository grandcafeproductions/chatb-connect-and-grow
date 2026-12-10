export type Student = {
  id: string;
  name: string;
  roll: string;
  grade: string;
  phone: string;
  guardian: string;
  joined: string;
  avatar: string;
};

export type AttendanceStatus = "present" | "absent" | "late";

export type Session = { in: string; out?: string };

export type StudentRecord = {
  status: AttendanceStatus;
  sessions: Session[];
};

export type Payment = {
  id: string;
  studentId: string;
  date: string;
  amount: number;
  method: string;
  status: "paid" | "due";
};

export type AttendanceMap = Record<string, Record<string, StudentRecord>>;

const avatar = (n: number) => `https://i.pravatar.cc/160?img=${n}`;

export const students: Student[] = [
  { id: "s1", name: "Aarav Fernando", roll: "A-01", grade: "Grade 10", phone: "+94 71 234 5678", guardian: "Nimal Fernando", joined: "2024-01-12", avatar: avatar(12) },
  { id: "s2", name: "Bianca Perera", roll: "A-02", grade: "Grade 10", phone: "+94 77 981 2233", guardian: "Shanika Perera", joined: "2024-01-15", avatar: avatar(5) },
  { id: "s3", name: "Chamath Silva", roll: "A-03", grade: "Grade 11", phone: "+94 76 445 1120", guardian: "Ruwan Silva", joined: "2023-09-02", avatar: avatar(33) },
  { id: "s4", name: "Dilini Jayasuriya", roll: "A-04", grade: "Grade 11", phone: "+94 70 332 8891", guardian: "Kumari Jayasuriya", joined: "2023-09-06", avatar: avatar(9) },
  { id: "s5", name: "Emil Rodrigo", roll: "A-05", grade: "Grade 9", phone: "+94 75 610 7742", guardian: "Sanjeewa Rodrigo", joined: "2024-03-21", avatar: avatar(53) },
  { id: "s6", name: "Fathima Nazeer", roll: "A-06", grade: "Grade 9", phone: "+94 72 884 6631", guardian: "Nazeer Ahmed", joined: "2024-03-25", avatar: avatar(24) },
  { id: "s7", name: "Gayan Wickrama", roll: "A-07", grade: "Grade 12", phone: "+94 71 002 4478", guardian: "Sunil Wickrama", joined: "2023-05-11", avatar: avatar(60) },
  { id: "s8", name: "Hasini Bandara", roll: "A-08", grade: "Grade 12", phone: "+94 78 550 1199", guardian: "Lasitha Bandara", joined: "2023-05-19", avatar: avatar(44) },
  { id: "s9", name: "Ishara Gunasekara", roll: "A-09", grade: "Grade 10", phone: "+94 77 121 9080", guardian: "Manel Gunasekara", joined: "2024-02-02", avatar: avatar(31) },
  { id: "s10", name: "Janith Ekanayake", roll: "A-10", grade: "Grade 11", phone: "+94 76 733 5512", guardian: "Priyantha Ekanayake", joined: "2023-11-30", avatar: avatar(15) },
];

export const payments: Payment[] = [
  { id: "p1", studentId: "s1", date: "2026-07-03", amount: 4500, method: "Cash", status: "paid" },
  { id: "p2", studentId: "s1", date: "2026-06-04", amount: 4500, method: "Bank", status: "paid" },
  { id: "p3", studentId: "s2", date: "2026-07-01", amount: 4500, method: "Cash", status: "paid" },
  { id: "p4", studentId: "s2", date: "2026-08-01", amount: 4500, method: "Cash", status: "due" },
  { id: "p5", studentId: "s3", date: "2026-07-08", amount: 5000, method: "Bank", status: "paid" },
  { id: "p6", studentId: "s4", date: "2026-07-11", amount: 5000, method: "Card", status: "paid" },
  { id: "p7", studentId: "s5", date: "2026-07-02", amount: 4000, method: "Cash", status: "due" },
  { id: "p8", studentId: "s6", date: "2026-07-05", amount: 4000, method: "Cash", status: "paid" },
  { id: "p9", studentId: "s7", date: "2026-07-09", amount: 5500, method: "Bank", status: "paid" },
  { id: "p10", studentId: "s8", date: "2026-07-10", amount: 5500, method: "Card", status: "paid" },
  { id: "p11", studentId: "s9", date: "2026-07-06", amount: 4500, method: "Cash", status: "paid" },
  { id: "p12", studentId: "s10", date: "2026-07-07", amount: 5000, method: "Bank", status: "due" },
];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function parseKey(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year ?? 1970, (month ?? 1) - 1, day ?? 1);
}

export function toKey(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function formatDateKey(key: string) {
  return parseKey(key).toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatShortDate(key: string) {
  return parseKey(key).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
  });
}

export function formatWeekday(key: string) {
  return parseKey(key).toLocaleDateString(undefined, {
    weekday: "short",
  });
}

function minutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

export function formatDuration(mins: number) {
  if (mins <= 0) return "0m";
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

export function formatMoney(n: number) {
  return `Rs. ${n.toLocaleString()}`;
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");
}

export function sessionMinutes(sessions: Session[]) {
  return sessions.reduce((sum, s) => (s.out ? sum + Math.max(0, minutes(s.out) - minutes(s.in)) : sum), 0);
}
