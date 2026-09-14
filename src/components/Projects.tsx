import { Github, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import type { Project } from "../data/types";

const domainStyles: Record<Project["domain"], { label: string; color: string }> = {
  ai: { label: "AI / ML", color: "text-signal-teal" },
  web: { label: "Full-Stack", color: "text-signal-violet" },
  data: { label: "Data", color: "text-signal-blue" },
};

export function Projects() {
  return (
    <section id="projects" className="section-shell py-20 sm:py-28">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <p className="kicker">Featured Projects</p>
          <h2 className="h2 mt-3">Ideas taken through to working software.</h2>
        </div>
        <p className="max-w-xs text-sm text-content-secondary">
          A selection of academic and independent projects — not every exercise,
          just the ones worth showing.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => {
          const domain = domainStyles[p.domain];
          return (
            <article
              key={p.name}
              className="card flex h-full flex-col p-6 transition-colors hover:border-edge-strong"
            >
              <span className={`font-mono text-[12px] ${domain.color}`}>{domain.label}</span>

              <h3 className="mt-3 font-display text-xl text-content-primary">{p.name}</h3>
              <p className="mt-1 text-sm text-content-tertiary">{p.tagline}</p>

              <p className="mt-4 flex-1 text-[14px] leading-relaxed text-content-secondary">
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
