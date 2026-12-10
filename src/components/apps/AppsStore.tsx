"use client";

import {
  Apple,
  ArrowRight,
  Bell,
  BookOpen,
  Box,
  CalendarCheck,
  ChartNoAxesColumn,
  Check,
  Cloud,
  Download,
  GraduationCap,
  Grid2X2,
  Headphones,
  Home,
  Layers3,
  Megaphone,
  MessageCircle,
  MapPinned,
  RefreshCw,
  Search,
  Smartphone,
  Target,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import Footer from "@/components/landing/Footer";
import Link from "next/link";

type Platform = "Android" | "iOS" | "PWA";
type StoreSection = "discover" | "my-apps" | "updates" | "support";
type AppItem = {
  name: string;
  description: string;
  platforms: Platform[];
  color: string;
  icon: typeof GraduationCap;
  thumbnail?: string;
  downloadUrl?: string;
};

const studentAttendanceThumbnail = "https://pub-1f318844afa5449084a6039c8034ea79.r2.dev/uploads/6f6fcbce-1c20-4d5e-a6c7-f53243b3fa0a/student-attendence-adminapp.png";
const faceAttendanceThumbnail = "https://pub-1f318844afa5449084a6039c8034ea79.r2.dev/uploads/6f6fcbce-1c20-4d5e-a6c7-f53243b3fa0a/face-detection-app.jpg";

const apps: AppItem[] = [
  { name: "Students Attendance-Admin", description: "Student Attendance Management", platforms: ["Android", "iOS", "PWA"], color: "green", icon: GraduationCap, thumbnail: studentAttendanceThumbnail, downloadUrl: "https://pub-1f318844afa5449084a6039c8034ea79.r2.dev/Student-attendence-admin.apk" },
  { name: "Staff Attendance-Admin", description: "Staff Attendance Management", platforms: ["Android", "iOS", "PWA"], color: "purple", icon: UsersRound },
  { name: "Face Attendance App-Admin", description: "Face-Based Attendance Tracking", platforms: ["Android", "iOS", "PWA"], color: "blue", icon: Target, thumbnail: faceAttendanceThumbnail, downloadUrl: "https://pub-1f318844afa5449084a6039c8034ea79.r2.dev/uploads/6f6fcbce-1c20-4d5e-a6c7-f53243b3fa0a/app-release.apk" },
  { name: "Field Line Operations", description: "Field Team & Operations Management", platforms: ["Android", "iOS", "PWA"], color: "sky", icon: MapPinned },
  { name: "Staff Attendance-Staff", description: "Staff Check-In & Attendance", platforms: ["Android", "iOS", "PWA"], color: "teal", icon: CalendarCheck },
  { name: "Ecommerce", description: "Online Store & Order Management", platforms: ["Android", "iOS", "PWA"], color: "orange", icon: Box },
  { name: "POS", description: "Point of Sale Management", platforms: ["Android", "iOS", "PWA"], color: "red", icon: ChartNoAxesColumn },
  { name: "Messenger", description: "Business Messaging & Chat", platforms: ["Android", "iOS", "PWA"], color: "pink", icon: MessageCircle },
];

const featured = [
  { name: "Students Attendance-Admin", description: "Student Attendance Management", color: "green", icon: GraduationCap, thumbnail: studentAttendanceThumbnail, downloadUrl: "https://pub-1f318844afa5449084a6039c8034ea79.r2.dev/Student-attendence-admin.apk" },
  { name: "Staff Attendance-Admin", description: "Staff Attendance Management", color: "purple", icon: UsersRound },
  { name: "Face Attendance App-Admin", description: "Face-Based Attendance Tracking", color: "blue", icon: Target, thumbnail: faceAttendanceThumbnail, downloadUrl: "https://pub-1f318844afa5449084a6039c8034ea79.r2.dev/uploads/6f6fcbce-1c20-4d5e-a6c7-f53243b3fa0a/app-release.apk" },
];

const platformIcons = { Android: Smartphone, "iOS": Apple, PWA: Layers3 };
const colorStyles: Record<string, string> = {
  green: "bg-[#19b94b] text-white",
  purple: "bg-[#8058e9] text-white",
  orange: "bg-[#ffb21b] text-white",
  blue: "bg-[#2697e9] text-white",
  red: "bg-[#f33c5e] text-white",
  sky: "bg-[#17a8dc] text-white",
  pink: "bg-[#d62591] text-white",
  teal: "bg-[#15b7a3] text-white",
  indigo: "bg-[#5967da] text-white",
};

const appSlug = (name: string) => {
  const slug = name.toLowerCase().replace(/chatb\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return slug === "support" ? "support-app" : slug;
};

function PlatformList({ platforms }: { platforms: Platform[] }) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-medium text-[#111c2e]">
      {platforms.map((platform) => {
        const Icon = platformIcons[platform];
        return <span key={platform} className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap"><Icon size={13} strokeWidth={2.5} />{platform}</span>;
      })}
    </div>
  );
}

function AppIcon({ app }: { app: Pick<AppItem, "color" | "icon" | "thumbnail"> }) {
  const Icon = app.icon;
  return <div className={`flex h-[74px] w-[74px] shrink-0 items-center justify-center overflow-hidden rounded-[19px] shadow-sm ${colorStyles[app.color]}`}>{app.thumbnail ? <img src={app.thumbnail} alt="" className="h-full w-full object-cover" /> : <Icon size={38} strokeWidth={1.9} />}</div>;
}

export default function AppsStore({
  initialPlatform = "All",
  section = "discover",
}: {
  initialPlatform?: "All" | Platform;
  section?: StoreSection;
}) {
  const [platform, setPlatform] = useState<"All" | Platform>(initialPlatform);
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const visibleApps = useMemo(() => apps.filter((app) => {
    const matchesPlatform = platform === "All" || app.platforms.includes(platform);
    const matchesQuery = `${app.name} ${app.description}`.toLowerCase().includes(query.toLowerCase());
    return matchesPlatform && matchesQuery;
  }), [platform, query]);

  const choosePlatform = (nextPlatform: "All" | Platform) => {
    setPlatform(nextPlatform);
    setSidebarOpen(false);
    document.getElementById("apps")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const isPlatformPage = section === "discover" && initialPlatform !== "All";

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <header className="sticky top-0 z-30 h-[90px] border-b border-[#edf0ee] bg-white/95 px-5 backdrop-blur md:px-9">
        <div className="mx-auto flex h-full w-full max-w-[1600px] items-center justify-between">
          <a href="/" className="flex shrink-0 items-center gap-3" aria-label="ChatB home">
            <img src="/ChatB Business Chat Logo (1).png" alt="ChatB" className="h-11 w-auto object-contain" />
            <span className="shrink-0 whitespace-nowrap text-xl font-medium tracking-[-0.04em] text-[#152231] sm:text-2xl">App Store</span>
          </a>
          <nav className="hidden items-center gap-12 text-base font-medium md:flex">
            <a href="#apps" className="border-b-[3px] border-[#1d8e34] px-3 py-7 font-semibold text-[#167c2c]">Apps</a>
            <a href="#solutions" className="px-3 py-7 transition-colors hover:text-[#16802d]">Solutions</a>
            <a href="#updates" className="px-3 py-7 transition-colors hover:text-[#16802d]">Updates</a>
          </nav>
          <div className="flex shrink-0 items-center gap-3 sm:gap-6">
            <label className="hidden h-11 w-[365px] items-center gap-3 rounded-full border border-[#dfe5e3] px-5 text-[#536071] shadow-[0_2px_8px_rgba(25,40,30,0.03)] lg:flex">
              <Search size={21} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search apps, modules..." className="w-full bg-transparent text-base outline-none placeholder:text-[#536071]" />
            </label>
            <button className="relative hidden rounded-full p-2 text-[#14212e] hover:bg-[#f0f6f0] sm:block" aria-label="Notifications"><Bell size={28} strokeWidth={1.8} /><span className="absolute right-1 top-1 h-3 w-3 rounded-full border-2 border-white bg-[#188d2f]" /></button>
            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8eeee] text-[#25313a]" aria-label="Account"><UserRound size={26} /></button>
            <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 md:hidden" aria-label="Open navigation"><Grid2X2 size={23} /></button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1600px]">
        <aside className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-[90px] left-0 z-20 w-[245px] border-r border-[#e4e9e6] bg-white p-4 transition-transform md:sticky md:top-[90px] md:block md:h-[calc(100vh-90px)] md:translate-x-0`}>
          <button onClick={() => setSidebarOpen(false)} className="mb-3 ml-auto block md:hidden" aria-label="Close navigation"><X size={22} /></button>
          <div className="space-y-1 text-base">
            <a href="/apps" className={`flex items-center gap-5 rounded-lg px-5 py-4 font-semibold ${section === "discover" ? "bg-[#c8f3c2] text-[#123a1c]" : "hover:bg-[#f1f7f1]"}`}><Home size={23} fill="currentColor" />Discover</a>
            <a href="/apps/android" className={`flex items-center gap-5 rounded-lg px-5 py-3.5 ${section === "discover" && platform === "Android" ? "bg-[#eef8ed] font-semibold" : "hover:bg-[#f1f7f1]"}`}><Smartphone size={22} className="text-[#28a843]" />Android Apps</a>
            <a href="/apps/ios" className={`flex items-center gap-5 rounded-lg px-5 py-3.5 ${section === "discover" && platform === "iOS" ? "bg-[#eef8ed] font-semibold" : "hover:bg-[#f1f7f1]"}`}><Apple size={23} />iOS Apps</a>
            <a href="/apps/pwa" className={`flex items-center gap-5 rounded-lg px-5 py-3.5 ${section === "discover" && platform === "PWA" ? "bg-[#eef8ed] font-semibold" : "hover:bg-[#f1f7f1]"}`}><Layers3 size={23} />PWA Apps</a>
          </div>
          <div className="my-5 border-t border-[#dce3df]" />
          <div className="space-y-1 text-base">
            <a href="/apps/my-apps" className={`flex items-center gap-5 rounded-lg px-5 py-3.5 ${section === "my-apps" ? "bg-[#c8f3c2] font-semibold text-[#123a1c]" : "hover:bg-[#f1f7f1]"}`}><Download size={23} />My Apps</a>
            <a href="/apps/updates" className={`flex items-center gap-5 rounded-lg px-5 py-3.5 ${section === "updates" ? "bg-[#c8f3c2] font-semibold text-[#123a1c]" : "hover:bg-[#f1f7f1]"}`}><RefreshCw size={23} />Updates</a>
            <a href="/apps/support" className={`flex items-center gap-5 rounded-lg px-5 py-3.5 ${section === "support" ? "bg-[#c8f3c2] font-semibold text-[#123a1c]" : "hover:bg-[#f1f7f1]"}`}><Headphones size={23} />Support</a>
          </div>
        </aside>

        {sidebarOpen && <button onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-10 bg-black/20 md:hidden" aria-label="Close navigation overlay" />}

        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 md:px-5 lg:px-6" id="discover">
          <label className="mb-5 flex h-11 items-center gap-3 rounded-full border border-[#dfe5e3] bg-white px-5 text-[#536071] lg:hidden"><Search size={20} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search apps, modules..." className="w-full bg-transparent outline-none placeholder:text-[#536071]" /></label>
          {section === "discover" && initialPlatform === "All" && <section className="relative isolate min-h-[350px] overflow-hidden rounded-[20px] bg-[linear-gradient(110deg,#f3fbf1_0%,#e3f8df_45%,#c7f0bd_100%)] px-8 py-10 sm:px-12 lg:px-14">
            <div className="relative z-10 max-w-[515px]">
              <p className="mb-1 text-3xl font-medium tracking-[-0.04em]">Welcome to</p>
              <h1 className="text-5xl font-extrabold leading-[1.02] tracking-[-0.055em] text-[#0b6a27]">ChatB <span className="text-[#29a835]">App Store</span></h1>
              <p className="mt-5 max-w-[470px] text-lg leading-[1.35] text-[#182533]">Explore, install and manage ChatB apps for Android, iOS and Web (PWA).</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {(["Android", "iOS", "PWA"] as Platform[]).map((item) => { const Icon = platformIcons[item]; return <span key={item} className="inline-flex items-center gap-2 rounded-full bg-white/75 px-5 py-2.5 text-sm font-semibold text-[#166526] shadow-sm"><Icon size={20} />{item}</span>; })}
              </div>
            </div>
            <div className="pointer-events-none absolute -right-[5%] bottom-[-16%] hidden h-[390px] w-[58%] lg:block">
              <div className="absolute right-[44%] top-[35px] h-[255px] w-[128px] rotate-[-10deg] rounded-[25px] border-[7px] border-[#08150d] bg-[#0a8f36] shadow-2xl"><div className="absolute left-1/2 top-1 h-4 w-12 -translate-x-1/2 rounded-b-xl bg-[#08150d]" /><span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white">ChatB</span></div>
              <div className="absolute right-[15%] top-[8px] h-[205px] w-[365px] rounded-xl border-[8px] border-[#15231a] bg-[#f5fff5] shadow-2xl"><div className="h-7 bg-[#0a7331]" /><div className="grid grid-cols-3 gap-3 p-6"><i className="h-14 rounded bg-[#d6f1d8]" /><i className="h-14 rounded bg-[#d6f1d8]" /><i className="h-14 rounded bg-[#d6f1d8]" /></div></div>
              <div className="absolute bottom-0 right-0 h-[160px] w-[430px] rounded-t-xl border-[7px] border-b-0 border-[#15231a] bg-[#f7fff7] shadow-2xl"><div className="h-7 bg-[#087a32]" /><div className="grid grid-cols-4 gap-2 p-5"><i className="h-10 rounded bg-[#d5f2d5]" /><i className="h-10 rounded bg-[#d5f2d5]" /><i className="h-10 rounded bg-[#d5f2d5]" /><i className="h-10 rounded bg-[#d5f2d5]" /></div></div>
            </div>
          </section>}

          {isPlatformPage && <section className="relative overflow-hidden rounded-[20px] border border-[#dcebdc] bg-[#f1faf0] px-8 py-10 sm:px-12"><div className="relative z-10 max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#16802d] shadow-sm">{(() => { const Icon = platformIcons[initialPlatform as Platform]; return <Icon size={18} />; })()}{initialPlatform} Apps</span><h1 className="mt-5 text-4xl font-bold tracking-[-0.045em] text-[#12351d] sm:text-5xl">Apps built for {initialPlatform}</h1><p className="mt-4 max-w-xl text-lg leading-7 text-[#435248]">Find ChatB tools optimized for {initialPlatform}. Install the apps your team needs to manage customers, operations, and growth.</p></div><div className="absolute -right-16 -top-24 h-80 w-80 rounded-full bg-[#c9efc5] opacity-80" /><div className="absolute -bottom-36 right-28 h-72 w-72 rounded-full bg-[#dff6d9]" /></section>}

          {section !== "discover" && <section className="rounded-[20px] border border-[#e3ebe4] bg-[#f4fbf2] px-8 py-10 sm:px-12"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#16802d]">ChatB App Store</p><h1 className="mt-2 text-4xl font-bold tracking-[-0.04em] text-[#12351d]">{section === "my-apps" ? "My Apps" : section === "updates" ? "Updates" : "Support"}</h1><p className="mt-3 max-w-2xl text-lg text-[#435248]">{section === "my-apps" ? "Manage the ChatB apps connected to your account." : section === "updates" ? "See the latest improvements and updates across ChatB apps." : "Get help choosing, installing, and using ChatB apps."}</p></section>}

          {section === "discover" && initialPlatform === "All" && <section className="mt-6" aria-labelledby="featured-heading">
            <div className="mb-4 flex items-center justify-between"><h2 id="featured-heading" className="text-2xl font-bold tracking-[-0.04em]">Featured Apps</h2><a href="#apps" className="flex items-center gap-2 text-base font-semibold text-[#0c7d23]">View All <ArrowRight size={21} /></a></div>
            <div className="grid gap-4 xl:grid-cols-3 sm:grid-cols-2">
              {featured.map((app) => <Link href={`/apps/${appSlug(app.name)}`} key={app.name} className="flex min-h-[150px] items-center gap-4 rounded-2xl border border-[#e5eae7] bg-white p-4 shadow-[0_4px_14px_rgba(22,41,28,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_7px_18px_rgba(22,41,28,0.1)]"><AppIcon app={app} /><div className="min-w-0 flex-1 self-stretch py-1"><h3 className="text-base font-bold leading-6">{app.name}</h3><p className="mt-1 text-sm leading-5 text-[#344151]">{app.description}</p><div className="mt-3 flex items-end justify-between gap-2"><PlatformList platforms={["Android", "iOS", "PWA"]} /><span className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold ${app.downloadUrl ? "bg-[#e1f8dc] text-[#137327]" : "bg-[#f1f3f1] text-[#68736b]"}`}>{app.downloadUrl ? "Get" : "Coming Soon"}</span></div></div></Link>)}
            </div>
          </section>}

          {section === "discover" && <section className="mt-8 pb-10" id="apps" aria-labelledby="all-apps-heading">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4"><h2 id="all-apps-heading" className="text-2xl font-bold tracking-[-0.04em]">{isPlatformPage ? `${initialPlatform} Apps` : "All Apps"}</h2>{!isPlatformPage && <div className="flex flex-wrap gap-2">{(["All", "Android", "iOS", "PWA"] as const).map((item) => <button key={item} onClick={() => setPlatform(item)} className={`flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium transition ${platform === item ? "border-[#0d7d28] bg-[#128b2e] text-white" : "border-[#dfe5e3] bg-white text-[#172334] hover:border-[#8ac58f]"}`}>{item === "All" ? <Check size={16} /> : (() => { const Icon = platformIcons[item]; return <Icon size={17} />; })()}{item}</button>)}</div>}</div>
            {visibleApps.length === 0 ? <div className="rounded-2xl border border-dashed border-[#cfd9d1] bg-white p-12 text-center text-[#566372]">No apps match your search.</div> : <div className="grid gap-4 lg:grid-cols-3 sm:grid-cols-2">{visibleApps.map((app) => <Link href={`/apps/${appSlug(app.name)}`} key={app.name} className="flex items-center gap-4 rounded-2xl border border-[#e5eae7] bg-white p-4 shadow-[0_3px_12px_rgba(22,41,28,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_7px_18px_rgba(22,41,28,0.1)]"><AppIcon app={app} /><div className="min-w-0 flex-1"><h3 className="text-base font-bold">{app.name}</h3><p className="mt-1 truncate text-sm text-[#3f4b59]">{app.description}</p><div className="mt-3 flex items-center justify-between gap-2"><PlatformList platforms={app.platforms} /><span className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold ${app.downloadUrl ? "bg-[#e1f8dc] text-[#137327]" : "bg-[#f1f3f1] text-[#68736b]"}`}>{app.downloadUrl ? "Get" : "Coming Soon"}</span></div></div></Link>)}</div>}
          </section>}

          {section === "my-apps" && <section className="mt-8 rounded-2xl border border-dashed border-[#cfd9d1] bg-white p-12 text-center"><Download className="mx-auto h-12 w-12 text-[#16802d]" /><h2 className="mt-4 text-2xl font-bold">No installed apps yet</h2><p className="mx-auto mt-2 max-w-md text-base text-[#566372]">Browse the App Store to find the right ChatB tools for your business.</p><a href="/apps" className="mt-6 inline-flex rounded-xl bg-[#128b2e] px-5 py-3 text-sm font-semibold text-white">Explore Apps</a></section>}
          {section === "updates" && <section className="mt-8 grid gap-4 md:grid-cols-2"><article className="rounded-2xl border border-[#e5eae7] bg-white p-6"><div className="flex items-center gap-3"><RefreshCw className="text-[#16802d]" /><h2 className="text-xl font-bold">Everything is up to date</h2></div><p className="mt-3 text-sm text-[#566372]">You are using the latest available versions of your ChatB apps.</p></article><article className="rounded-2xl border border-[#e5eae7] bg-white p-6"><div className="flex items-center gap-3"><Bell className="text-[#16802d]" /><h2 className="text-xl font-bold">Update notifications</h2></div><p className="mt-3 text-sm text-[#566372]">We’ll notify you when a new app version or important improvement is available.</p></article></section>}
          {section === "support" && <section className="mt-8 grid gap-4 md:grid-cols-3"><a href="/support" className="rounded-2xl border border-[#e5eae7] bg-white p-6 hover:border-[#8ac58f]"><Headphones className="text-[#16802d]" /><h2 className="mt-4 text-xl font-bold">Help centre</h2><p className="mt-2 text-sm text-[#566372]">Find answers and setup guidance.</p></a><a href="/support" className="rounded-2xl border border-[#e5eae7] bg-white p-6 hover:border-[#8ac58f]"><BookOpen className="text-[#16802d]" /><h2 className="mt-4 text-xl font-bold">App guides</h2><p className="mt-2 text-sm text-[#566372]">Learn how to get the most from ChatB.</p></a><a href="/support" className="rounded-2xl border border-[#e5eae7] bg-white p-6 hover:border-[#8ac58f]"><UsersRound className="text-[#16802d]" /><h2 className="mt-4 text-xl font-bold">Contact support</h2><p className="mt-2 text-sm text-[#566372]">Talk to the ChatB support team.</p></a></section>}
        </main>
      </div>
      <Footer wide />
    </div>
  );
}
