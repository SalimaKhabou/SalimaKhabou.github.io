import { site } from "../data/site";

export function Footer() {
  return (
    <footer className="border-t border-edge">
      <div className="section-shell flex flex-col items-center gap-3 py-8 text-sm text-content-tertiary sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="font-mono text-[12px]">Built with React · TypeScript · Tailwind</p>
      </div>
    </footer>
  );
}
