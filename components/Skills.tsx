import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiFlask,
  SiFastapi,
  SiSqlalchemy,
  SiSqlite,
  SiScikitlearn,
  SiPandas,
  SiGithub,
  SiRender,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { LuDatabase, LuSparkles, LuStar } from "react-icons/lu";
import { TbApi, TbBrandVscode } from "react-icons/tb";
import type { IconType } from "react-icons";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { skillGroups, marqueePhrases } from "@/lib/data";

const iconMap: Record<string, IconType> = {
  python: SiPython,
  java: FaJava,
  cpp: SiCplusplus,
  javascript: SiJavascript,
  sql: LuDatabase,
  html5: SiHtml5,
  css3: SiCss,
  bootstrap: SiBootstrap,
  api: TbApi,
  flask: SiFlask,
  fastapi: SiFastapi,
  sqlalchemy: SiSqlalchemy,
  sqlite: SiSqlite,
  sklearn: SiScikitlearn,
  pandas: SiPandas,
  github: SiGithub,
  render: SiRender,
  vscode: TbBrandVscode,
};

function Marquee() {
  const row = [...marqueePhrases, ...marqueePhrases];
  return (
    <div className="relative mt-16 flex overflow-hidden py-3 mask-fade-x">
      <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
        {row.map((phrase, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="whitespace-nowrap font-display text-xl font-semibold text-slate-400 sm:text-2xl">
              {phrase}
            </span>
            <LuStar className="h-4 w-4 shrink-0 text-accent-soft" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Skills"
          title={
            <>
              My <span className="gradient-text">toolkit</span>
            </>
          }
          subtitle="The languages, frameworks and tools I reach for to take a project from idea to production."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08} className="h-full">
              <div className="card h-full p-6">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-soft">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {group.items.map((item) => {
                    const Icon = iconMap[item.key] ?? LuSparkles;
                    return (
                      <span
                        key={item.name}
                        className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-white"
                      >
                        <Icon className="h-[18px] w-[18px] text-slate-400 transition-colors group-hover:text-accent-soft" />
                        {item.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Marquee />
      </div>
    </section>
  );
}
