import { skillGroups } from "../data/skills";

export function Skills() {
  return (
    <section id="skills" className="section-shell py-20 sm:py-28">
      <div className="mb-14 max-w-xl">
        <p className="kicker">Skills</p>
        <h2 className="h2 mt-3">Tools I reach for.</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-content-secondary">
          Grouped by where they fit, not stacked into a single wall of logos. A
          few AI/ML areas are marked as ones I'm actively growing into rather
          than claiming deep expertise in.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className="card p-6">
            <h3 className="font-display text-lg text-content-primary">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
