import { motion } from "framer-motion"
import { Download, Layers, Server, ShieldCheck } from "lucide-react"
import { PROFILE, STACK_GROUPS } from "../data/portfolio"
import SectionHeading from "./SectionHeading"

const highlights = [
  {
    icon: Layers,
    label: "Full-Stack Architecture",
    detail: "End-to-end delivery from responsive React UIs to RESTful backend APIs.",
  },
  {
    icon: Server,
    label: "Structured Backend Systems",
    detail: "Clean service layers with Spring Boot, FastAPI, Node.js, MongoDB, and MySQL.",
  },
  {
    icon: ShieldCheck,
    label: "Testing & Reliability",
    detail: "Automated checks using JUnit and pytest to keep features dependable.",
  },
]

const AboutMe = () => {
  return (
    <section
      id="about"
      className="relative w-full py-20 sm:py-28 px-5 sm:px-8 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Building software that is clean, reliable, and practical."
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-6 space-y-5 text-zinc-400 text-sm sm:text-base leading-relaxed"
          >
            <p>
              I&apos;m a software developer focused on building reliable web applications and
              well-structured backend systems. I enjoy solving real-world problems, writing
              maintainable code, and understanding how every layer of an application fits together.
            </p>

            <p>
              My core toolkit spans{" "}
              <span className="text-zinc-200 font-medium">Java, Python, TypeScript, and JavaScript</span>
              , working with frameworks like{" "}
              <span className="text-zinc-200 font-medium">Spring Boot, React, FastAPI, and Node.js</span>{" "}
              alongside <span className="text-zinc-200 font-medium">MongoDB, MySQL, and SQLAlchemy</span>.
              I integrate testing with <span className="text-zinc-200 font-medium">JUnit and pytest</span>{" "}
              so features stay dependable as products grow.
            </p>

            <p>
              I bring a practical, results-oriented approach to software engineering and thrive in
              collaborative remote teams. I&apos;m open to opportunities where I can contribute
              effectively and ship software people rely on.
            </p>

            <div className="pt-3">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/10 px-5 py-2.5 text-sm font-medium text-sky-300 transition-all hover:border-sky-400/60 hover:bg-sky-400/15 hover:text-sky-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Tech Stack Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-zinc-900/45 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.06]">
              <h3 className="text-base font-semibold text-zinc-100">Core Tech Stack</h3>
              <span className="font-mono text-xs text-zinc-500">stack.config</span>
            </div>

            <div className="space-y-6">
              {STACK_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 mb-2.5">
                    {group.title}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-sky-400/35 hover:text-sky-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Highlights Strip */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {highlights.map(({ icon: Icon, label, detail }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true, margin: "-40px" }}
              className="flex items-start gap-4 rounded-2xl border border-white/[0.06] bg-zinc-900/30 p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">{label}</h3>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutMe
