import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { site, waLink } from "@/data/site";

export const metadata = { title: "Page not found", robots: { index: false } };

const links = [
  ["Our work", "/work", "Homes, restaurants, lounges and shops"],
  ["Services", "/services", "Ceilings, lighting, walls, kitchens and more"],
  ["Gallery", "/gallery", "Every photo, in one place"],
  ["Contact", "/contact", "Book a free site visit"],
];

// Shown for any address that doesn't exist, and for project pages that have
// been removed. Points people back to the pages that matter.
export default function NotFound() {
  return (
    <section className="pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
        <div>
          <Eyebrow className="fade-in">Error 404</Eyebrow>
          <h1 className="fade-in display mt-3">This room<br />isn&rsquo;t built yet</h1>
          <p className="fade-in mt-6 max-w-[34rem] text-[17px] leading-[1.55] text-stone" style={{ animationDelay: ".1s" }}>
            The page you were looking for has moved or never existed. Try one of these, or send us a message and we&rsquo;ll point you the right way.
          </p>
          <ul className="fade-in mt-10 border-t border-line" style={{ animationDelay: ".2s" }}>
            {links.map(([label, href, text]) => (
              <li key={href} className="border-b border-line">
                <Link href={href} className="group flex items-center gap-4 py-4">
                  <span className="text-[clamp(1.2rem,1.8vw,1.5rem)] font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent">{label}</span>
                  <span className="hidden text-[14px] text-stone sm:block">{text}</span>
                  <ArrowRight size={18} className="ml-auto transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="fade-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}>
            <Button href="/">Back to the home page</Button>
            <a href={waLink(`Hello ${site.shortName}, I couldn't find a page on your website.`)} target="_blank" rel="noreferrer" className="inline-flex items-center border border-line px-5 py-3 font-label text-[14px] font-semibold transition-colors hover:border-ink">
              Ask on WhatsApp
            </a>
          </div>
        </div>
        <div className="fade-in relative aspect-[4/5] overflow-hidden bg-beige" style={{ animationDelay: ".15s" }}>
          <Image src="/photos/rooftop-in-progress.webp" alt="A lounge ceiling with light lines, still being built" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
