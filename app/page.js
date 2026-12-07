import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import ServicesScroll from "@/components/home/ServicesScroll";
import WorkStack from "@/components/home/WorkStack";
import Principles from "@/components/home/Principles";
import GalleryTeaser from "@/components/home/GalleryTeaser";
import FaqList from "@/components/home/FaqList";
import ProjectStrip from "@/components/home/ProjectStrip";
import { faqs } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesScroll />
      <WorkStack />
      <Principles />
      <GalleryTeaser />
      <section className="bg-white pt-10">
        <div className="wrap">
          <h2 className="rise overflow-hidden whitespace-nowrap pb-[0.04em] text-[clamp(3.6rem,15.5vw,15.5rem)] font-medium leading-[0.85] tracking-[-0.055em]">
            <span>QUESTIONS</span>
          </h2>
          <div className="mt-6">
            <FaqList items={faqs.slice(0, 5)} />
          </div>
        </div>
      </section>
      <ProjectStrip />
    </>
  );
}
