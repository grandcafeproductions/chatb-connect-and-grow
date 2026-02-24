import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chatb.app";
const faviconVersion = "20260222";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ChatB - AI-Powered Chat Commerce Platform",
    template: "%s | ChatB",
  },
  description:
    "ChatB helps businesses manage WhatsApp, website, and social conversations with unified messaging, CRM workflows, and automation.",
  keywords: [
    "chat commerce",
    "whatsapp business",
    "customer messaging",
    "crm automation",
    "ecommerce automation",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ChatB - AI-Powered Chat Commerce Platform",
    description:
      "Unified messaging, CRM, and growth automation for modern businesses.",
    url: siteUrl,
    siteName: "ChatB",
    type: "website",
  },
  icons: {
    icon: `/favicon.ico?v=${faviconVersion}`,
    shortcut: `/favicon.ico?v=${faviconVersion}`,
    apple: `/favicon.ico?v=${faviconVersion}`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
