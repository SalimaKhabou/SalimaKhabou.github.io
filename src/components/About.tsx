import { Cloud, Code2, GraduationCap, Sparkles, Users } from "lucide-react";
import { site } from "../data/site";

const highlights = [
  { icon: GraduationCap, label: "Software Engineering", color: "text-signal-blue" },
  { icon: Sparkles, label: "AI / Machine Learning", color: "text-signal-teal" },
  { icon: Code2, label: "Full-Stack Development", color: "text-signal-violet" },
  { icon: Cloud, label: "Cloud & DevOps", color: "text-signal-amber" },
  { icon: Users, label: "Leadership & Teamwork", color: "text-signal-blue" },
];

export function About() {
  return (
    <section id="about" className="section-shell py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="kicker">About</p>
          <h2 className="h2 mt-3">Engineering with intent, not just code.</h2>
        </div>

        <div>
          <p className="max-w-prose text-[17px] leading-relaxed text-content-secondary">
            I'm a third-year Software Engineering student at the {site.school}. My
            work sits at the intersection of software engineering, AI and cloud
            technologies — I care less about writing code for its own sake and more
            about turning an idea into a complete, working solution: the data
            pipeline, the model, the API, and the interface someone actually uses.
          </p>
          <p className="mt-5 max-w-prose text-[17px] leading-relaxed text-content-secondary">
            That's shown up as backend systems at an enterprise scale, an ML-powered
            recommendation engine, and a growing interest in DevOps practices that
            make software reliable in production, not just on my laptop. Outside of
            engineering, I've spent two years leading a 100-member student AI club
            and consulting for a junior enterprise — work that taught me as much
            about communication and ownership as any codebase has.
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
        </div>
      </div>
    </section>
  );
}
