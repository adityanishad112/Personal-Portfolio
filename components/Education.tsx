import { LuGraduationCap } from "react-icons/lu";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Education"
          title={
            <>
              My academic <span className="gradient-text">journey</span>
            </>
          }
        />

        <div className="relative mt-14 pl-8 sm:pl-10">
          {/* vertical line */}
          <div className="absolute left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent sm:left-[11px]" />

          <div className="space-y-8">
            {education.map((item, i) => (
              <Reveal key={item.degree} delay={i * 0.08}>
                <div className="relative">
                  {/* dot */}
                  <span className="absolute -left-8 top-1.5 grid h-[19px] w-[19px] place-items-center rounded-full border border-accent/40 bg-base sm:-left-10">
                    <span className="h-2 w-2 rounded-full bg-accent-gradient" />
                  </span>

                  <div className="card card-hover p-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="chip">{item.period}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-soft">
                        <LuGraduationCap className="h-4 w-4" />
                        {item.place}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-300">
                      {item.school}
                    </p>
                    {item.detail && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
