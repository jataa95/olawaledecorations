"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

// Counts the clicks that turn into enquiries: WhatsApp, phone and email
// links anywhere on the site. Buttons that open WhatsApp from script call
// trackLead themselves, and links that do so carry data-tracked.
export function trackLead(channel, from) {
  track("Lead", { channel, from: from ?? window.location.pathname });
}

export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a || a.hasAttribute("data-tracked")) return;
      const href = a.getAttribute("href");
      if (href.startsWith("https://wa.me") || href.includes("whatsapp.com")) trackLead("whatsapp");
      else if (href.startsWith("tel:")) trackLead("phone");
      else if (href.startsWith("mailto:")) trackLead("email");
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
