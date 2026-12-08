"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import MediaLightbox from "./MediaLightbox";
import { photo } from "@/data/site";

// A project's photos: first one large, the rest in a row; any opens the viewer.
export default function PhotoGrid({ names, title }) {
  const [index, setIndex] = useState(null);
  const items = names.map((n, i) => ({ src: photo(n), title, alt: `${title}, photo ${i + 1} of ${names.length}` }));
  return (
    <>
      <ul className={`grid gap-3 lg:gap-4 ${names.length === 1 ? "" : names.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
        {names.map((n, i) => (
          <li key={n}>
            <button type="button" onClick={() => setIndex(i)} className="group relative block aspect-[3/4] w-full overflow-hidden bg-beige" aria-label={`Open ${items[i].alt}`}>
              <Image src={photo(n, true)} alt={items[i].alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center bg-paper/90 text-ink opacity-0 transition-opacity group-hover:opacity-100"><Expand size={15} /></span>
            </button>
          </li>
        ))}
      </ul>
      <MediaLightbox items={items} index={index} setIndex={setIndex} />
    </>
  );
}
