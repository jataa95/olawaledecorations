import Image from "next/image";
import Clock from "@/components/Clock";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import { Eyebrow } from "@/components/ui";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Contact",
  description: "Book a free site visit or send a brief to Olawale Decorations Ltd., Lagos, Nigeria.",
  path: "/contact",
  image: "/og/contact.jpg",
});

export default function ContactPage() {
  const info = [
    ["Call us", <a key="p" href={site.phoneHref} className="hover:text-accent">{site.phone}</a>],
    ["WhatsApp", <a key="w" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-accent">Chat with the team</a>],
    ["Based in", site.city],
    ["Local time", <Clock key="c" />],
    ["TikTok", <a key="t" href={site.socials.tiktok} target="_blank" rel="noreferrer" className="hover:text-accent">@olawale_konceptz</a>],
  ];
  return (
    <>
      <section className="pb-24 pt-32 sm:pb-32 sm:pt-40">
        <div className="wrap">
          <Eyebrow className="fade-in">Contact</Eyebrow>
          <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="fade-in display">Get in touch</h1>
            <p className="fade-in max-w-[22rem] font-label text-[15px] font-medium uppercase text-sand lg:pb-3" style={{ animationDelay: ".15s" }}>
              Let’s talk about your space and bring your ideas to life.
            </p>
          </div>
          <div className="fade-in relative mt-10 aspect-[16/9] overflow-hidden bg-beige sm:aspect-[16/6]" style={{ animationDelay: ".2s" }}>
            <Image src="/images/kitchen-splashback-wide.webp" alt="Crew member fitting a marble-look kitchen splashback under warm LED lines" fill preload sizes="100vw" className="object-cover object-[center_45%]" />
          </div>

          <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_2fr]">
            <dl className="rv space-y-7">
              {info.map(([k, v]) => (
                <div key={k}>
                  <dt className="font-label text-[13px] font-semibold uppercase text-stone">({k})</dt>
                  <dd className="mt-1 text-[18px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="rv"><ContactForm /></div>
          </div>
        </div>
      </section>
      <Faq />
    </>
  );
}
