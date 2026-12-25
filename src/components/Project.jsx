import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react"
import { PROJECT_FILTERS, projects } from "../data/projects"
import SectionHeading from "./SectionHeading"

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All")

  const featuredProject = useMemo(
    () => projects.find((project) => project.featured),
    []
  )

  const gridProjects = useMemo(() => {
    const others = projects.filter((project) => !project.featured)
    if (activeFilter === "All") return others
    return projects.filter((project) => project.categories.includes(activeFilter))
  }, [activeFilter])

  return (
    <section
      id="projects"
      className="relative w-full border-t border-white/[0.05] py-20 sm:py-28 px-5 sm:px-8 scroll-mt-16"
    >
      {/* Subtle accent wash */}
      <div className="pointer-events-none absolute right-0 top-32 h-96 w-96 rounded-full bg-sky-500/[0.06] blur-[120px]" />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          index="03"
          eyebrow="Selected Work"
          title="Projects"
          description="A selection of full-stack applications, backend APIs, and responsive interfaces I've designed and shipped."
        />

        {/* Featured Project Spotlight */}
        {featuredProject && activeFilter === "All" && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            viewport={{ once: true, margin: "-60px" }}
            className="group relative mb-14 overflow-hidden rounded-3xl border border-white/[0.1] bg-gradient-to-br from-zinc-900/90 via-zinc-900/60 to-[#0e171b]/80 p-5 sm:p-7 lg:p-9 transition-colors hover:border-emerald-400/35"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Mock Browser Frame */}
              <div className="lg:col-span-7">
                <a
                  href={featuredProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl"
                >
                  <div className="flex items-center gap-2 border-b border-white/[0.08] bg-zinc-900/90 px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
                    <span className="ml-3 flex-1 truncate rounded-md bg-zinc-950/80 px-3 py-1 font-mono text-[11px] text-zinc-400">
                      https://{featuredProject.displayUrl}
                    </span>
                  </div>
                  <div className="aspect-[16/9] overflow-hidden bg-zinc-100">
                    <img
                      src={featuredProject.image}
                      alt={`${featuredProject.name} — ${featuredProject.subtitle}`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </a>
              </div>

              {/* Project Details */}
              <div className="lg:col-span-5 flex flex-col items-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-300 mb-4">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  New · Featured Project
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
                  {featuredProject.name}
                </h3>
                <p className="mt-1 font-mono text-xs sm:text-sm text-sky-300">
                  {featuredProject.subtitle}
                </p>

                <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                  {featuredProject.description}
                </p>

                {featuredProject.highlights && (
                  <ul className="mt-5 space-y-2">
                    {featuredProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 flex flex-wrap gap-2">
                  {featuredProject.techs.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={featuredProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-emerald-300 hover:shadow-[0_0_24px_rgba(52,211,153,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <span>Visit Live App</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
        >
          {PROJECT_FILTERS.map((category) => {
            const isActive = activeFilter === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isActive ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-sky-400"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            )
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {gridProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/45 transition-colors duration-300 hover:border-sky-400/35 hover:bg-zinc-900/75"
              >
                {/* Thumbnail */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[16/10] overflow-hidden bg-zinc-950 border-b border-white/[0.06]"
                >
                  <img
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-zinc-950/75 backdrop-blur-md px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-200">
                    {project.categories[0]}
                  </span>
                </a>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-2">
                    <h3 className="text-lg font-semibold text-zinc-100 tracking-tight group-hover:text-sky-300 transition-colors">
                      {project.name}
                    </h3>
                    {project.subtitle && (
                      <p className="font-mono text-[11px] text-zinc-500 mt-0.5">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techs.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-white/[0.05]">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    {project.featured && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                        Featured
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
