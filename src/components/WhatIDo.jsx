import { motion } from "framer-motion"
import { Cloud, Code2, Database, Layout, Server, Zap } from "lucide-react"
import SectionHeading from "./SectionHeading"

const services = [
  {
    index: "01",
    icon: Layout,
    title: "Frontend Development",
    desc: "Responsive, accessible, and fast user interfaces crafted with React, TypeScript, and Tailwind CSS.",
  },
  {
    index: "02",
    icon: Server,
    title: "Backend & API Design",
    desc: "Secure, structured server-side applications and RESTful APIs built with Spring Boot, FastAPI, and Node.js.",
  },
  {
    index: "03",
    icon: Database,
    title: "Database Architecture",
    desc: "Designing and managing MongoDB and MySQL schemas focused on data integrity, clarity, and query speed.",
  },
  {
    index: "04",
    icon: Code2,
    title: "Full-Stack Solutions",
    desc: "End-to-end product delivery connecting polished client interfaces seamlessly to dependable backend logic.",
  },
  {
    index: "05",
    icon: Cloud,
    title: "Deployment & Hosting",
    desc: "Deploying web apps and APIs across modern cloud platforms with reliable environment configuration.",
  },
  {
    index: "06",
    icon: Zap,
    title: "Performance & Testing",
    desc: "Optimizing runtime speed and safeguarding reliability through clean code and automated testing.",
  },
]

const WhatIDo = () => {
  return (
    <section
      id="services"
      className="relative w-full border-t border-white/[0.05] py-20 sm:py-28 px-5 sm:px-8 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="02"
          eyebrow="Services"
          title="What I do"
          description="Practical engineering across the stack—focused on clean architecture, maintainable code, and smooth user experiences."
        />

        <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
                viewport={{ once: true, margin: "-50px" }}
                className="group relative flex flex-col rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 sm:p-7 transition-all duration-300 hover:border-sky-400/35 hover:bg-zinc-900/75"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-800/80 text-sky-400 transition-all duration-300 group-hover:border-sky-400/40 group-hover:bg-sky-400/15 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-zinc-600 transition-colors group-hover:text-sky-400/80">
                    {service.index}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-zinc-100 mb-2.5 tracking-tight">
                  {service.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {service.desc}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhatIDo
