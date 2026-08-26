import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiFileText } from "react-icons/fi";
import { LuCode, LuServer, LuBrain } from "react-icons/lu";
import type { IconType } from "react-icons";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { Avatar } from "./ui/Avatar";
import { profile, socials, whatIDo } from "@/lib/data";

const doIcons: Record<string, IconType> = {
  code: LuCode,
  brain: LuBrain,
  server: LuServer,
};

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="About Me"
          title={
            <>
              A little <span className="gradient-text">about me</span>
            </>
          }
        />

        <div className="mt-14 grid gap-10 md:grid-cols-[300px_1fr] md:gap-14">
          {/* Left — identity card */}
          <Reveal>
            <div className="md:sticky md:top-28">
              <Avatar />

              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <span className="chip">Developer</span>
                <span className="chip">CS Student</span>
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-400">
                <FiMapPin className="h-4 w-4 text-accent-soft" />
                {profile.location}
              </div>

              <div className="mt-6 flex items-center justify-center gap-3">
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

              <a
                href={socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-5 w-full"
              >
                <FiFileText className="h-4 w-4" />
                View Résumé
              </a>
            </div>
          </Reveal>

          {/* Right — story + what I do */}
          <div>
            <Reveal>
              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Hey! I&apos;m {profile.firstName} 👋
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
                {profile.bio}
              </p>
            </Reveal>

            <div className="mt-10">
              <Reveal>
                <span className="eyebrow">
                  <span className="h-px w-6 bg-accent-gradient" />
                  What I Do
                </span>
              </Reveal>

              <div className="mt-5 grid gap-4 sm:grid-cols-1 lg:grid-cols-1">
                {whatIDo.map((d, i) => {
                  const Icon = doIcons[d.iconKey] ?? LuCode;
                  return (
                    <Reveal key={d.title} delay={i * 0.08}>
                      <div className="card card-hover flex items-start gap-4 p-5">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent-soft">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h4 className="font-display text-base font-semibold text-white">
                            {d.title}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-slate-400">
                            {d.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
