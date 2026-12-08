import Link from "next/link";
import FooterMessage from "./FooterMessage";
import { LogoMark } from "./Logo";
import { nav, services, site, waLink } from "@/data/site";

const head = "font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-sand";
const item = "text-[16px] font-medium text-white/75 transition-colors hover:text-accent";

// Centred footer: call to action and quick message, link columns, the
// full wordmark and the legal line.
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-[1] overflow-hidden bg-coal text-center text-white">
      <div className="wrap pt-20 sm:pt-28">
        <div className="flex flex-col items-center border-b border-white/10 pb-16 sm:pb-20">
          <p className={head}>(Start a project)</p>
          <h2 className="mt-5 max-w-[16ch] text-[clamp(2.4rem,5.4vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            Have a space in mind? Let&rsquo;s build it.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waLink(`Hello ${site.shortName}, I'd like to talk about my space.`)} target="_blank" rel="noreferrer" className="btn">
              WhatsApp the team
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href={site.phoneHref} className="inline-flex items-center border border-white/25 px-5 py-3 font-label text-[14px] font-semibold transition-colors hover:border-white hover:bg-white hover:text-ink">
              Call {site.phone}
            </a>
          </div>
          <div className="mt-12 w-full max-w-md text-left">
            <p className={`${head} text-center`}>(Or leave a quick message)</p>
            <div className="mt-4"><FooterMessage /></div>
            <p className="mt-3 text-center text-[14px] text-ash">One line is enough. It opens in WhatsApp, ready to send.</p>
          </div>
        </div>

        <div className="mx-auto grid max-w-[60rem] grid-cols-2 gap-10 py-16 sm:grid-cols-4">
          <div>
            <p className={head}>Pages</p>
            <ul className="mt-5 space-y-2">
              {nav.map((l) => <li key={l.href}><Link href={l.href} className={item}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className={head}>Services</p>
            <ul className="mt-5 space-y-2">
              {services.map((s) => <li key={s.id}><Link href={`/services#${s.id}`} className={item}>{s.category}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className={head}>Contact</p>
            <ul className="mt-5 space-y-2 text-[16px] font-medium text-white/75">
              <li><a href={site.phoneHref} className={item}>{site.phone}</a></li>
              <li><a href={waLink()} target="_blank" rel="noreferrer" className={item}>WhatsApp</a></li>
              <li><a href={site.socials.tiktok} target="_blank" rel="noreferrer" className={item}>TikTok</a></li>
              <li>{site.city}</li>
            </ul>
          </div>
          <div>
            <p className={head}>Company</p>
            <ul className="mt-5 space-y-2 text-[16px] font-medium text-white/75">
              <li>{site.name}</li>
              <li>RC {site.rcNumber}</li>
              <li>{site.tagline}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="wrap" aria-hidden="true">
        <div className="flex flex-col items-center border-t border-white/10 pt-12">
          <LogoMark className="h-[clamp(36px,5vw,64px)] w-auto" />
          <p className="mt-5 select-none text-[clamp(2.8rem,10.5vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.045em]">
            Olawale <span className="text-white/35">Decorations</span>
          </p>
          <p className="mt-6 font-label text-[13px] font-semibold uppercase tracking-[0.2em] text-sand">{site.slogan}</p>
        </div>
      </div>

      <div className="wrap">
        <div className="mt-10 flex flex-col items-center gap-1 border-t border-white/10 py-6 text-[13px] font-medium text-sand">
          <p>&copy; {year} {site.name} All rights reserved.</p>
          <p>{site.tagline} &middot; {site.city}</p>
        </div>
      </div>
    </footer>
  );
}
