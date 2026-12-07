import LoopVideo from "./LoopVideo";

// Full-screen hero: three portrait reels side by side on wide screens,
// one full-bleed reel on phones (the footage is all shot vertically).
const reels = ["od-30", "od-45", "od-27"];

export default function HeroVideo() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink" aria-hidden="true">
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3">
        {reels.map((id, k) => (
          <div key={id} className={`relative overflow-hidden ${k !== 1 ? "hidden md:block" : ""}`}>
            <div className="hero-rise absolute inset-0" style={{ animationDelay: `${0.15 * k + 0.6}s` }}>
              <LoopVideo id={id} eager className="scale-105" />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(31,38,69,0.75),transparent_60%)]" />
    </div>
  );
}
