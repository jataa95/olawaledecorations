import { siteUrl } from "./url";
import { faqs, services, site } from "@/data/site";

// Structured data (schema.org JSON-LD) that tells search engines who the
// business is, what it offers and how pages relate. Only facts already shown
// on the site go in here.
const org = `${siteUrl}/#business`;

export function businessSchema() {
  const sameAs = Object.values(site.socials).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": org,
    name: site.name,
    alternateName: site.shortName,
    slogan: site.slogan,
    description: "Interior and exterior design and build in Lagos, Nigeria: POP ceilings, lighting, feature walls, kitchens, wardrobes, fit-outs and facades.",
    url: siteUrl,
    logo: `${siteUrl}/icons/icon-512.png`,
    image: `${siteUrl}/og/site.jpg`,
    telephone: site.phoneHref.replace("tel:", ""),
    ...(site.email && { email: site.email }),
    address: { "@type": "PostalAddress", ...(site.address && { streetAddress: site.address }), addressLocality: "Lagos", addressRegion: "Lagos", addressCountry: "NG" },
    areaServed: [{ "@type": "City", name: "Lagos" }, { "@type": "Country", name: "Nigeria" }],
    identifier: { "@type": "PropertyValue", propertyID: "CAC RC", value: site.rcNumber },
    ...(sameAs.length && { sameAs }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.text, url: `${siteUrl}/services#${s.id}` },
      })),
    },
  };
}

export function websiteSchema() {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": `${siteUrl}/#website`, name: site.shortName, url: siteUrl, publisher: { "@id": org } };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function servicesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Services",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Service", name: s.title, description: s.long ?? s.text, url: `${siteUrl}/services#${s.id}`, provider: { "@id": org }, areaServed: "Lagos, Nigeria" },
    })),
  };
}

export function breadcrumbSchema(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path}` })),
  };
}

export function projectSchema(p, images) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.text,
    url: `${siteUrl}/work/${p.slug}`,
    image: images.map((i) => `${siteUrl}${i}`),
    keywords: p.tags.join(", "),
    creator: { "@id": org },
  };
}
