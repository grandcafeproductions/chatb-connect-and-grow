import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ChatB",
    short_name: "ChatB",
    description: "AI-powered chat commerce platform for modern businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f201b",
    theme_color: "#1ec9a2",
    icons: [
      {
        src: "/favicon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
