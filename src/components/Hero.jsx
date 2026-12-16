import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import portrait from "../images/suraj-shinde.png";

export const Hero = () => (
  <section id="home" className="relative min-h-[94vh] flex items-center overflow-hidden bg-[#080808] text-white pt-24">
    <div className="absolute inset-0 hero-grid opacity-25" />
    <div className="absolute -right-40 top-24 h-[34rem] w-[34rem] rounded-full border border-white/[0.08]" />
    <div className="absolute -right-20 top-44 h-[26rem] w-[26rem] rounded-full border border-white/[0.08]" />
    <div className="absolute right-20 top-64 h-64 w-64 rounded-full bg-white/[0.035] blur-3xl" />
    <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-[1.12fr_.88fr] lg:px-10">
      <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [.22,1,.36,1] }}>
        <p className="mb-7 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.3em] text-neutral-400"><span className="h-px w-8 bg-white" /> Independent developer · India & worldwide</p>
        <h1 className="max-w-4xl font-[Manrope] text-5xl font-semibold leading-[1.04] tracking-[-.06em] sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
          I turn business<br />problems into <span className="text-neutral-500">software.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-400 sm:text-xl">
          I’m Suraj Shinde, a Fullstack Software Developer. I design and build complete web applications — from the first conversation and system architecture to a product your team can use every day.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#contact" className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition hover:-translate-y-1 hover:bg-neutral-200">Discuss your project <ArrowUpRight size={18}/></a>
          <a href="#projects" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-white/60">Explore selected work <ArrowDown size={18}/></a>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-5 text-neutral-400">
          <a aria-label="GitHub" href="https://github.com/surajshinde87" target="_blank" rel="noreferrer" className="transition hover:text-white"><Github size={19}/></a>
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/surajshinde87" target="_blank" rel="noreferrer" className="transition hover:text-white"><Linkedin size={19}/></a>
          <a aria-label="Email" href="mailto:surajpshinde8767@gmail.com" className="transition hover:text-white"><Mail size={19}/></a>
          <span className="h-px w-12 bg-white/20"/>
          <span className="text-xs tracking-wide">Java · Spring Boot · React · TypeScript</span>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: .92, rotateY: -12 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} transition={{ duration: 1, delay: .12, ease: [.22,1,.36,1] }} className="relative mx-auto w-full max-w-[29rem] [perspective:1400px]">
        <motion.div whileHover={{ rotateY: 5, rotateX: -3, y: -6 }} animate={{ y: [0,-8,0] }} transition={{ y: { duration: 7, repeat: Infinity, ease: "easeInOut" }, rotateY: { type: "spring", stiffness: 120, damping: 14 } }} className="relative rounded-[2.2rem] border border-white/15 bg-[linear-gradient(145deg,#242424,#090909_65%)] p-3 shadow-[0_35px_100px_rgba(0,0,0,.65)]">
          <div className="absolute -inset-5 -z-10 rounded-[2.8rem] border border-white/[0.07]"/>
          <div className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#151515]">
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-transparent to-white/[0.04] pointer-events-none"/>
            <img src={portrait} alt="Suraj Shinde, Fullstack Software Developer" width="720" height="900" fetchPriority="high" className="block aspect-[4/5] w-full object-cover object-center grayscale-[.78] contrast-[1.08] saturate-[.65]" />
            <div className="absolute bottom-5 left-5 z-20">
              <p className="text-[9px] uppercase tracking-[.32em] text-neutral-300">Independent / 001</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-white">Suraj Shinde<span className="text-neutral-400">.</span></p>
              <p className="mt-1 text-[10px] uppercase tracking-[.2em] text-neutral-300">Fullstack Software Developer</p>
            </div>
          </div>
          <div className="absolute -right-5 -top-5 flex h-20 w-20 items-center justify-center rounded-full border border-white/25 bg-[radial-gradient(circle_at_35%_25%,#777,#292929_55%,#101010)] shadow-[inset_3px_3px_9px_rgba(255,255,255,.2),0_14px_35px_rgba(0,0,0,.65)]">
            <span className="text-2xl font-semibold tracking-[-.1em] text-white">SS<span className="text-neutral-400">.</span></span>
          </div>
        </motion.div>
        <p className="mt-6 text-center text-[10px] tracking-[.24em] text-neutral-500">THOUGHTFUL ENGINEERING. PRACTICAL OUTCOMES.</p>
        <div className="mt-7 flex justify-center">
          <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] tracking-[.16em] text-neutral-400">BUILD WITH PURPOSE <span className="mx-2 text-neutral-700">/</span> FULLSTACK SYSTEMS</div>
        </div>
      </motion.div>
    </div>
    <a href="#services" aria-label="Scroll to services" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-neutral-500 transition hover:text-white md:block"><ArrowDown size={22}/></a>
  </section>
);