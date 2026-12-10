"use client";

import { usePathname } from "next/navigation";

export default function ChatWidgetVisibility({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/apps" || pathname.startsWith("/apps/")) {
    return null;
  }

  return children;
}
