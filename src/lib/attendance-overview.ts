"use client";

import { useCallback, useEffect, useState } from "react";
import { students, toKey, type AttendanceMap, type AttendanceStatus, type StudentRecord } from "@/lib/attendance-overview-data";

const STORAGE_KEY = "chatb-attendance-overview-v1";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function nowTime() {
  const d = new Date();
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function seed(): AttendanceMap {
  const map: AttendanceMap = {};
  const today = new Date();

  for (let i = 1; i <= 14; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    if (d.getDay() === 0) continue;

    const key = toKey(d);
    const day: Record<string, StudentRecord> = {};

    students.forEach((student, idx) => {
      const n = (i * 7 + idx * 3) % 10;
      const status: AttendanceStatus = n === 0 ? "absent" : n === 1 ? "late" : "present";
      let sessions: StudentRecord["sessions"] = [];

      if (status !== "absent") {
        const startH = status === "late" ? 9 : 8;
        const startM = (idx * 7) % 50;
        sessions = [
          {
            in: `${pad(startH)}:${pad(startM)}`,
            out: `${pad(startH + 2)}:${pad((startM + 15) % 60)}`,
          },
        ];

        if (n % 3 === 0) {
          sessions.push({
            in: `${pad(startH + 3)}:${pad(startM)}`,
            out: `${pad(startH + 5)}:${pad((startM + 5) % 60)}`,
          });
        }
      }

      day[student.id] = { status, sessions };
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
  listeners.forEach((listener) => listener());
}

export function useAttendance() {
  const [records, setRecords] = useState<AttendanceMap>({});

  useEffect(() => {
    setRecords(read());
    const listener = () => setRecords({ ...read() });
    listeners.push(listener);

    return () => {
      listeners = listeners.filter((item) => item !== listener);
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

    students.forEach((student) => {
      day[student.id] = { status, sessions: status === "absent" ? [] : existing[student.id]?.sessions ?? [] };
    });

    write({ ...current, [dateKey]: day });
  }, []);

  const checkIn = useCallback(
    (dateKey: string, studentId: string, time = nowTime()) => {
      update(dateKey, studentId, (rec) => {
        const base: StudentRecord = rec && rec.status !== "absent" ? rec : { status: "present", sessions: rec?.sessions ?? [] };
        if (base.sessions.some((session) => !session.out)) return base;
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
        const idx = sessions.findIndex((session) => !session.out);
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
