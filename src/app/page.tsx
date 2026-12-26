import { Navbar, Footer } from "@/components";
import Hero from "./hero";
import CaseStudies from "./case-studies";
import Products from "./products";
import Skills from "./skills";
import WithAI from "./with-ai";
import Resume from "./resume";
import Projects from "./projects";
import Contact from "./contact";

export default function Portfolio() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <CaseStudies />
        <Products />
        <Skills />
        <WithAI />
        <Resume />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
