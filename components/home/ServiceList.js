"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SectionHead } from "../ui";
import { services } from "@/data/site";

// Big service names on the right; hovering one swaps the picture on the left.
export default function ServiceList() {
  const [a, setA] = useState(0);
  return (
    <section className="bg-paper pb-24 sm:pb-32">
      <div className="wrap">
        <SectionHead eyebrow="Service" title="Our service" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div className="rv lg:sticky lg:top-24 lg:self-start">
            <div className="relative aspect-[4/5] w-full max-w-[300px] overflow-hidden bg-coal">
              {services.map((s, i) => (
                <div key={s.id} className={`absolute inset-0 transition-opacity duration-700 ${a === i ? "opacity-100" : "opacity-0"}`}>
                  <Image src={s.image.replace("/photos/", "/photos/sm/")} alt={s.title} fill sizes="300px" className="object-cover" />
                </div>
              ))}
            </div>
            <h3 className="mt-6 text-[clamp(1.5rem,2.2vw,2rem)] font-semibold uppercase">Our method</h3>
            <p className="mt-3 max-w-sm text-[18px] font-medium leading-[1.45] text-sand">
              We plan the ceiling, the light and the walls as one design, then the same crew builds all of it. You deal with one team, one quote and one schedule.
            </p>
          </div>
          <ul className="border-t border-line">
            {services.map((s, i) => (
              <li key={s.id} className="rv border-b border-line">
                <Link
                  href={`/services#${s.id}`}
                  onMouseEnter={() => setA(i)}
                  onFocus={() => setA(i)}
                  className={`flex items-start gap-2 py-3 text-[clamp(1.9rem,4.4vw,4rem)] font-bold leading-[1.2] tracking-[-0.01em] transition-colors duration-300 ${a === i ? "text-ink" : "text-stone hover:text-ink"}`}
                >
                  {s.category}
                  <sup className="mt-[0.35em] text-[0.38em] font-semibold">({String(i + 1).padStart(2, "0")})</sup>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
