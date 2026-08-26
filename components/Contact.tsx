"use client";

import { useState } from "react";
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend, FiMapPin } from "react-icons/fi";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { profile, socials } from "@/lib/data";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = form.subject || `Portfolio message from ${form.name}`;
    const body = `Hi Aditya,\n\n${form.message}\n\n— ${form.name}\n${form.email}`;
    // Opens the visitor's email client, pre-filled and addressed to you.
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const details = [
    { Icon: FiMail, label: profile.email, href: socials.email },
    { Icon: FiPhone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { Icon: FiMapPin, label: profile.location, href: undefined },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let&apos;s <span className="gradient-text">work together</span>
            </>
          }
          center
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2">
          {/* Left — details */}
          <Reveal>
            <div className="flex h-full flex-col">
              <p className="text-base leading-relaxed text-slate-400">
                I&apos;m currently {profile.availability.toLowerCase()}. Whether you
                have an opportunity, a project idea, or just want to say hi — my
                inbox is always open and I&apos;ll get back to you.
              </p>

              <div className="mt-8 space-y-3">
                {details.map(({ Icon, label, href }) =>
                  href ? (
                    <a
                      key={label}
                      href={href}
                      className="group flex items-center gap-3 text-slate-300 transition-colors hover:text-white"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-accent-soft transition-colors group-hover:border-accent/40">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      {label}
                    </a>
                  ) : (
                    <div key={label} className="flex items-center gap-3 text-slate-300">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-accent-soft">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      {label}
                    </div>
                  )
                )}
              </div>

              <div className="mt-8 flex items-center gap-3">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-white"
                >
                  <FiGithub className="h-5 w-5" />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-white"
                >
                  <FiLinkedin className="h-5 w-5" />
                </a>
                <a
                  href={socials.email}
                  aria-label="Email"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-white"
                >
                  <FiMail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="card p-6 sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Your Name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Jane Doe"
                  required
                />
                <Field
                  label="Your Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="jane@example.com"
                  required
                />
              </div>
              <Field
                className="mt-4"
                label="Subject"
                name="subject"
                value={form.subject}
                onChange={onChange}
                placeholder="Let's build something"
              />
              <div className="mt-4">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={5}
                  placeholder="Tell me a bit about it…"
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-accent/50 focus:bg-white/[0.05]"
                />
              </div>
              <button type="submit" className="btn-primary mt-5 w-full">
                <FiSend className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
  className = "",
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-slate-300">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-accent/50 focus:bg-white/[0.05]"
      />
    </div>
  );
}
