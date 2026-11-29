import { useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import type { ProjectDomain } from "../data/types";

type Filter = "all" | ProjectDomain;

const domains: Record<ProjectDomain, { label: string; color: string }> = {
  cloud: { label: "Cloud & DevOps", color: "text-signal-amber" },
  ai: { label: "AI / ML", color: "text-signal-teal" },
  backend: { label: "Backend", color: "text-signal-violet" },
  fullstack: { label: "Full-Stack", color: "text-signal-violet" },
  data: { label: "Data & BI", color: "text-signal-blue" },
};

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "backend", label: "Backend" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "AI / ML" },
  { id: "data", label: "Data & BI" },
];
export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projects.filter((p) => filter === "all" || p.domain === filter);

  return (
    <section id="projects" className="section-shell py-16 sm:py-24">
      <div className="mb-8 max-w-xl">
        <p className="kicker">Projects</p>
        <h2 className="h2 mt-3">Ideas taken through to working software.</h2>
      </div>

      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              filter === f.id
                ? "border-signal-teal/60 bg-signal-teal/10 text-content-primary"
                : "border-edge text-content-secondary hover:border-edge-strong hover:text-content-primary"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((p) => {
          const domain = domains[p.domain];
          const wide = p.featured && filter === "all" && p === projects[0];
          return (
            <article
              key={p.name}
              className={`card flex h-full flex-col p-6 transition-colors hover:border-edge-strong sm:p-7 ${
                wide ? "md:col-span-2" : ""
              }`}
            >
              <span className={`font-mono text-[12px] ${domain.color}`}>{domain.label}</span>

              <h3 className="mt-3 font-display text-xl text-content-primary sm:text-2xl">
                {p.name}
              </h3>
              <p className="mt-1 text-sm text-content-tertiary">{p.tagline}</p>

              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-content-secondary">
                {p.description}
              </p>

              {p.highlight && (
                <p className="mt-4 rounded-lg bg-surface-overlay px-3 py-2 text-[13px] text-content-secondary">
                  {p.highlight}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>

              {(p.github || p.demo) && (
                <div className="mt-5 flex items-center gap-4 border-t border-edge pt-4">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm text-content-secondary transition-colors hover:text-content-primary"
                    >
                      <Github size={15} /> Code
                    </a>
                  )}
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm text-content-secondary transition-colors hover:text-content-primary"
                    >
                      <ExternalLink size={15} /> Demo
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}