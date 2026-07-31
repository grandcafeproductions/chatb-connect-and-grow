"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Clock,
  LogIn,
  LogOut,
  Search,
  TrendingUp,
  Users,
  X,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  BookOpen,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AttendanceStatus,
  formatDateKey,
  formatDuration,
  formatMoney,
  formatShortDate,
  formatWeekday,
  payments,
  sessionMinutes,
  students,
  toKey,
} from "@/lib/attendance-overview-data";
import { useAttendance } from "@/lib/attendance-overview";

type NavKey = "overview" | "attendance" | "students";

const statusOptions: { key: AttendanceStatus; icon: typeof Check; label: string; className: string }[] = [
  { key: "present", icon: Check, label: "P", className: "bg-emerald-500 text-white" },
  { key: "late", icon: Clock, label: "L", className: "bg-amber-500 text-white" },
  { key: "absent", icon: X, label: "A", className: "bg-rose-500 text-white" },
];

function AppChrome({ active, children }: { active: NavKey; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col pb-24">
        {children}
      </div>
      <AttendanceBottomNav active={active} />
    </div>
  );
}

function AttendanceBottomNav({ active }: { active: NavKey }) {
  const items: { to: string; label: string; icon: LucideIcon; key: NavKey }[] = [
    { to: "/attendance-overview", label: "Overview", icon: CalendarCheck, key: "overview" },
    { to: "/attendance-overview/attendance", label: "Register", icon: Clock, key: "attendance" },
    { to: "/attendance-overview/students", label: "Students", icon: Users, key: "students" },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto grid max-w-md grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;

          return (
            <Link
              key={item.to}
              href={item.to}
              className={`flex flex-col items-center gap-1 py-2.5 transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <span className={`rounded-xl px-4 py-1 transition-colors ${isActive ? "bg-primary/15" : ""}`}>
                <Icon size={20} strokeWidth={2.2} />
              </span>
              <span className="text-[11px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`rounded-2xl border border-border bg-card shadow-sm ${className}`}>{children}</div>;
}

function StatCard({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <Card className="p-3 text-center">
      <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </Card>
  );
}

function StatusChip({ status }: { status: AttendanceStatus }) {
  const styles =
    status === "present"
      ? "bg-emerald-500/15 text-emerald-300"
      : status === "late"
        ? "bg-amber-500/15 text-amber-300"
        : "bg-rose-500/15 text-rose-300";

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${styles}`}>
      {status}
    </span>
  );
}

function Avatar({ name, src, size = "size-10" }: { name: string; src: string; size?: string }) {
  return (
    <div className={`${size} shrink-0 overflow-hidden rounded-full border border-border bg-secondary`}>
      <img src={src} alt={`${name} profile photo`} className="h-full w-full object-cover" loading="lazy" />
    </div>
  );
}

function SectionTitle({ icon: Icon, title, subtitle }: { icon: LucideIcon; title: string; subtitle?: string }) {
  return (
    <div className="mb-3 flex items-start justify-between gap-3">
      <div>
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Icon size={16} className="text-primary" />
          {title}
        </h2>
        {subtitle ? <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p> : null}
      </div>
    </div>
  );
}

function formatPercent(n: number) {
  return `${n}%`;
}

export function AttendanceOverviewScreen() {
  const { records } = useAttendance();
  const today = new Date();
  const key = toKey(today);
  const day = records[key] ?? {};

  const present = Object.values(day).filter((record) => record.status === "present").length;
  const late = Object.values(day).filter((record) => record.status === "late").length;
  const absent = Object.values(day).filter((record) => record.status === "absent").length;
  const rate = students.length ? Math.round(((present + late) / students.length) * 100) : 0;
  const dues = payments.filter((payment) => payment.status === "due");

  const last7 = Array.from({ length: 7 }, (_, index) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - index));
    const rec = records[toKey(d)] ?? {};
    const marked = Object.values(rec).filter((item) => item.status !== "absent").length;
    return {
      key: toKey(d),
      label: formatWeekday(toKey(d)),
      pct: students.length ? (marked / students.length) * 100 : 0,
    };
  });

  return (
    <AppChrome active="overview">
      <header className="header-gradient px-5 pb-8 pt-10">
        <p className="text-sm text-primary">{formatDateKey(key)}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">Overview</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Daily attendance overview, absentees and pending payments at a glance.
        </p>

        <Card className="mt-6 p-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Today&apos;s rate</p>
              <p className="text-4xl font-bold text-primary">{formatPercent(rate)}</p>
            </div>
            <p className="text-sm text-muted-foreground">
              {present + late}/{students.length} marked in
            </p>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${rate}%` }} />
          </div>
        </Card>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <StatCard label="Present" value={present} />
          <StatCard label="Late" value={late} />
          <StatCard label="Absent" value={absent} />
        </div>
      </header>

      <section className="px-5 pt-2">
        <SectionTitle icon={TrendingUp} title="Last 7 days" subtitle="Quick attendance momentum for the past week." />
        <Card className="p-4">
          <div className="flex h-36 items-end gap-2">
            {last7.map((item) => (
              <div key={item.key} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 items-end rounded-xl bg-secondary/40 p-1">
                  <div className="w-full rounded-lg bg-primary/80 transition-all" style={{ height: `${Math.max(item.pct, 5)}%` }} />
                </div>
                <span className="text-[11px] text-muted-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid grid-cols-2 gap-3 px-5 pt-6">
        <Link href="/attendance-overview/attendance" className="rounded-2xl border border-border bg-card p-4">
          <CalendarCheck className="text-primary" size={22} />
          <p className="mt-2 font-semibold">Mark attendance</p>
          <p className="text-xs text-muted-foreground">Today&apos;s register</p>
        </Link>
        <Link href="/attendance-overview/students" className="rounded-2xl border border-border bg-card p-4">
          <Users className="text-primary" size={22} />
          <p className="mt-2 font-semibold">{students.length} students</p>
          <p className="text-xs text-muted-foreground">Browse profiles</p>
        </Link>
      </section>

      <section className="px-5 pb-4 pt-6">
        <SectionTitle icon={CircleAlert} title="Pending payments" subtitle="Students with dues coming up soon." />
        <Card className="divide-y divide-border overflow-hidden">
          {dues.map((payment) => {
            const student = students.find((item) => item.id === payment.studentId);
            if (!student) return null;

            return (
              <Link key={payment.id} href={`/attendance-overview/students/${student.id}`} className="flex items-center gap-3 p-3">
                <Avatar name={student.name} src={student.avatar} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{student.name}</span>
                  <span className="block text-xs text-muted-foreground">Due {payment.date}</span>
                </span>
                <span className="shrink-0 text-sm font-semibold text-amber-300">{formatMoney(payment.amount)}</span>
              </Link>
            );
          })}
        </Card>
      </section>
    </AppChrome>
  );
}

export function AttendanceRegisterScreen() {
  const [date, setDate] = useState(() => new Date());
  const [query, setQuery] = useState("");
  const { records, setStatus, markAll, checkIn, checkOut, removeSession } = useAttendance();
  const key = toKey(date);
  const day = records[key] ?? {};

  const shift = (amount: number) => {
    const next = new Date(date);
    next.setDate(next.getDate() + amount);
    setDate(next);
  };

  const list = useMemo(
    () =>
      students.filter(
        (student) =>
          student.name.toLowerCase().includes(query.toLowerCase()) ||
          student.roll.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  const isToday = toKey(new Date()) === key;
  const marked = Object.keys(day).length;

  return (
    <AppChrome active="attendance">
      <header className="sticky top-0 z-20 header-gradient px-5 pb-4 pt-8">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
          <button
            onClick={() => shift(-1)}
            aria-label="Previous day"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-card/70 text-foreground"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="min-w-0 text-center">
            <p className="truncate text-lg font-semibold">{isToday ? "Today" : date.toLocaleDateString(undefined, { weekday: "long" })}</p>
            <p className="truncate text-xs text-primary">{date.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}</p>
          </div>
          <button
            onClick={() => shift(1)}
            aria-label="Next day"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-card/70 text-foreground"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="relative mt-4">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search student or roll no."
            className="w-full rounded-full border border-border bg-card/70 py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
          />
        </div>

        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            {marked}/{students.length} marked
          </span>
          <div className="flex gap-2">
            <button onClick={() => markAll(key, "present")} className="rounded-full bg-primary/15 px-3 py-1 font-medium text-primary">
              Mark all present
            </button>
            {!isToday ? (
              <button onClick={() => setDate(new Date())} className="rounded-full bg-card/70 px-3 py-1 font-medium">
                Today
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <ul className="space-y-2 px-5 py-4">
        {list.map((student) => {
          const record = day[student.id];
          const sessions = record?.sessions ?? [];
          const open = sessions.some((session) => !session.out);
          const total = sessionMinutes(sessions);

          return (
            <li key={student.id} className="rounded-2xl border border-border bg-card p-3">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar name={student.name} src={student.avatar} size="size-11" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{student.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {student.roll} · {student.grade}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  {statusOptions.map((option) => (
                    <button
                      key={option.key}
                      aria-label={`${option.key} ${student.name}`}
                      onClick={() => setStatus(key, student.id, option.key)}
                      className={`grid size-9 place-items-center rounded-xl text-xs font-bold transition-colors ${
                        record?.status === option.key ? option.className : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      <option.icon size={16} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
                <button
                  onClick={() => (open ? checkOut(key, student.id) : checkIn(key, student.id))}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    open ? "bg-amber-500/20 text-amber-300" : "bg-primary/15 text-primary"
                  }`}
                >
                  {open ? <LogOut size={13} /> : <LogIn size={13} />}
                  {open ? "Check out" : "Check in"}
                </button>
                {sessions.map((session, index) => (
                  <button
                    key={`${session.in}-${index}`}
                    onClick={() => removeSession(key, student.id, index)}
                    title="Tap to remove session"
                    className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1.5 text-[11px] font-medium text-secondary-foreground"
                  >
                    <Clock size={11} className="text-primary" />
                    {session.in} → {session.out ?? "…"}
                  </button>
                ))}
                {sessions.length > 0 ? <span className="ml-auto text-[11px] text-muted-foreground">{formatDuration(total)}</span> : null}
              </div>
            </li>
          );
        })}
        {list.length === 0 ? <p className="py-10 text-center text-sm text-muted-foreground">No students found.</p> : null}
      </ul>
    </AppChrome>
  );
}

export function AttendanceStudentsScreen() {
  const [query, setQuery] = useState("");
  const { records } = useAttendance();

  const rates = useMemo(() => {
    const days = Object.values(records);
    const output: Record<string, number> = {};

    students.forEach((student) => {
      const marks = days.map((day) => day[student.id]).filter(Boolean);
      const ok = marks.filter((mark) => mark?.status !== "absent").length;
      output[student.id] = marks.length ? Math.round((ok / marks.length) * 100) : 0;
    });

    return output;
  }, [records]);

  const list = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query.toLowerCase()) ||
      student.roll.toLowerCase().includes(query.toLowerCase()) ||
      student.grade.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <AppChrome active="students">
      <header className="header-gradient px-5 pb-4 pt-8">
        <h1 className="text-2xl font-bold tracking-tight">Students</h1>
        <div className="relative mt-4">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, roll or grade"
            className="w-full rounded-full border border-border bg-card/70 py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
          />
        </div>
      </header>

      <ul className="space-y-2 px-5 py-4">
        {list.map((student) => (
          <li key={student.id}>
            <Link
              href={`/attendance-overview/students/${student.id}`}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Avatar name={student.name} src={student.avatar} size="size-11" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{student.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {student.roll} · {student.grade}
                  </span>
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="text-sm font-semibold text-primary">{formatPercent(rates[student.id] ?? 0)}</span>
                <ChevronRight size={16} className="text-muted-foreground" />
              </span>
            </Link>
          </li>
        ))}
        {list.length === 0 ? <p className="py-10 text-center text-sm text-muted-foreground">No students found.</p> : null}
      </ul>
    </AppChrome>
  );
}

export function AttendanceStudentDetailScreen({ studentId }: { studentId: string }) {
  const { records } = useAttendance();
  const student = students.find((item) => item.id === studentId);

  const attendanceEntries = useMemo(() => {
    if (!student) return [];

    return Object.entries(records)
      .filter(([, day]) => day[student.id])
      .sort(([left], [right]) => right.localeCompare(left))
      .map(([dateKey, day]) => ({ dateKey, record: day[student.id]!, sessions: day[student.id]!.sessions }));
  }, [records, student]);

  const paymentsForStudent = payments.filter((payment) => payment.studentId === studentId);

  if (!student) {
    return (
      <AppChrome active="students">
        <Card className="mx-auto mt-10 max-w-xl p-6 text-center">
          <p className="text-lg font-semibold">Student not found</p>
          <p className="mt-2 text-sm text-muted-foreground">The requested student profile is not available.</p>
          <Button asChild className="mt-4">
            <Link href="/attendance-overview/students">Back to students</Link>
          </Button>
        </Card>
      </AppChrome>
    );
  }

  const marks = attendanceEntries.map((entry) => entry.record);
  const presentCount = marks.filter((record) => record.status !== "absent").length;
  const attendanceRate = marks.length ? Math.round((presentCount / marks.length) * 100) : 0;
  const dueCount = paymentsForStudent.filter((payment) => payment.status === "due").length;

  return (
    <AppChrome active="students">
      <div className="px-5 pt-6">
        <Link href="/attendance-overview/students" className="inline-flex items-center gap-1 text-sm text-primary">
          <ArrowLeft size={16} />
          Back to students
        </Link>
      </div>

      <header className="px-5 pt-5">
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex flex-wrap items-start gap-4">
            <Avatar name={student.name} src={student.avatar} size="size-20" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">{student.name}</h1>
                <StatusChip status={marks[0]?.status ?? "present"} />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {student.roll} · {student.grade}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Profile, attendance history and payment records in one place.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <StatCard label="Attendance rate" value={formatPercent(attendanceRate)} hint={`${presentCount} of ${marks.length || 0} marked days`} />
            <StatCard label="Sessions" value={attendanceEntries.reduce((sum, entry) => sum + entry.sessions.length, 0)} hint="All recorded check-ins" />
            <StatCard label="Due payments" value={dueCount} hint="Open fee records" />
          </div>
        </div>
      </header>

      <div className="px-5 pt-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/40 p-3">
            <Phone size={16} className="text-primary" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Phone</p>
              <p className="text-sm font-medium">{student.phone}</p>
            </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/40 p-3">
            <Mail size={16} className="text-primary" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Guardian</p>
              <p className="text-sm font-medium">{student.guardian}</p>
            </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/40 p-3">
            <CalendarDays size={16} className="text-primary" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Joined</p>
              <p className="text-sm font-medium">{student.joined}</p>
            </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/40 p-3">
            <MapPin size={16} className="text-primary" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Class</p>
              <p className="text-sm font-medium">{student.grade}</p>
            </div>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="attendance" className="px-5 pt-4">
        <TabsList className="grid h-12 w-full grid-cols-2 rounded-2xl bg-card/70 p-1">
          <TabsTrigger value="attendance" className="rounded-xl py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Attendance
          </TabsTrigger>
          <TabsTrigger value="payments" className="rounded-xl py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Payments
          </TabsTrigger>
        </TabsList>

        <TabsContent value="attendance" className="pt-4">
          <Card className="overflow-hidden">
            <div className="border-b border-border px-4 py-3">
              <SectionTitle icon={BookOpen} title="Attendance history" subtitle="Recent daily records and sessions." />
            </div>

            <div className="divide-y divide-border">
              {attendanceEntries.map((entry) => {
                const total = sessionMinutes(entry.sessions);

                return (
                  <div key={entry.dateKey} className="flex flex-wrap items-center gap-3 px-4 py-3">
                    <div className="min-w-[7rem]">
                      <p className="text-sm font-medium">{formatShortDate(entry.dateKey)}</p>
                      <p className="text-xs text-muted-foreground">{formatDateKey(entry.dateKey)}</p>
                    </div>
                    <StatusChip status={entry.record.status} />
                    <div className="flex flex-wrap gap-1.5">
                      {entry.sessions.map((session, index) => (
                        <span key={`${entry.dateKey}-${index}`} className="rounded-full bg-secondary px-2.5 py-1 text-[11px] text-secondary-foreground">
                          {session.in} → {session.out ?? "…"}
                        </span>
                      ))}
                    </div>
                    <span className="ml-auto text-xs text-muted-foreground">{formatDuration(total)}</span>
                  </div>
                );
              })}
              {attendanceEntries.length === 0 ? <p className="px-4 py-10 text-center text-sm text-muted-foreground">No attendance data yet.</p> : null}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="pt-4">
          <Card className="overflow-hidden">
            <div className="border-b border-border px-4 py-3">
              <SectionTitle icon={Wallet} title="Payment records" subtitle="Paid and due installments for this student." />
            </div>

            <div className="divide-y divide-border">
              {paymentsForStudent.map((payment) => (
                <div key={payment.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <div className="min-w-[7rem]">
                    <p className="text-sm font-medium">{payment.date}</p>
                    <p className="text-xs text-muted-foreground">{payment.method}</p>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                      payment.status === "paid" ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"
                    }`}
                  >
                    {payment.status}
                  </span>
                  <span className="ml-auto text-sm font-semibold">{formatMoney(payment.amount)}</span>
                </div>
              ))}
              {paymentsForStudent.length === 0 ? <p className="px-4 py-10 text-center text-sm text-muted-foreground">No payment records found.</p> : null}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </AppChrome>
  );
}
