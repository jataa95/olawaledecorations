import { site } from "@/data/site";

// Floating WhatsApp shortcut, bottom right on every page.
export default function WhatsAppButton() {
  if (!site.whatsapp) return null;
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Olawale Decorations, I'd like to ask about a project.")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-[60] flex h-14 items-center gap-3 rounded-full bg-[#25D366] pl-4 pr-4 text-white shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:pr-6 sm:bottom-8 sm:right-8"
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.2-.6-6-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.9-1.9-6.1 0-6 4.9-10.7 11.1-10.7S27 9.4 27 15.4s-4.9 11-11 11zm6-8c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2l-1 1.3c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.1 2.9 1.1 3.5.9 4.1.9.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.3-.3-.4-.6-.5z" />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm tracking-[0.05em] transition-all duration-500 group-hover:max-w-40">
        Chat on WhatsApp
      </span>
    </a>
  );
}
