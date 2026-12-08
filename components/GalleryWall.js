"use client";

import { useState } from "react";
import Image from "next/image";
import MediaLightbox from "./MediaLightbox";
import { photo, projects, works } from "@/data/site";

// Masonry wall of photos; opens in a lightbox.
const all = [
  ...works.map((w) => ({ kind: "photo", src: w.src, thumb: w.thumb, title: w.title, caption: w.caption, alt: w.alt })),
  ...projects.flatMap((p) => (p.photos ?? []).map((n, i) => ({ kind: "photo", src: photo(n), thumb: photo(n, true), title: p.title, slug: p.slug, alt: `${p.title}, photo ${i + 1}` }))),
].sort((a, b) => (a.title > b.title ? 1 : -1));

export default function GalleryWall() {
  const [index, setIndex] = useState(null);

  return (
    <>
      <ul className="columns-2 gap-3 sm:columns-3 lg:columns-4 lg:gap-4">
        {all.map((m, i) => (
          <li key={m.src} className="fade-in mb-3 break-inside-avoid lg:mb-4">
            <button type="button" onClick={() => setIndex(i)} className="group relative block w-full overflow-hidden bg-beige text-left">
              <Image src={m.thumb ?? m.src} alt={m.alt ?? m.title} width={720} height={960} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10 text-[12px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                <span className="block truncate">{m.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <MediaLightbox items={all} index={index} setIndex={setIndex} />
    </>
  );
}
