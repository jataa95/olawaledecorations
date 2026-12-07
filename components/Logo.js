export function LogoMark({ className = "", mono = false }) {
  // Roof mark from the business card: blue roof, red slanted roof, sparkle.
  const blue = mono ? "currentColor" : "var(--color-brand-blue)";
  const red = mono ? "currentColor" : "var(--color-brand-red)";
  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden="true">
      <path d="M8 66 L38 14 L44 18 L16 66 Z" fill={red} />
      <path d="M36 12 H74 L56 54 Z" fill={blue} />
      <path d="M78 14 H96 L66 60 H48 Z" fill={red} />
      <path d="M98 12 L118 50 L110 50 L94 20 Z" fill={blue} />
      <path d="M12 0 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z" fill={red} transform="translate(10 6) scale(.8)" />
    </svg>
  );
}

// Mark plus "Olawale Decorations" wordmark. `mono` draws the mark in the current text colour.
export default function Logo({ mono = false, className = "" }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <LogoMark className="h-[22px] w-auto" mono={mono} />
      <span className="text-[22px] font-semibold tracking-[-0.02em]">Olawale <span className="font-normal opacity-70">Decorations</span></span>
    </span>
  );
}
