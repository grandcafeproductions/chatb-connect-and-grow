import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chatb.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/unified-messaging",
    "/apps",
    "/apps/android",
    "/apps/ios",
    "/apps/pwa",
    "/apps/my-apps",
    "/apps/updates",
    "/apps/support",
    "/apps/students-attendance-admin",
    "/apps/staff-attendance-admin",
    "/apps/face-attendance-app-admin",
    "/apps/field-line-operations",
    "/apps/staff-attendance-staff",
    "/apps/ecommerce",
    "/apps/pos",
    "/apps/messenger",
    "/local-business",
    "/instagram-automation",
    "/whatsapp-automation",
    "/travel-and-tourism",
    "/online-restorent",
    "/ecommerce",
    "/offline-stores",
    "/delivery-business",
    "/attendance-overview",
    "/attendance-overview/attendance",
    "/attendance-overview/students",
    "/privacy-policy",
    "/terms-of-service",
    "/cancellation-policy",
    "/cookie-policy",
    "/data-deletion-instructions",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
