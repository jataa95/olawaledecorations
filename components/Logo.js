import { useId } from "react";

// Roof mark, redrawn as vector shapes from the company logo: blue and red
// roofs, two windows, sparkles. The window bars are cut out, so they show
// whatever is behind the mark. `mono` draws it in the current text colour.
export function LogoMark({ className = "", mono = false }) {
  const id = useId().replace(/:/g, "");
  const blue = mono ? "currentColor" : "#1f2bbf";
  const red = mono ? "currentColor" : "#ee1424";
  const navy = mono ? "currentColor" : "#1b227b";
  const wine = mono ? "currentColor" : "#831726";
  return (
    <svg viewBox="405 247 220 95" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}l`} x1="452" y1="278" x2="430" y2="300" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mono ? "currentColor" : "#7f1520"} /><stop offset=".55" stopColor={red} /></linearGradient>
        <linearGradient id={`${id}r`} x1="588" y1="290" x2="606" y2="320" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mono ? "currentColor" : "#141f78"} /><stop offset="1" stopColor={blue} /></linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="270" x2="0" y2="336" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={navy} /><stop offset=".35" stopColor={navy} stopOpacity=".85" /><stop offset="1" stopColor={navy} stopOpacity="0" /></linearGradient>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="405" y="247" width="220" height="95">
          <rect x="405" y="247" width="220" height="95" fill="#fff" />
          <path d="M469.2 310.8 L471.4 314.2 L471.4 340.5 L469.2 340.5 Z M460 330.2 H480.5 V332.2 H460 Z M568.6 318 L570.2 315.6 L570.2 331.5 L568.6 331.5 Z M568.6 318.6 H575.5 V320.2 H568.6 Z" fill="#000" />
        </mask>
      </defs>
      <path d="M445 249.5 L446.4 255.6 L452 257.2 L446.4 258.8 L445 265 L443.6 258.8 L438 257.2 L443.6 255.6 Z M435.8 264 L436.7 267.4 L440 268.3 L436.7 269.2 L435.8 272.6 L434.9 269.2 L431.6 268.3 L434.9 267.4 Z" fill={red} />
      <path d="M408.5 340.5 L447.5 275.8 L453 282.6 L419.8 340.5 Z" fill={`url(#${id}l)`} />
      <path d="M452 270 L535.5 270 L543.5 284 L509 340.5 L495 340.5 Z" fill={blue} />
      <path d="M524 270 L535.5 270 L543.5 284 L509 340.5 L507 337 Z" fill={`url(#${id}s)`} />
      <path d="M549.5 284.8 L584.5 284.8 L550.5 340.5 L516.5 340.5 Z" fill={red} />
      <path d="M549.5 284.8 L560.5 284.8 L524 340.5 L516.5 340.5 Z" fill={wine} />
      <path d="M584.5 292.5 L588.8 288 L621.5 340.5 L611.5 340.5 Z" fill={`url(#${id}r)`} />
      <g mask={`url(#${id}m)`}>
        <path d="M460 296.5 L480.5 328.5 L480.5 340.5 L460 340.5 Z" fill={red} />
        <path d="M470.6 313 L480.5 328.5 L480.5 340.5 L470.6 340.5 Z" fill={wine} />
        <path d="M575.5 307.5 L575.5 331.5 L561.5 331.5 Z" fill={blue} />
        <path d="M569.2 317.5 L561.5 331.5 L569.2 331.5 Z" fill={navy} />
      </g>
    </svg>
  );
}

// Mark plus "Olawale Decorations" wordmark. `mono` draws the mark in the current text colour.
export default function Logo({ mono = false, className = "" }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <LogoMark className="h-[26px] w-auto" mono={mono} />
      <span className="text-[22px] font-semibold tracking-[-0.02em]">Olawale <span className="font-normal opacity-70">Decorations</span></span>
    </span>
  );
}
