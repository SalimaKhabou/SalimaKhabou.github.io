import { Github, Linkedin, MapPin } from "lucide-react";
import { heroStats, site } from "../data/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 sm:pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 h-[420px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-signal-violet/20 via-transparent to-transparent"
      />

      <div className="section-shell relative pb-16 sm:pb-24">
        <div className="max-w-2xl">
          <p className="kicker">{site.focus}</p>

          <h1 className="mt-5 font-display text-[2.6rem] leading-[1.08] text-content-primary sm:text-6xl">
            {site.name}
          </h1>

          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-content-secondary">
            {site.role}
            <span className="flex items-center gap-1 text-sm text-content-tertiary">
              <MapPin size={14} /> {site.location}
            </span>
          </p>

          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-content-secondary">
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
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="btn-icon"
            >
              <Github size={18} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="btn-icon"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-edge pt-8">
          {heroStats.map((s) => (
            <div key={s.label}>
              <dt className="font-display text-3xl text-content-primary">{s.value}</dt>
              <dd className="mt-1 text-[13px] text-content-tertiary">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}