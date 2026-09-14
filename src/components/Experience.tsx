import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { experience } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="section-shell py-20 sm:py-28">
      <div className="mb-14 max-w-xl">
        <p className="kicker">Professional Experience</p>
        <h2 className="h2 mt-3">Where the work happened.</h2>
      </div>

      <ol className="relative space-y-10 border-l border-edge pl-8 sm:pl-10">
        {experience.map((exp) => (
          <li key={exp.company} className="relative">
            <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-signal-teal ring-4 ring-surface-base sm:-left-[calc(2.5rem+5px)]" />

            <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-xl text-content-primary sm:text-2xl">
                {exp.role}
              </h3>
              <span className="font-mono text-[13px] text-signal-teal">{exp.period}</span>
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-content-secondary">
              <span>{exp.company}</span>
              {exp.location && (
                <span className="flex items-center gap-1">
                  <MapPin size={13} /> {exp.location}
                </span>
              )}
            </div>

            <p className="max-w-prose text-[15px] leading-relaxed text-content-secondary">
              {exp.summary}
            </p>

            <ul className="mt-4 space-y-2">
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

            {exp.details && <TechnicalDetails details={exp.details} />}
          </li>
        ))}
      </ol>
    </section>
  );
}

function TechnicalDetails({
  details,
}: {
  details: { label: string; items: string[] }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-5">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-1.5 text-sm font-medium text-content-primary transition-colors hover:text-signal-teal"
      >
        Technical details
        <ChevronDown
          size={15}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="mt-4 grid gap-5 rounded-xl border border-edge bg-surface-raised p-5 sm:grid-cols-2">
          {details.map((d) => (
            <div key={d.label}>
              <p className="mb-2 text-sm font-medium text-content-primary">{d.label}</p>
              <ul className="space-y-2">
                {d.items.map((item) => (
                  <li key={item} className="flex gap-2 text-[14px] leading-relaxed text-content-secondary">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-signal-teal" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
