import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Eyebrow({ children, className = "" }) {
  return <p className={`eyebrow ${className}`}>({children})</p>;
}

// Orange square button. External links open in a new tab.
export function Button({ href, children, external, className = "", ...rest }) {
  const inner = (
    <>
      {children}
      <ArrowRight size={15} strokeWidth={2.2} />
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={`btn ${className}`} {...rest}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={`btn ${className}`} {...rest}>
      {inner}
    </Link>
  );
}

// Label, big title and an optional action on the right.
export function SectionHead({ eyebrow, title, action, center = false, dark = false, as: Tag = "h2", className = "" }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      {eyebrow && <Eyebrow className={`rv ${dark ? "!text-white/70" : ""}`}>{eyebrow}</Eyebrow>}
      <div className={`mt-3 flex flex-col gap-6 ${center ? "items-center" : "sm:flex-row sm:items-end sm:justify-between"}`}>
        <Tag className={`rv display ${dark ? "text-white" : ""}`}>{title}</Tag>
        {action && <div className="rv shrink-0 sm:pb-3">{action}</div>}
      </div>
    </div>
  );
}
