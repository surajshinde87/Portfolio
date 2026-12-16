import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Calendar, Layers } from "lucide-react";

const roles = [
  {
    number:"01", role:"Software Developer", company:"Dakshabhi IT Solutions Pvt. Ltd.", date:"Feb 2026 — Present", kind:"Professional experience",
    intro:"Working across business-critical web platforms, from visa application systems to a modular, multi-tenant ERP product.",
    points:[
      "Developing Electronic Visa (ESTA & ETA) systems and a multi-tenant, modular Unified ERP platform using Java, Spring Boot, React and TypeScript.",
      "Building a shared Generic ERP core with installable industry-specific applications and modules for CRM, finance, invoicing, document management, notifications and reporting.",
      "Developing modular backend components with Spring Modulith, Spring Data JPA and Hibernate on PostgreSQL, with schema versioning through Flyway.",
      "Implementing authentication and authorization using Keycloak, OIDC and Spring Security OAuth2, including tenant isolation and permission-based access control.",
      "Working with RabbitMQ for asynchronous messaging and background jobs, and contributing to AI-enabled ERP capabilities.",
      "Contributing to CI/CD, testing and deployment workflows using Jenkins, Docker, Git, JUnit 5, Mockito and AssertJ."
    ],
    stack:["Java","Spring Boot","Spring Modulith","React","TypeScript","PostgreSQL","Keycloak","RabbitMQ","Docker"]
  },
  {
    number:"02", role:"Software Engineering Intern", company:"PRYM Aerospace Pvt. Ltd.", date:"Oct 2024 — Jan 2025", kind:"Internship",
    intro:"Contributed to Crop Pilot, an AI/ML crop-advisory application that brings satellite and weather information into a practical farmer-facing experience.",
    points:[
      "Worked on the Crop Pilot AI/ML crop advisory platform using satellite imagery and weather data.",
      "Contributed to React interfaces, Node.js and Express APIs, MongoDB integration and application delivery."
    ],
    stack:["React","Node.js","Express","MongoDB","JWT","NDVI","Weather APIs"]
  }
];

export const Experience = () => (
  <section id="experience" className="relative overflow-hidden bg-[#f1f0ed] py-28 text-neutral-950">
    <div className="absolute right-0 top-0 h-full w-[34%] bg-[linear-gradient(90deg,transparent,rgba(0,0,0,.018))]"/>
    <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
      <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
        <div><p className="eyebrow">Career journal / 02</p><h2 className="section-heading">The work behind<br/><span className="text-neutral-400">the work.</span></h2></div>
        <p className="max-w-xl pb-2 text-base leading-8 text-neutral-500">A record of the teams, products and engineering problems that have shaped how I think about building software.</p>
      </div>
      <div className="relative mt-16 space-y-8 before:absolute before:bottom-10 before:left-[19px] before:top-8 before:w-px before:bg-neutral-300 lg:before:left-[2.1rem]">
        {roles.map((r,i)=>(
          <motion.article key={r.number} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.65,delay:i*.08}} className="relative grid gap-7 pl-14 lg:grid-cols-[.34fr_1fr] lg:gap-12 lg:pl-28" style={{perspective:"1400px"}}>
            <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-[#f1f0ed] font-mono text-[10px] text-neutral-500 shadow-[0_0_0_7px_#f1f0ed] lg:left-4">{r.number}</div>
            <div className="pt-1 lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-neutral-400">{r.kind}</p>
              <div className="mt-5 flex items-center gap-2 text-xs text-neutral-500"><Calendar size={14}/>{r.date}</div>
              <div className="mt-3 flex items-center gap-2 text-xs text-neutral-500"><Briefcase size={14}/>{r.company}</div>
              <div className="mt-7 hidden items-center gap-2 text-[10px] uppercase tracking-[.18em] text-neutral-400 lg:flex"><Layers size={13}/> Experience file</div>
            </div>
            <motion.div whileHover={{y:-7,rotateX:1.2,rotateY:-.8,scale:1.006}} style={{transformStyle:"preserve-3d",transformOrigin:"center"}} className="journal-card group relative overflow-hidden rounded-2xl border border-neutral-200/90 bg-[#faf9f6] p-7 shadow-[0_14px_45px_rgba(0,0,0,.045)] transition-shadow duration-500 hover:shadow-[0_28px_75px_rgba(0,0,0,.12)] sm:p-10">
              <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,.075),transparent_70%)] transition-opacity duration-500 group-hover:opacity-70"/><div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"/>
              <div className="relative flex flex-wrap items-start justify-between gap-3 border-b border-dashed border-neutral-200 pb-6">
                <div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-neutral-400">Field notes / {r.number}</p><h3 className="mt-3 font-[Manrope] text-2xl font-semibold tracking-tight sm:text-3xl">{r.role}</h3><p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-500">{r.intro}</p></div>
                <ArrowUpRight className="mt-1 text-neutral-300" size={20}/>
              </div>
              <div className="relative mt-6 space-y-0">
                {r.points.map((p,j)=><div key={j} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-neutral-100 py-4 last:border-0"><span className="pt-1 font-mono text-[10px] text-neutral-300 transition-colors duration-300 group-hover:text-neutral-700">0{j+1}</span><p className="text-sm leading-7 text-neutral-600 transition-colors duration-300 group-hover:text-neutral-800">{p}</p></div>)}
              </div>
              <div className="relative mt-7 border-t border-dashed border-neutral-200 pt-5"><p className="mb-3 font-mono text-[9px] uppercase tracking-[.22em] text-neutral-400">Tools & technologies</p><div className="flex flex-wrap gap-2">{r.stack.map(s=><span key={s} className="rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-[10px] font-medium text-neutral-600">{s}</span>)}</div></div>
            </motion.div>
          </motion.article>
        ))}
      </div>
      <p className="mt-12 max-w-3xl pl-14 text-xs leading-6 text-neutral-400 lg:pl-28">Employer project details are shared at a high level and describe my contributions only. Confidential implementation details and proprietary materials are not included.</p>
    </div>
  </section>
);