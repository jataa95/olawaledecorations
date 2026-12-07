"use client";

import { useState } from "react";
import { Building2, CookingPot, Frame, Layers, Lightbulb, Sofa } from "lucide-react";
import LoopVideo from "./LoopVideo";
import { services } from "@/data/site";

const Icons = { Building2, CookingPot, Frame, Layers, Lightbulb, Sofa };

// Row of video panels; the hovered (or tapped) one widens and shows its name.
export default function ServiceAccordion() {
  const [on, setOn] = useState(0);
  return (
    <ul className="fade-in flex h-[42svh] gap-2 sm:h-[48svh]" onMouseLeave={() => {}}>
      {services.map((s, i) => {
        const Icon = Icons[s.icon] ?? Layers;
        const active = on === i;
        return (
          <li
            key={s.id}
            onMouseEnter={() => setOn(i)}
            onClick={() => setOn(i)}
            className={`relative cursor-pointer overflow-hidden rounded-[14px] bg-coal transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] ${active ? "grow-[6]" : "grow"}`}
            style={{ flexBasis: 0 }}
          >
            <LoopVideo id={s.video} eager />
            <div className={`absolute inset-0 transition-colors duration-700 ${active ? "bg-black/10" : "bg-black/45"}`} />
            <a href={`#${s.id}`} className="absolute bottom-3 left-3 flex items-center gap-2 whitespace-nowrap text-[12px] text-white" tabIndex={active ? 0 : -1}>
              <Icon size={15} strokeWidth={1.6} />
              <span className={`transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`}>{s.title}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
