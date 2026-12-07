import PageHero from "@/components/PageHero";
import Heading from "@/components/Heading";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Book a free site visit or ask for a quote from Olawale Decorations Ltd., Abeokuta, Ogun State.",
};

export default function ContactPage() {
  const channels = [
    site.phone && { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    site.whatsapp && { label: "WhatsApp", value: `+${site.whatsapp}`, href: `https://wa.me/${site.whatsapp}` },
    site.email && { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "TikTok", value: "@olawale_konceptz", href: site.socials.tiktok },
    site.socials.instagram && { label: "Instagram", value: "Instagram", href: site.socials.instagram },
    site.socials.facebook && { label: "Facebook", value: "Facebook", href: site.socials.facebook },
  ].filter(Boolean);

  return (
    <>
      <PageHero
        crumb="CONTACT"
        en="Contact"
        label="Book a free site visit"
        intro="Building, renovating or just thinking about it? Tell us about your space. We’re happy to visit, measure and share ideas before you commit to anything."
      />

      <section id="form" className="section scroll-mt-24">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <aside>
            <p className="label-en">Reach us</p>
            <ul className="mt-6 border-t border-ink/15">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-ink/15">
                  <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center justify-between gap-6 py-5 hover:text-rose">
                    <span className="text-sm text-muted">{c.label}</span>
                    <span className="text-ink">{c.value}</span>
                  </a>
                </li>
              ))}
              <li className="flex items-center justify-between gap-6 border-b border-ink/15 py-5">
                <span className="text-sm text-muted">Studio</span>
                <span className="text-right text-ink">{site.address ?? site.city}</span>
              </li>
              {site.hours && (
                <li className="flex items-center justify-between gap-6 border-b border-ink/15 py-5">
                  <span className="text-sm text-muted">Hours</span>
                  <span className="text-ink">{site.hours}</span>
                </li>
              )}
            </ul>

            <div className="mt-12 rounded-[12px] bg-mist p-8">
              <p className="font-display text-2xl text-ink">What happens next</p>
              <ol className="mt-5 space-y-4 text-sm text-ink-light">
                {[
                  "We reply to arrange a convenient time to visit.",
                  "We visit, measure and talk through ideas, free of charge.",
                  "You get a design and a clear quote before any work starts.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-4">
                    <span className="font-en text-rose">{String(i + 1).padStart(2, "0")}</span> {t}
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-12">
              <p className="label-en">Service area</p>
              <p className="mt-4 font-display text-2xl text-ink">Ogun State</p>
              <p className="mt-1 text-sm text-ink-light">Abeokuta and surrounding areas</p>
              <p className="mt-6 font-display text-2xl text-ink">Elsewhere in Nigeria</p>
              <p className="mt-1 text-sm text-ink-light">Planning a project in another city? Get in touch and we’ll talk it through.</p>
            </div>
          </aside>

          <div>
            <h2 className="font-display text-4xl text-ink sm:text-5xl">Tell us about your space</h2>
            <p className="mt-4 text-ink-light">A few details help us come prepared. Fields marked * are required.</p>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section bg-paper scroll-mt-24">
        <div className="container-x grid gap-12 md:grid-cols-[1fr_2fr]">
          <Heading en="FAQ" label="Questions we often get" />
          <div className="js-slideup">
            <Faq />
          </div>
        </div>
      </section>
    </>
  );
}
