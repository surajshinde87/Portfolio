import React from "react";
import { motion } from "framer-motion";

export const About = () => (
  <section id="about" className="section-light py-28">
    <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[.7fr_1.3fr] lg:px-10">
      <div><p className="eyebrow">A little about me</p><h2 className="section-heading">A developer who<br/><span className="text-neutral-400">thinks beyond code.</span></h2></div>
      <motion.div initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="max-w-3xl">
        <p className="text-2xl leading-relaxed tracking-tight text-neutral-800 sm:text-3xl">Good software starts with understanding how people work. I look for the friction in a process, understand the people using it, and turn that into a dependable digital product.</p>
        <p className="mt-7 text-base leading-8 text-neutral-500">My work spans business applications, workflow tools, APIs and user-facing products. I’m comfortable across the stack, with a strong foundation in Java and Spring Boot alongside React and TypeScript. I lead projects personally and can collaborate with trusted developer friends when a project needs a broader team.</p>
        <div className="mt-10 grid gap-6 border-t border-neutral-200 pt-7 sm:grid-cols-3">
          <div><p className="text-3xl font-semibold">01</p><p className="mt-2 text-sm text-neutral-500">Understand the real problem</p></div>
          <div><p className="text-3xl font-semibold">02</p><p className="mt-2 text-sm text-neutral-500">Build the right solution</p></div>
          <div><p className="text-3xl font-semibold">03</p><p className="mt-2 text-sm text-neutral-500">Support it beyond launch</p></div>
        </div>
      </motion.div>
    </div>
  </section>
);