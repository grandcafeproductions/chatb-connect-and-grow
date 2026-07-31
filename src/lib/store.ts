import { useCallback, useEffect, useState } from "react";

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

export type AttendanceMap = Record<string, Record<string, StudentRecord>>;

const STORAGE_KEY = "attendance-records-v2";

export function toKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function nowTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function minutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

export function sessionMinutes(sessions: Session[]) {
  return sessions.reduce((sum, s) => (s.out ? sum + Math.max(0, minutes(s.out) - minutes(s.in)) : sum), 0);
}

export function formatDuration(mins: number) {
  if (mins <= 0) return "0m";
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

function seed(): AttendanceMap {
  const map: AttendanceMap = {};
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    if (d.getDay() === 0) continue;
    const key = toKey(d);
    const day: Record<string, StudentRecord> = {};
    students.forEach((s, idx) => {
      const n = (i * 7 + idx * 3) % 10;
      const status: AttendanceStatus = n === 0 ? "absent" : n === 1 ? "late" : "present";
      let sessions: Session[] = [];
      if (status !== "absent") {
        const startH = status === "late" ? 9 : 8;
        const startM = (idx * 7) % 50;
        sessions = [
          { in: `${pad(startH)}:${pad(startM)}`, out: `${pad(startH + 2)}:${pad((startM + 15) % 60)}` },
        ];
        if (n % 3 === 0) {
          sessions.push({ in: `${pad(startH + 3)}:${pad(startM)}`, out: `${pad(startH + 5)}:${pad((startM + 5) % 60)}` });
        }
      }
      day[s.id] = { status, sessions };
    });
    map[key] = day;
  }
  return map;
}

let listeners: Array<() => void> = [];
let cache: AttendanceMap | null = null;

function read(): AttendanceMap {
  if (cache) return cache;
  if (typeof window === "undefined") return {};
  const raw = window.localStorage.getItem(STORAGE_KEY);
  cache = raw ? (JSON.parse(raw) as AttendanceMap) : seed();
  if (!raw) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  return cache;
}

function write(next: AttendanceMap) {
  cache = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  listeners.forEach((l) => l());
}

export function useAttendance() {
  const [records, setRecords] = useState<AttendanceMap>({});

  useEffect(() => {
    setRecords(read());
    const l = () => setRecords({ ...read() });
    listeners.push(l);
    return () => {
      listeners = listeners.filter((x) => x !== l);
    };
  }, []);

  const update = useCallback(
    (dateKey: string, studentId: string, fn: (rec: StudentRecord | undefined) => StudentRecord | undefined) => {
      const current = read();
      const day = { ...(current[dateKey] ?? {}) };
      const next = fn(day[studentId]);
      if (next) day[studentId] = next;
      else delete day[studentId];
      write({ ...current, [dateKey]: day });
    },
    [],
  );

  const setStatus = useCallback(
    (dateKey: string, studentId: string, status: AttendanceStatus) => {
      update(dateKey, studentId, (rec) => {
        if (rec?.status === status && rec.sessions.length === 0) return undefined;
        if (status === "absent") return { status, sessions: [] };
        return { status, sessions: rec?.sessions ?? [] };
      });
    },
    [update],
  );

  const markAll = useCallback((dateKey: string, status: AttendanceStatus) => {
    const current = read();
    const existing = current[dateKey] ?? {};
    const day: Record<string, StudentRecord> = {};
    students.forEach((s) => {
      day[s.id] = { status, sessions: status === "absent" ? [] : (existing[s.id]?.sessions ?? []) };
    });
    write({ ...current, [dateKey]: day });
  }, []);

  const checkIn = useCallback(
    (dateKey: string, studentId: string, time = nowTime()) => {
      update(dateKey, studentId, (rec) => {
        const base: StudentRecord = rec && rec.status !== "absent" ? rec : { status: "present", sessions: rec?.sessions ?? [] };
        if (base.sessions.some((s) => !s.out)) return base;
        return { ...base, sessions: [...base.sessions, { in: time }] };
      });
    },
    [update],
  );

  const checkOut = useCallback(
    (dateKey: string, studentId: string, time = nowTime()) => {
      update(dateKey, studentId, (rec) => {
        if (!rec) return rec;
        const sessions = [...rec.sessions];
        const idx = sessions.findIndex((s) => !s.out);
        if (idx === -1) return rec;
        sessions[idx] = { ...sessions[idx]!, out: time };
        return { ...rec, sessions };
      });
    },
    [update],
  );

  const removeSession = useCallback(
    (dateKey: string, studentId: string, index: number) => {
      update(dateKey, studentId, (rec) => {
        if (!rec) return rec;
        return { ...rec, sessions: rec.sessions.filter((_, i) => i !== index) };
      });
    },
    [update],
  );

  return { records, setStatus, markAll, checkIn, checkOut, removeSession };
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export function formatMoney(n: number) {
  return `Rs. ${n.toLocaleString()}`;
}
