import Image from "next/image";
import { Button } from "../ui";
import { site } from "@/data/site";

const pics = ["/images/marble-hall-chandelier.webp", "/images/stair-chandelier.webp", "/images/hotel-desk.webp", "/images/facade-night.webp"];

// Closing call to action on a dark band with a row of photos.
export default function HomeCta() {
  return (
    <section className="relative overflow-hidden bg-coal pt-24 text-white sm:pt-32">
      <Image src="/showreel/showreel-bg.webp" alt="" fill sizes="100vw" className="object-cover opacity-25" />
      <div className="wrap relative text-center">
        <h2 className="rv mx-auto max-w-[60rem] text-[clamp(2.3rem,5.6vw,5rem)] font-bold uppercase leading-[1.05]">
          <span className="bg-gradient-to-r from-sand to-ash bg-clip-text text-transparent">Your next room starts with </span>
          <span className="text-accent">the ceiling.</span>
        </h2>
        <p className="rv mx-auto mt-6 max-w-md font-label text-[18px] text-paper/90">
          Tell us about your space. We visit, measure and send a clear quote before any work starts.
        </p>
        <div className="rv mt-8">
          <Button href={`https://wa.me/${site.whatsapp}`} external>Start a conversation</Button>
        </div>
      </div>
      <div className="relative mx-auto mt-16 grid max-w-[1440px] grid-cols-2 items-end gap-3 px-3 sm:grid-cols-4 sm:gap-4">
        {pics.map((src, i) => (
          <div key={src} className={`rv relative overflow-hidden ${i % 2 ? "aspect-[4/5]" : "aspect-[3/4]"} ${i > 1 ? "hidden sm:block" : ""}`} style={{ transitionDelay: `${i * 0.08}s` }}>
            <Image src={src} alt="" fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
