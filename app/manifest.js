import { site } from "@/data/site";

// Lets phones add the site to the home screen with the right name and icon.
export default function manifest() {
  return {
    name: site.name,
    short_name: site.shortName,
    description: "Interior and exterior design and build in Lagos, Nigeria.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f7f3",
    theme_color: "#f8f7f3",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
