import About from "@/components/About";
import Career from "@/components/Career";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import SectionWheel from "@/components/SectionWheel";
import Sheet from "@/components/Sheet";
import Skills from "@/components/Skills";

export default function Page() {
  return (
    <div className="home">
      <div className="opening">
        <Hero />
        <Sheet />
      </div>
      <Overview />
      <Skills />
      <About />
      <Career />
      <Contact />
      <SectionWheel />
    </div>
  );
}
