import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { site } from "../data/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 sm:pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 h-[420px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-signal-violet/20 via-transparent to-transparent"
      />

      <div className="section-shell relative grid gap-14 pb-20 sm:pb-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <p className="kicker">{site.focus}</p>

          <h1 className="mt-5 max-w-xl font-display text-[2.6rem] leading-[1.08] text-content-primary sm:text-6xl">
            {site.name}
          </h1>

          <p className="mt-3 max-w-md text-lg text-content-secondary">{site.role}</p>

          <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-content-secondary">
            {site.intro}
          </p>

          <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-signal-teal/30 bg-signal-teal/10 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-teal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-teal" />
            </span>
            <span className="text-sm text-content-primary">{site.seeking}</span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View my work
            </a>
            <a
              href={`${import.meta.env.BASE_URL}${site.cvFileName}`}
              download
              className="btn-secondary"
            >
              Download CV
            </a>
            <a href="#contact" className="btn-secondary">
              Contact me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex items-center gap-1.5 text-sm text-content-secondary transition-colors hover:text-content-primary"
            >
              <Github size={17} /> GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex items-center gap-1.5 text-sm text-content-secondary transition-colors hover:text-content-primary"
            >
              <Linkedin size={17} /> LinkedIn
            </a>
          </div>
        </div>

        <div className="lg:pt-3">
          <div className="card overflow-hidden">
            <div className="flex items-center gap-1.5 border-b border-edge px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-signal-amber/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-signal-teal/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-signal-violet/70" />
              <span className="ml-2 font-mono text-[12px] text-content-tertiary">status.json</span>
            </div>
            <div className="space-y-4 p-5 font-mono text-[13px] leading-relaxed">
              <Row k="role" v="software_engineering_student" />
              <Row k="year" v="3rd year — 2026/2027" />
              <Row k="school" v="FST, Univ. Tunis El Manar" />
              <Row k="focus" v={["software_eng", "ai_ml", "cloud", "devops"]} />
              <Row k="availability" v="pfe_internship · feb_2027" highlight />
              <div className="flex items-center gap-2 pt-1 text-content-tertiary">
                <span className="text-signal-teal">$</span>
                <span>open_to_work --role="PFE"</span>
                <span className="inline-block h-3.5 w-1.5 animate-blink bg-signal-teal" />
              </div>
            </div>
          </div>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="link-underline mt-4 inline-flex items-center gap-1 text-sm text-content-secondary"
          >
            Connect on LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Row({
  k,
  v,
  highlight,
}: {
  k: string;
  v: string | string[];
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="text-content-tertiary">{k}:</span>
      {Array.isArray(v) ? (
        <span className="flex flex-wrap gap-1.5">
          {v.map((item) => (
            <span key={item} className="tag !py-0.5">
              {item}
            </span>
          ))}
        </span>
      ) : (
        <span className={highlight ? "text-signal-teal" : "text-content-primary"}>{v}</span>
      )}
    </div>
  );
}
