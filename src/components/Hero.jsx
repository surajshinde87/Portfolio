import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";

export const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative isolate flex min-h-[94vh] items-center justify-center overflow-hidden bg-[#070707] px-6 pb-24 pt-28 text-white">
      {/* Quiet architectural background: fine grid, soft spotlight and concentric rings */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,255,255,.105),transparent_48%),linear-gradient(180deg,#101010_0%,#080808_48%,#050505_100%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[.12] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[43%] -z-10 aspect-square w-[min(82vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[.055]" />
      <div className="pointer-events-none absolute left-1/2 top-[43%] -z-10 aspect-square w-[min(65vw,590px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[.07]" />
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-[43%] -z-10 aspect-square w-[min(74vw,670px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
      >
        <span className="absolute left-[13%] top-[18%] h-1.5 w-1.5 rounded-full bg-white/45 shadow-[0_0_18px_rgba(255,255,255,.65)]" />
      </motion.div>

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7, ease: [.22, 1, .36, 1] }}
          className="mb-9 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[.035] px-4 py-2 text-[9px] font-medium uppercase tracking-[.3em] text-neutral-400 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] sm:text-[10px]"
        >
          <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40"/><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white/80"/></span>
          Independent developer <span className="text-neutral-700">/</span> India & worldwide
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: .82, rotateX: 18 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: .9, delay: .08, ease: [.2, .8, .2, 1] }}
          className="group relative mb-9 [perspective:1000px]"
        >
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={reduceMotion ? undefined : { rotateY: 9, rotateX: -7, scale: 1.035 }}
            className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-[radial-gradient(circle_at_32%_22%,#777_0%,#343434_26%,#151515_62%,#080808_100%)] shadow-[inset_0_2px_2px_rgba(255,255,255,.32),inset_0_-12px_24px_rgba(0,0,0,.8),0_24px_65px_rgba(0,0,0,.8),0_0_55px_rgba(255,255,255,.08)] sm:h-32 sm:w-32"
          >
            <span className="absolute inset-2 rounded-full border border-white/[.12]"/>
            <span className="relative -translate-y-1 text-4xl font-semibold tracking-[-.12em] text-white [text-shadow:0_2px_0_#777,0_5px_8px_rgba(0,0,0,.9)] sm:text-5xl">SS<span className="text-neutral-400">.</span></span>
            <span className="absolute bottom-5 right-6 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-white to-neutral-500 shadow-[0_2px_5px_rgba(0,0,0,.8)]"/>
          </motion.div>
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-full border border-white/[.08] transition-transform duration-700 group-hover:scale-110"/>
          <div className="pointer-events-none absolute -inset-8 -z-20 rounded-full border border-dashed border-white/[.06]"/>
        </motion.div>

        <motion.p initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .65 }} className="mb-5 text-[10px] font-semibold uppercase tracking-[.34em] text-neutral-500 sm:text-xs">
          Thoughtful engineering. Practical outcomes.
        </motion.p>
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .24, duration: .8, ease: [.22, 1, .36, 1] }}
          className="max-w-5xl font-[Manrope] text-4xl font-semibold leading-[1.08] tracking-[-.065em] sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
        >
          I turn business problems
          <span className="mt-2 block bg-gradient-to-b from-white via-neutral-300 to-neutral-600 bg-clip-text text-transparent">into thoughtful software.</span>
        </motion.h1>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .34, duration: .7 }}
          className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-400 sm:text-lg"
        >
          I’m <span className="font-medium text-neutral-200">Suraj Shinde</span>, a Fullstack Software Developer. I design and build complete web applications — from system architecture and backend engineering to polished interfaces your team can use every day.
        </motion.p>

        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .44, duration: .7 }} className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a href="#contact" className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-black shadow-[0_8px_35px_rgba(255,255,255,.12)] transition duration-300 hover:-translate-y-1 hover:bg-neutral-200">Discuss your project <ArrowUpRight size={18}/></a>
          <a href="#projects" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[.025] px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white/[.07]">Explore selected work <ArrowDown size={18}/></a>
        </motion.div>

        <motion.div initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .58, duration: .8 }} className="mt-11 flex flex-wrap items-center justify-center gap-5 text-neutral-500">
          <a aria-label="GitHub" href="https://github.com/surajshinde87" target="_blank" rel="noreferrer" className="transition hover:text-white"><Github size={18}/></a>
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/surajshinde87" target="_blank" rel="noreferrer" className="transition hover:text-white"><Linkedin size={18}/></a>
          <a aria-label="Email" href="mailto:surajpshinde8767@gmail.com" className="transition hover:text-white"><Mail size={18}/></a>
          <span className="h-px w-10 bg-white/15"/>
          <span className="text-[10px] tracking-[.15em]">JAVA <span className="text-neutral-700">/</span> SPRING BOOT <span className="text-neutral-700">/</span> REACT <span className="text-neutral-700">/</span> TYPESCRIPT</span>
        </motion.div>
      </div>

      <a href="#services" aria-label="Scroll to services" className="absolute bottom-7 left-1/2 -translate-x-1/2 text-neutral-600 transition hover:text-white"><Sparkles size={16}/></a>
    </section>
  );
};
