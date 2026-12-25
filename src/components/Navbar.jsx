import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Download, Menu, X } from "lucide-react"
import { NAV_LINKS, PROFILE } from "../data/portfolio"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0c]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          : "bg-[#0a0a0c]/40 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16"
      >
        {/* Brand Monogram */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
          aria-label={`${PROFILE.name} — Home`}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 border border-white/10 font-display text-sm font-bold tracking-tight text-zinc-100 transition-colors group-hover:border-sky-400/50 group-hover:text-sky-300">
            {PROFILE.initials}
            <span
              className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-sky-400"
              aria-hidden="true"
            />
          </span>
          <span className="hidden sm:inline font-display text-sm font-semibold tracking-tight text-zinc-100">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] px-2 py-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-full px-4 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-sky-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition-all hover:bg-sky-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0c]"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/70 text-zinc-200 transition-colors hover:border-sky-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#0a0a0c]/95 backdrop-blur-2xl border-t border-white/[0.08] px-6 py-8 flex flex-col justify-between"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl px-4 py-3.5 text-lg font-medium text-zinc-200 transition-colors hover:bg-white/[0.05] hover:text-sky-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 pt-6 border-t border-white/[0.08]">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-5 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-white/20"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
