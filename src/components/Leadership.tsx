import { Users, Calendar, MapPin } from "lucide-react";
import { leadershipEvents } from "../data/certifications";

export function Leadership() {
  return (
    <section id="leadership" className="section-shell py-20 sm:py-28">
      <div className="mb-14 max-w-xl">
        <p className="kicker">Leadership</p>
        <h2 className="h2 mt-3">Building things beyond code.</h2>
      </div>

      <div className="card overflow-hidden">
        <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-signal-violet/15 text-signal-violet">
                <Users size={20} />
              </span>
              <div>
                <p className="font-display text-xl text-content-primary">President</p>
                <p className="text-sm text-content-secondary">AI Club, FST · 2025–2026</p>
              </div>
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-content-secondary">
              Led a student organization of roughly 100 members focused on AI
              education — responsible for team leadership, event organization,
              sponsorship coordination and communication across the club's
              activities for the full academic year.
            </p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-4xl text-signal-teal">~100</span>
              <span className="text-sm text-content-secondary">members led</span>
            </div>
          </div>

          <div className="space-y-5">
            {leadershipEvents.map((event) => (
              <div key={event.name} className="rounded-xl border border-edge bg-surface-overlay p-5">
                <h3 className="font-display text-lg text-content-primary">{event.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-content-secondary">
                  {event.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {event.stats.map((stat) => (
                    <span
                      key={stat}
                      className="flex items-center gap-1.5 rounded-full border border-edge bg-surface-raised px-3 py-1 text-[12px] text-content-secondary"
                    >
                      {stat.includes("hour") ? <Calendar size={12} /> : <MapPin size={12} />}
                      {stat}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
