import { Mail } from "lucide-react"
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa"
import { NAV_LINKS, PROFILE } from "../data/portfolio"

const socials = [
  { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: FaLinkedinIn },
  { label: "Twitter / X", href: PROFILE.socials.twitter, icon: FaTwitter },
  { label: "GitHub", href: PROFILE.socials.github, icon: FaGithub },
]

const Footer = () => {
  const subject = encodeURIComponent("Contact from Portfolio")
  const mailtoHref = `mailto:${PROFILE.emailMailto}?subject=${subject}`

  return (
    <footer className="w-full border-t border-white/[0.06] bg-[#08080a] px-5 sm:px-8 pt-14 pb-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 pb-12 border-b border-white/[0.06]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400 mb-3">
              Ready to collaborate?
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-50 leading-tight">
              Let&apos;s work together.
            </h2>
          </div>

          <a
            href={mailtoHref}
            className="group inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900/70 px-5 py-3.5 text-sm sm:text-base font-medium text-zinc-100 transition-all hover:border-sky-400/40 hover:bg-zinc-900 hover:text-sky-200"
          >
            <Mail
              className="h-4 w-4 text-sky-400 transition-transform group-hover:scale-110"
              aria-hidden="true"
            />
            <span>{PROFILE.emailDisplay}</span>
          </a>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-zinc-500">
            <span>
              &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </span>
            <span className="hidden sm:inline text-zinc-700" aria-hidden="true">
              ·
            </span>
            <ul className="flex items-center gap-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-zinc-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-2.5">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-zinc-900/60 text-zinc-400 transition-all hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-300"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
