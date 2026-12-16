import React from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Experience } from "./components/Experience";
import { Services } from "./components/Services";
import { Process } from "./components/Process";
import { ProjectBrief } from "./components/ProjectBrief";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-950 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Process />
        <About />
        <Experience />
        <Skills />
        <ProjectBrief />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}