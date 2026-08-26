import { LuTrophy, LuRocket, LuLayers, LuSparkles } from "react-icons/lu";
import type { IconType } from "react-icons";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { achievements } from "@/lib/data";

const icons: Record<string, IconType> = {
  trophy: LuTrophy,
  rocket: LuRocket,
  layers: LuLayers,
  spark: LuSparkles,
};

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      {/* subtle background accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.06),transparent_65%)]"
      />
      <div className="container-wide">
        <SectionHeading
          eyebrow="Highlights"
          title={
            <>
              Achievements &amp; <span className="gradient-text">highlights</span>
            </>
          }
          subtitle="No formal roles yet — but plenty shipped. Here's what I'm proud of so far."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {achievements.map((a, i) => {
            const Icon = icons[a.iconKey] ?? LuSparkles;
            return (
              <Reveal key={a.title} delay={i * 0.08} className="h-full">
                <div className="card card-hover flex h-full gap-5 p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent-soft">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {a.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-accent-soft">
                      {a.meta}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {a.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
