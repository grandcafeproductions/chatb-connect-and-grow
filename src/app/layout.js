import { Inter } from "next/font/google";
// import localFont from "next/font/local";
import "./globals.css";
import SocketNotificationSound from "@/lib/socket/socketNotificationSound";
import { SnackbarProvider } from "@/context/userSnackbarContext";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chatb.app";
const faviconVersion = "20260222";


// const geistSans = localFont({
//   src: "./fonts/GeistVF.woff",
//   variable: "--font-geist-sans",
//   weight: "100 900",
// });
// const geistMono = localFont({
//   src: "./fonts/GeistMonoVF.woff",
//   variable: "--font-geist-mono",
//   weight: "100 900",
// });

export const metadata = {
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

export default function RootLayout({ children }) {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-6FHTZ7EWR8";
  return (
    <html lang="en">
      <body
        className={`${inter.className}`}
        // className={`${inter.className} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SnackbarProvider>
          {children}
        </SnackbarProvider>
        <SocketNotificationSound />

        {/* Lucky Orange */}
        <Script
          async
          defer
          src="https://tools.luckyorange.com/core/lo.js?site-id=abeb832a"
        />

        {/* OneSignal */}
        <Script
          src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"
          async
        />

        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </body>
      {/* <body className={inter.className}>{children}</body> */}
    </html>
  );
}
