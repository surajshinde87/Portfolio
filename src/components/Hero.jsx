import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";

export const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative isolate flex min-h-[94vh] items-center justify-center overflow-hidden bg-[#070707] px-6 pb-24 pt-28 text-white">
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_34%,rgba(255,255,255,.10),transparent_48%),linear-gradient(180deg,#111_0%,#080808_52%,#050505_100%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[.09] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:76px_76px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_76%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-px w-[min(72vw,900px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7, ease: [.22, 1, .36, 1] }}
          className="mb-10 inline-flex items-center gap-3 text-[9px] font-medium uppercase tracking-[.34em] text-neutral-400 sm:text-[10px]"
        >
          <span className="h-px w-7 bg-neutral-500" />
          Independent developer <span className="text-neutral-700">/</span> India & worldwide
          <span className="h-px w-7 bg-neutral-500" />
        </motion.div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .1, duration: .65 }}
          className="mb-5 font-[Manrope] text-xs font-semibold uppercase tracking-[.42em] text-neutral-500 sm:text-sm"
        >
          Hello, I’m
        </motion.p>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: .18, duration: .9, ease: [.22, 1, .36, 1] }}
          className="font-[Manrope] text-5xl font-semibold leading-[.98] tracking-[-.075em] text-white sm:text-7xl lg:text-8xl xl:text-[7.8rem]"
        >
          Suraj Shinde<span className="text-neutral-500">.</span>
        </motion.h1>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .3, duration: .8, ease: [.22, 1, .36, 1] }}
          className="mt-7"
        >
          <p className="font-[Manrope] text-[10px] font-medium uppercase tracking-[.36em] text-neutral-500 sm:text-xs">
            Fullstack Software Developer
          </p>
          <h2 className="mt-5 text-3xl font-light leading-[1.2] tracking-[-.045em] text-neutral-200 sm:text-5xl lg:text-6xl">
            I turn business problems
            <span className="mt-1 block font-serif italic font-normal tracking-[-.035em] text-neutral-400">into thoughtful software.</span>
          </h2>
        </motion.div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .4, duration: .7 }}
          className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-neutral-400 sm:text-base lg:text-lg"
        >
          I design and build complete web applications — from system architecture and backend engineering to polished interfaces that help businesses work smarter.
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .5, duration: .7 }}
          className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <a href="#contact" className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black shadow-[0_8px_35px_rgba(255,255,255,.10)] transition duration-300 hover:-translate-y-1 hover:bg-neutral-200">
            Discuss your project <ArrowUpRight size={18}/>
          </a>
          <a href="#projects" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[.025] px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white/[.07]">
            Explore selected work <ArrowDown size={18}/>
          </a>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .64, duration: .8 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-5 text-neutral-500"
        >
          <a aria-label="GitHub" href="https://github.com/surajshinde87" target="_blank" rel="noreferrer" className="transition hover:text-white"><Github size={18}/></a>
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/surajshinde87" target="_blank" rel="noreferrer" className="transition hover:text-white"><Linkedin size={18}/></a>
          <a aria-label="Email" href="mailto:surajpshinde8767@gmail.com" className="transition hover:text-white"><Mail size={18}/></a>
          <span className="h-px w-10 bg-white/15"/>
          <span className="text-[9px] tracking-[.18em] sm:text-[10px]">JAVA <span className="text-neutral-700">/</span> SPRING BOOT <span className="text-neutral-700">/</span> REACT <span className="text-neutral-700">/</span> TYPESCRIPT</span>
        </motion.div>
      </div>

      <a href="#services" aria-label="Scroll to services" className="absolute bottom-7 left-1/2 -translate-x-1/2 text-neutral-600 transition hover:text-white"><Sparkles size={16}/></a>
    </section>
  );
};
