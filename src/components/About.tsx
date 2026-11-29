import { Cloud, Code2, GraduationCap, Sparkles } from "lucide-react";
import { site } from "../data/site";

const highlights = [
  { icon: Cloud, label: "Cloud & DevOps", color: "text-signal-amber" },
  { icon: Sparkles, label: "AI / Machine Learning", color: "text-signal-teal" },
  { icon: Code2, label: "Backend & Microservices", color: "text-signal-violet" },
];

export function About() {
  return (
    <section id="about" className="section-shell py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="kicker">About</p>
          <h2 className="h2 mt-3">Engineering with intent, not just code.</h2>
        </div>

        <div>
          <p className="max-w-prose text-[17px] leading-relaxed text-content-secondary">
            I'm a final-year Software Engineering student at the {site.school}. I
            care about taking an idea all the way to a working solution — the
            data, the model, the API, the infrastructure it runs on, and the
            monitoring that keeps it healthy.
          </p>
          <p className="mt-5 max-w-prose text-[17px] leading-relaxed text-content-secondary">
            Recently that has meant microservices with Spring Cloud, highly
            available architectures on AWS, CI/CD pipelines deployed to
            Kubernetes, and machine learning models in production-style
            interfaces.
          </p>

          <ul className="mt-8 flex flex-wrap gap-3">
            {highlights.map(({ icon: Icon, label, color }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-edge bg-surface-raised px-4 py-2 text-sm text-content-secondary"
              >
                <Icon size={16} className={color} />
                {label}
              </li>
            ))}
          </ul>

          <div className="card mt-8 flex items-start gap-4 p-5">
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-signal-blue/15 text-signal-blue">
              <GraduationCap size={17} />
            </span>
            <div>
              <p className="font-medium text-content-primary">
                Engineering Degree — Software Engineering
              </p>
              <p className="mt-1 text-sm text-content-secondary">
                {site.school} · Sep 2022 – Jul 2027
              </p>
              <p className="mt-1 text-[13px] text-content-tertiary">
                Baccalaureate in Mathematics · 17/20
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}