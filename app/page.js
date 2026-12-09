import Hero from "@/components/home/Hero";
import Belief from "@/components/home/Belief";
import AboutBlock from "@/components/home/AboutBlock";
import LatestProjects from "@/components/home/LatestProjects";
import FeaturedProject from "@/components/home/FeaturedProject";
import Sectors from "@/components/home/Sectors";
import ServiceList from "@/components/home/ServiceList";
import Showreel from "@/components/home/Showreel";
import Principles from "@/components/home/Principles";
import HomeCta from "@/components/home/HomeCta";
import ProcessPanels from "@/components/ProcessPanels";
import Faq from "@/components/Faq";
import { SectionHead } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema()} />
      <Hero />
      <Belief />
      <AboutBlock />
      <FeaturedProject />
      <Sectors />
      <LatestProjects />
      <ServiceList />
      <Showreel />
      <section className="bg-paper py-24 sm:py-32">
        <div className="wrap">
          <SectionHead eyebrow="Process" title="How do we work" />
          <ProcessPanels />
        </div>
      </section>
      <Principles />
      <Faq />
      <HomeCta />
    </>
  );
}
