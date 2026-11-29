import { MapPin } from "lucide-react";
import { experience } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="section-shell py-16 sm:py-24">
      <div className="mb-12 max-w-xl">
        <p className="kicker">Professional Experience</p>
        <h2 className="h2 mt-3">Where the work happened.</h2>
      </div>

      <ol className="relative space-y-12 border-l border-edge pl-8 sm:pl-10">
        {experience.map((exp) => (
          <li key={exp.company + exp.period} className="relative">
            <span className="absolute -left-[calc(2rem+5px)] top-2 h-2.5 w-2.5 rounded-full bg-signal-teal ring-4 ring-surface-base sm:-left-[calc(2.5rem+5px)]" />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-xl text-content-primary sm:text-2xl">
                {exp.role}
              </h3>
              <span className="font-mono text-[13px] text-signal-teal">{exp.period}</span>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-content-secondary">
              <span className="font-medium text-content-primary">{exp.company}</span>
              {exp.location && (
                <span className="flex items-center gap-1 text-content-tertiary">
                  <MapPin size={13} /> {exp.location}
                </span>
              )}
            </div>

            <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-content-secondary">
              {exp.summary}
            </p>

            <ul className="mt-3 space-y-2">
              {exp.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-content-secondary">
                  <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-content-tertiary" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              {exp.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}