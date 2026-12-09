import { site } from "@/data/site";

// Page metadata with a canonical link and a share card. Next.js replaces the
// layout's openGraph object rather than merging it, so every page passes the
// full set through here.
export function pageMeta({ title, description, path, image = "/og/site.jpg", alt }) {
  const shareTitle = title ? `${title} | ${site.shortName}` : `${site.shortName} | Interior & Exterior Design, Lagos`;
  const images = [{ url: image, width: 1200, height: 630, alt: alt ?? shareTitle }];
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_NG", siteName: site.shortName, url: path, title: shareTitle, description, images },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}
