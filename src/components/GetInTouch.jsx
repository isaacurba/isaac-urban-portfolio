import { useState } from "react"
import { motion } from "framer-motion"
import { Check, Copy, LoaderCircle, Mail, Send } from "lucide-react"
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa"
import { PROFILE } from "../data/portfolio"
import SectionHeading from "./SectionHeading"

const socials = [
  { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: FaLinkedinIn },
  { label: "Twitter / X", href: PROFILE.socials.twitter, icon: FaTwitter },
  { label: "GitHub", href: PROFILE.socials.github, icon: FaGithub },
]

const GetInTouch = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)
  const proformsKey = import.meta.env.VITE_PROFORMS_API_KEY

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.emailDisplay)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.emailMailto}`
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full border-t border-white/[0.05] py-20 sm:py-28 px-5 sm:px-8 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="05"
          eyebrow="Contact"
          title="Get In Touch"
          description="Have a role, freelance project, or idea you'd like to discuss? Send a message and I'll get back to you promptly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/45 p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="text-xl font-semibold text-zinc-100">
                  Let&apos;s build something reliable.
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  I&apos;m open to full-time software engineering roles, contract work, and
                  collaborative product builds.
                </p>
              </div>

              {/* Email Copy Card */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-zinc-950/70 p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-zinc-200">
                      {PROFILE.emailDisplay}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-sky-300 cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Social Links */}
              <div className="pt-2 border-t border-white/[0.06]">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-3">
                  Connect Elsewhere
                </p>
                <div className="flex items-center gap-2.5">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-950/60 text-zinc-400 transition-all hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-300"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={() => setIsSubmitting(true)}
              action={proformsKey ? `https://app.proforms.top/f/${proformsKey}` : undefined}
              method="POST"
              className="rounded-2xl border border-white/[0.08] bg-zinc-900/45 p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="services"
                  className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Service
                </label>
                <select
                  id="services"
                  name="services"
                  defaultValue=""
                  className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-zinc-100 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                >
                  <option value="" className="bg-zinc-900 text-zinc-400">
                    Select a service
                  </option>
                  <option value="web_development" className="bg-zinc-900 text-zinc-100">
                    Full-Stack Web Development
                  </option>
                  <option value="backend_api" className="bg-zinc-900 text-zinc-100">
                    Backend & API Engineering
                  </option>
                  <option value="consulting" className="bg-zinc-900 text-zinc-100">
                    Technical Consulting
                  </option>
                  <option value="other" className="bg-zinc-900 text-zinc-100">
                    Other
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !proformsKey}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-6 py-3.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-sky-300 hover:shadow-[0_0_24px_rgba(56,189,248,0.3)] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>

              {!proformsKey && (
                <p className="text-xs text-amber-300/90 text-center">
                  Contact form endpoint is not configured (`VITE_PROFORMS_API_KEY`). Please reach
                  out via email above.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default GetInTouch
