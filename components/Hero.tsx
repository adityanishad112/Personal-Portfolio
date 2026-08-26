"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";
import { HiArrowUpRight } from "react-icons/hi2";
import { profile, socials } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-faint bg-[size:44px_44px] opacity-[0.5] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-accent/20 blur-[130px] animate-pulse-glow" />
        <div className="absolute right-[8%] top-[30%] h-72 w-72 rounded-full bg-accent-cyan/10 blur-[120px]" />
        <div className="absolute bottom-0 left-[6%] h-72 w-72 rounded-full bg-fuchsia-600/10 blur-[120px]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-wide flex flex-col items-center py-16 text-center"
      >
        {/* Availability pill */}
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </span>
        </motion.div>

        {/* Greeting */}
        <motion.p
          variants={item}
          className="mt-7 font-display text-base font-medium text-slate-400"
        >
          👋 Hello, I&apos;m {profile.name}
        </motion.p>

        {/* Heading */}
        <motion.h1
          variants={item}
          className="mt-3 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white text-balance sm:text-6xl md:text-7xl"
        >
          I build &amp; ship{" "}
          <span className="gradient-text">full-stack, AI-powered</span> products.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          {profile.role} from {profile.location}. I take ideas from concept all the
          way to a live, working product — and I&apos;ve already shipped two apps
          running in production.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a href="#contact" className="btn-primary w-full sm:w-auto">
            Let&apos;s Connect
            <HiArrowUpRight className="h-4 w-4" />
          </a>
          <a href="#projects" className="btn-ghost w-full sm:w-auto">
            View My Work
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div variants={item} className="mt-10 flex items-center gap-3">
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
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-white"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-slate-500 sm:block"
      >
        <FiArrowDown className="h-5 w-5 animate-bounce" />
      </motion.a>
    </section>
  );
}
