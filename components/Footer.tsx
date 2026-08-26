import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import { profile, socials, navLinks } from "@/lib/data";

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="container-wide">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-gradient font-display text-sm font-bold text-white">
                {profile.initials}
              </span>
              <span className="font-display text-base font-semibold text-white">
                {profile.name}
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-slate-500">
              {profile.role} — building & shipping products from concept to
              production.
            </p>
          </div>

          {/* Quick links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-slate-400 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {[
              { href: socials.github, label: "GitHub", Icon: FiGithub },
              { href: socials.linkedin, label: "LinkedIn", Icon: FiLinkedin },
              { href: socials.email, label: "Email", Icon: FiMail },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-white"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {year} {profile.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
          >
            Back to top
            <FiArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
