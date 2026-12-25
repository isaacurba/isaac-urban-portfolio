import { motion } from "framer-motion"
import { ArrowDown, ArrowRight, Download } from "lucide-react"
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa"
import portrait from "../assets/images/original.jpeg"
import { HERO_STACK, PROFILE } from "../data/portfolio"

const socialLinks = [
  { label: "GitHub", href: PROFILE.socials.github, icon: FaGithub },
  { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: FaLinkedinIn },
  { label: "Twitter / X", href: PROFILE.socials.twitter, icon: FaTwitter },
]

const Main = () => {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden border-b border-white/[0.05] pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_35%,#000_55%,transparent_100%)]" />
      <div className="pointer-events-none absolute top-[-10rem] left-1/2 -translate-x-1/2 h-[30rem] w-[52rem] rounded-full bg-sky-500/[0.11] blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300 mb-6"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-50 leading-[1.08]"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-sky-300 via-sky-400 to-cyan-200 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 font-mono text-sm sm:text-base text-sky-300/90 tracking-tight"
            >
              {PROFILE.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-6 max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed"
            >
              {PROFILE.tagline}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-sky-300 hover:shadow-[0_0_28px_rgba(56,189,248,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0c]"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/70 px-6 py-3 text-sm font-medium text-zinc-100 transition-all hover:border-white/30 hover:bg-zinc-800/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Download className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Tech Stack Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-2"
            >
              {HERO_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-400"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 flex items-center gap-3"
            >
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-all hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-300"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative w-60 sm:w-72 lg:w-80">
              {/* Soft outer glow */}
              <div
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-sky-400/20 via-transparent to-cyan-300/10 blur-2xl"
                aria-hidden="true"
              />
              {/* Frame */}
              <div className="relative rounded-[1.75rem] border border-white/10 bg-zinc-900/60 p-2.5 shadow-2xl backdrop-blur-sm">
                <div className="overflow-hidden rounded-[1.25rem] aspect-square bg-zinc-800">
                  <img
                    src={portrait}
                    alt={`${PROFILE.name}, ${PROFILE.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1.5 pb-1">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
                    <span className="font-mono text-[11px] text-zinc-400">
                      full_stack.dev
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500">
                    Spring · React · FastAPI
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-14 hidden sm:flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500 transition-colors hover:text-sky-400"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Main
