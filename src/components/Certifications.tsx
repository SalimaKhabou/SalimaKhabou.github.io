import { Award } from "lucide-react";
import { certifications, languages } from "../data/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="section-shell py-20 sm:py-28">
      <div className="grid gap-14 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
        <div>
          <p className="kicker">Certifications</p>
          <h2 className="h2 mt-3">Continuing to learn, deliberately.</h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {certifications.map((cert) => (
              <div key={cert.name} className="card flex items-start gap-4 p-5">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-signal-blue/15 text-signal-blue">
                  <Award size={16} />
                </span>
                <div>
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline font-medium text-content-primary"
                    >
                      {cert.name}
                    </a>
                  ) : (
                    <p className="font-medium text-content-primary">{cert.name}</p>
                  )}
                  <p className="mt-1 text-sm text-content-secondary">
                    {cert.provider} · {cert.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="kicker">Languages</p>
          <h2 className="h2 mt-3">Communicating across borders.</h2>
          <ul className="mt-8 space-y-3">
            {languages.map((lang) => (
              <li
                key={lang.name}
                className="card px-5 py-3.5 text-[15px] text-content-primary"
              >
                {lang.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
