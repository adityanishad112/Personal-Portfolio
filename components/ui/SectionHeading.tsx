import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "flex flex-col items-center text-center" : ""}>
      <span className="eyebrow">
        <span className="h-px w-6 bg-accent-gradient" />
        {eyebrow}
      </span>
      <h2 className="section-title mt-4 text-balance">{title}</h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed text-slate-400 ${
            center ? "max-w-2xl" : "max-w-2xl"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
