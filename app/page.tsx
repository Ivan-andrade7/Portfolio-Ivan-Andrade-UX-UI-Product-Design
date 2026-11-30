import { HomeNavbar, HomeFooter } from "@/components/HomeChrome";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Testimonials from "@/components/Testimonials";
import CtaFinal from "@/components/CtaFinal";
import Contact from "@/components/Contact";
import ScrollReveal from "@/components/ScrollReveal";
import PointerSpotlight from "@/components/PointerSpotlight";
import WindowName from "@/components/WindowName";
import "./home.css";

export default function Home() {
  return (
    <div className="portfolio-home">
      <WindowName name="ivan-portfolio" />
      <HomeNavbar />
      <ScrollReveal />
      <PointerSpotlight />
      <main id="contenido-principal" tabIndex={-1}>
        <Hero />
        <Projects />
        <Testimonials />
        <About />
        <Skills />
        <Experience />
        <Education />
        <CtaFinal />
        <Contact />
      </main>
      <HomeFooter />
    </div>
  );
}
