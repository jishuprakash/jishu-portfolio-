import { Suspense } from "react";
import About from "@/components/About";
import Contact from "@/components/Contact";
import CursorGlow from "@/components/CursorGlow";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <div className="relative overflow-x-hidden bg-[#0a0a0f]">
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Suspense fallback={<div className="section-padding text-slate-400">Loading sections...</div>}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
