"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LogoMark } from "../Logo";
import { philosophy } from "@/data/site";

// The studio's own principles, shown in a card slider. No client quotes are
// invented: these are the company's words about how it works.
export default function Principles() {
  const [i, setI] = useState(0);
  const s = philosophy[i];
  const go = (d) => setI((v) => (v + d + philosophy.length) % philosophy.length);

  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="wrap">
        <p className="rv eyebrow text-center">(Principles)</p>
        <h2 className="rv display mt-3 text-center">What we stand by</h2>
        <div className="rv mx-auto mt-14 grid max-w-[880px] sm:grid-cols-[1.6fr_1fr]">
          <div key={i} className="fade-in flex flex-col justify-between gap-10 bg-beige p-6 sm:p-8">
            <div>
              <p className="font-label text-[13px] font-semibold text-stone">({s.no} / {String(philosophy.length).padStart(2, "0")})</p>
              <p className="mt-4 text-[clamp(1.2rem,1.9vw,1.5rem)] font-medium leading-[1.35]">{s.text}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-paper"><LogoMark className="h-4 w-auto" /></span>
              <span>
                <span className="block text-[16px] font-medium">{s.title.replace(/\.$/, "")}</span>
                <span className="block text-[14px] text-stone">Olawale Decorations · how we work</span>
              </span>
            </div>
          </div>
          <div className="relative aspect-[4/5] bg-coal sm:aspect-auto">
            <Image key={s.image} src={s.image} alt="" fill sizes="(min-width: 640px) 340px, 100vw" className="fade-in object-cover" />
          </div>
        </div>
        <div className="mt-8 flex justify-center gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous principle" className="flex h-10 w-10 items-center justify-center bg-accent text-white hover:bg-accent-dark"><ArrowLeft size={16} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next principle" className="flex h-10 w-10 items-center justify-center bg-accent text-white hover:bg-accent-dark"><ArrowRight size={16} /></button>
        </div>
      </div>
    </section>
  );
}
