import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { site } from "../data/site";

const links = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "salima-khabou",
    href: site.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "SalimaKhabou",
    href: site.github,
    icon: Github,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-shell py-20 sm:py-28">
      <div className="card overflow-hidden px-6 py-14 text-center sm:px-14">
        <p className="kicker justify-center">Contact</p>
        <h2 className="h2 mx-auto mt-3 max-w-xl">
          I'm currently looking for a PFE internship starting February 2027 and
          would be happy to connect.
        </h2>

        <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
          {links.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex flex-col items-center gap-2 rounded-xl border border-edge bg-surface-overlay px-5 py-6 transition-colors hover:border-signal-teal/50"
            >
              <Icon size={20} className="text-signal-teal" />
              <span className="text-sm font-medium text-content-primary">{label}</span>
              <span className="flex items-center gap-1 text-[13px] text-content-secondary">
                {value}
                <ArrowUpRight
                  size={12}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
