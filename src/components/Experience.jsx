import { motion } from "framer-motion"
import { Briefcase, Download, GraduationCap, MapPin } from "lucide-react"
import { EDUCATION, EXPERIENCE, PROFILE } from "../data/portfolio"
import SectionHeading from "./SectionHeading"

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative w-full border-t border-white/[0.05] py-20 sm:py-28 px-5 sm:px-8 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="02"
          eyebrow="Experience & Education"
          title="Where I've contributed and grown."
          description="Roles across full-stack engineering, contract dashboard development, frontend delivery, and technical instruction."
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Timeline */}
          <div className="lg:col-span-8 relative">
            <div
              className="hidden sm:block absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-sky-400/50 via-white/10 to-transparent"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {EXPERIENCE.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-40px" }}
                  className="relative sm:pl-14"
                >
                  {/* Timeline Node */}
                  <div
                    className={`hidden sm:flex absolute left-0 top-5 h-10 w-10 items-center justify-center rounded-xl border ${
                      item.current
                        ? "border-sky-400/40 bg-sky-400/10 text-sky-400"
                        : "border-white/10 bg-zinc-900 text-zinc-400"
                    }`}
                    aria-hidden="true"
                  >
                    <Briefcase className="h-4 w-4" />
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-5 sm:p-6 transition-colors hover:border-sky-400/30 hover:bg-zinc-900/65">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-zinc-100">
                          {item.role}
                        </h3>
                        <p className="text-sm text-sky-300/90 font-medium">
                          {item.company}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 self-start sm:self-center">
                        {item.current && (
                          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                        )}
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300 whitespace-nowrap">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-1.5 text-sm text-zinc-400 leading-relaxed">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400/70"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Side Column: Education & CV Card */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: true, margin: "-40px" }}
            className="lg:col-span-4 space-y-6 lg:sticky lg:top-24"
          >
            {/* Education */}
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/45 p-6">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/[0.06]">
                <GraduationCap className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <h3 className="text-base font-semibold text-zinc-100">
                  Education & Training
                </h3>
              </div>

              <div className="space-y-5">
                {EDUCATION.map((edu) => (
                  <div key={edu.program} className="space-y-1">
                    <p className="text-sm font-medium text-zinc-100 leading-snug">
                      {edu.program}
                    </p>
                    <p className="font-mono text-xs text-zinc-400">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume Card */}
            <div className="rounded-2xl border border-sky-400/20 bg-gradient-to-br from-sky-500/[0.08] via-zinc-900/60 to-zinc-900/80 p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-sky-300">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Want the full breakdown of my skills, projects, and experience? Download the
                latest copy of my CV.
              </p>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Updated CV</span>
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}

export default Experience
