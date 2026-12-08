// "Built by ojdzn" credit, a plain text link below the site footer.
export default function OjdznCredit({ from }) {
  const href = `https://ojdzn.vercel.app/${from ? `?ref=${encodeURIComponent(from)}` : ""}`;
  return (
    <div className="relative z-[1] bg-coal pb-6 text-center">
      <a href={href} target="_blank" rel="noopener" className="font-label text-[13px] text-sand underline-offset-4 transition-colors hover:text-white hover:underline">
        Built by ojdzn
      </a>
    </div>
  );
}
