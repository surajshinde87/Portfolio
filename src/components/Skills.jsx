import React from "react";
import { motion } from "framer-motion";
import { Code2, Braces, Globe, Layout, Server, Shield, Database, GitBranch, Server, GitBranch, Wrench, Terminal, Wrench, Network, Lock, Layers, FileCode, Monitor, Cloud, Wrench, Code2 } from "lucide-react";

const groups = [
 {title:"Frontend engineering",note:"Interfaces that feel clear, fast and considered.",icon:Layout,skills:[["React",Code2],["TypeScript",Braces],["JavaScript",FileCode],["HTML5",Globe],["CSS3",Layout],["Tailwind CSS",Layers],["Next.js",Globe],["Redux Toolkit",Layers]]},
 {title:"Backend & architecture",note:"Reliable application logic and modular systems.",icon:Server,skills:[["Java",Code2],["Spring Boot",Layers],["Spring Security",Shield],["Spring Data JPA",Database],["Hibernate",Database],["Spring Modulith",Network],["REST APIs",GitBranch],["Node.js",Server],["Express.js",Server]]},
 {title:"Data & messaging",note:"Structured data, migrations and asynchronous workflows.",icon:Database,skills:[["PostgreSQL",Database],["MySQL",Database],["MongoDB",Database],["Flyway",GitBranch],["RabbitMQ",GitBranch],["SQL",Database],["Firebase",Cloud],["MySQL Workbench",Database],["JDBC",Code2],["JPA",Database]]},
 {title:"Security & identity",note:"Authentication, authorization and access boundaries.",icon:Shield,skills:[["Keycloak",Lock],["OAuth2",Shield],["OpenID Connect",Lock],["JWT",Lock]]},
 {title:"DevOps & quality",note:"Build, test, ship and improve with confidence.",icon:Server,skills:[["Docker",Server],["Jenkins",GitBranch],["Git",GitBranch],["JUnit 5",Wrench],["Mockito",Wrench],["AssertJ",Wrench],["Maven",Wrench]]},
 {title:"Tools & workflow",note:"The everyday tools behind thoughtful delivery.",icon:Wrench,skills:[["IntelliJ IDEA",Code2],["VS Code",Monitor],["Postman",Network],["Claude Code",Code2],["Terminal",Terminal],["CI/CD",Cloud],["GitHub",GitBranch],["Netlify",Cloud],["Vercel",Cloud],["Eclipse",Code2]]},
 {title:"Distributed systems & performance",note:"Tools and concepts for scalable, observable applications.",icon:Network,skills:[["Microservices",Network],["Apache Kafka",GitBranch],["SonarQube",Shield],["Apache JMeter",Wrench]]}
];

export const Skills = () => (
 <section id="skills" className="relative overflow-hidden bg-[#090909] py-28 text-white">
  <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-white/[.025] blur-3xl"/>
  <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
   <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow eyebrow-dark">Technical toolkit / 03</p><h2 className="section-heading section-heading-dark">A full stack.<br/><span className="text-neutral-600">A thoughtful approach.</span></h2></div><p className="max-w-md text-sm leading-7 text-neutral-500">The technologies I use to shape an idea into a dependable product — from the interface and APIs to data, security and delivery.</p></div>
   <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
    {groups.map((g,i)=><motion.article key={g.title} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55,delay:(i%3)*.07}} className="group rounded-2xl border border-white/[.09] bg-white/[.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[.045]">
      <div className="flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[.06] text-neutral-200"><g.icon size={19}/></div><span className="font-mono text-[10px] text-neutral-600">0{i+1} / 07</span></div>
      <h3 className="mt-7 text-lg font-semibold tracking-tight">{g.title}</h3><p className="mt-2 text-xs leading-6 text-neutral-500">{g.note}</p>
      <div className="mt-6 grid grid-cols-2 gap-2">{g.skills.map(([name,Icon])=><div key={name} className="flex min-h-11 items-center gap-2.5 rounded-lg border border-white/[.07] bg-black/20 px-3 py-2 text-xs text-neutral-300 transition hover:border-white/20 hover:text-white"><Icon size={15} className="shrink-0 text-neutral-500"/><span>{name}</span></div>)}</div>
    </motion.article>)}
   </div>
  </div>
 </section>
);