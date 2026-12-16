import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export const Hero = () => (
  <section id="home" className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#080808] text-white pt-24">
    <div className="absolute inset-0 hero-grid opacity-30" />
    <div className="absolute -right-40 top-24 h-[34rem] w-[34rem] rounded-full border border-white/10" />
    <div className="absolute -right-20 top-44 h-[26rem] w-[26rem] rounded-full border border-white/10" />
    <div className="absolute right-20 top-64 h-64 w-64 rounded-full bg-white/[0.04] blur-3xl" />
    <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-[1.2fr_.8fr] lg:px-10">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <p className="mb-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[.28em] text-neutral-400"><span className="h-px w-8 bg-white" /> Independent developer · India & worldwide</p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-.055em] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
          I turn business<br />problems into <span className="text-neutral-500">software.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-400 sm:text-xl">
          I’m Suraj Shinde, a Fullstack Software Developer. I design and build complete web applications — from the first conversation and system architecture to a product your team can use every day.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#contact" className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition hover:bg-neutral-200">Discuss your project <ArrowUpRight size={18}/></a>
          <a href="#projects" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-white/60">Explore selected work <ArrowDownRight size={18}/></a>
        </div>
        <div className="mt-12 flex items-center gap-5 text-neutral-400">
          <a aria-label="GitHub" href="https://github.com/surajshinde87" target="_blank" rel="noreferrer" className="transition hover:text-white"><Github size={19}/></a>
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/surajshinde87" target="_blank" rel="noreferrer" className="transition hover:text-white"><Linkedin size={19}/></a>
          <a aria-label="Email" href="mailto:surajpshinde8767@gmail.com" className="transition hover:text-white"><Mail size={19}/></a>
          <span className="h-px w-12 bg-white/20"/>
          <span className="text-xs tracking-wide">Java · Spring Boot · React · TypeScript</span>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .15 }} className="relative mx-auto w-full max-w-md">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/15 bg-[radial-gradient(circle_at_50%_45%,#444_0%,#1c1c1c_32%,#090909_72%)]">
          <div className="absolute inset-8 rounded-full border border-white/10"/>
          <div className="absolute inset-16 rounded-full border border-white/10"/>
          <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-gradient-to-br from-white/15 to-transparent shadow-[0_0_100px_rgba(255,255,255,.08)]"/>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <span className="block text-7xl font-semibold tracking-[-.09em]">SS.</span>
            <span className="mt-2 block text-[10px] uppercase tracking-[.35em] text-neutral-400">Build with purpose</span>
          </div>
          <span className="absolute left-8 top-8 text-[10px] uppercase tracking-[.25em] text-neutral-500">Independent / 001</span>
          <span className="absolute bottom-8 right-8 text-[10px] uppercase tracking-[.25em] text-neutral-500">Fullstack systems</span>
        </div>
        <p className="mt-5 text-center text-xs tracking-[.18em] text-neutral-500">THOUGHTFUL ENGINEERING. PRACTICAL OUTCOMES.</p>
      </motion.div>
    </div>
    <a href="#services" aria-label="Scroll to services" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-neutral-500 transition hover:text-white md:block"><ArrowDownRight size={22}/></a>
  </section>
);