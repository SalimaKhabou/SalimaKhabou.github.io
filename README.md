# Salima Khabou — Portfolio

A personal CV / portfolio website built with **React + TypeScript + Vite + Tailwind CSS**, designed to be hosted for free on **GitHub Pages**.

---

## 1. Project structure

```text
portfolio/
├── .github/workflows/deploy.yml   # Auto-deploy to GitHub Pages on every push to main
├── public/
│   ├── favicon.svg
│   └── Salima-Khabou-CV.pdf       # ← add your real CV here (see step 5)
├── src/
│   ├── components/                # Navbar, Hero, About, Experience, Projects,
│   │                               # Skills, Leadership, Certifications, Contact, Footer
│   ├── data/                      # All editable content lives here
│   │   ├── site.ts                # Name, links, email, intro text
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── certifications.ts      # certifications + languages + leadership events
│   │   └── types.ts
│   ├── hooks/useTheme.ts          # Dark/light mode toggle
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                  # Design tokens (colors, fonts) via CSS variables
├── index.html                     # SEO meta tags, fonts
├── tailwind.config.js
└── vite.config.ts                 # GitHub Pages base-path configuration
```

---

## 2. Install and run locally

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
# from inside the project folder
npm install
npm run dev
```

This starts a local dev server (usually at `http://localhost:5173`) with hot reload.

---

## 3. Build for production

```bash
npm run build
```

This runs a type check and outputs a static site to `dist/`. To preview that build locally exactly as it will appear online:

```bash
npm run preview
```

---

## 4. Push the project to GitHub

Create a **new, empty** repository on GitHub named `portfolio` (or update `REPO_NAME` in `vite.config.ts` if you name it differently), then:

```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/SalimaKhabou/SalimaKhabou.github.io.git
git push -u origin main
```

> This project is already configured as a **user site**: the repo is named `SalimaKhabou.github.io` and `vite.config.ts` uses `base: "/"`, so the site is served from the domain root instead of a `/repo-name/` subpath.

---

## 5. Add your real CV file

Place your actual CV PDF at:

```text
public/Salima-Khabou-CV.pdf
```

The **Download CV** button already points to this file using a base-path-aware link (`import.meta.env.BASE_URL`), so it will work correctly both locally and once deployed under `/portfolio/`. If you rename the file, update `cvFileName` in `src/data/site.ts` to match.

---

## 6. Enable GitHub Pages (one-time setup)

1. On GitHub, open your repository → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. That's it — no branch selection needed, the included workflow handles the rest.

---

## 7. Automatic deployment

This repo includes `.github/workflows/deploy.yml`. Every time you push to `main`:

1. GitHub Actions installs dependencies and runs `npm run build`.
2. The contents of `dist/` are deployed to GitHub Pages automatically.

You can watch progress under the **Actions** tab of your repository. After the first successful run, your site will be live at:

```text
https://SalimaKhabou.github.io/
```

(GitHub shows the exact URL in **Settings → Pages** once the first deployment finishes.)

---

## 8. Updating content later

All real content is centralized in `src/data/`, so you rarely need to touch component code:

| To change...                          | Edit this file                |
| -------------------------------------- | ------------------------------ |
| Name, email, links, intro text, CV file name | `src/data/site.ts`       |
| Work experience                        | `src/data/experience.ts`      |
| Projects                               | `src/data/projects.ts`        |
| Skills groups                          | `src/data/skills.ts`          |
| Certifications, languages, leadership events | `src/data/certifications.ts` |

After editing, just commit and push — the GitHub Action redeploys automatically:

```bash
git add .
git commit -m "Update projects"
git push
```

### Adding a project

Open `src/data/projects.ts` and add a new object to the array:

```ts
{
  name: "New Project Name",
  tagline: "One-line summary",
  description: "A couple of sentences about what it does and how it was built.",
  stack: ["Tech1", "Tech2"],
  domain: "ai", // "ai" | "web" | "data"
  github: "https://github.com/SalimaKhabou/your-repo", // optional
  demo: "https://your-demo-link.com",                  // optional
}
```

### Adding a certification

Open `src/data/certifications.ts`:

```ts
{ name: "Certification Name", provider: "Provider", year: "2026", url: "https://..." }
```

---

## 9. Design notes

- **Dark-first** interface with a working light-mode toggle (top-right, persisted in `localStorage`).
- Typefaces: **Fraunces** (display headings), **Inter** (body/UI), **JetBrains Mono** (technical tags, stack labels, and the terminal-style status panel in the hero).
- Accent colors are used with meaning rather than decoration: violet for software engineering, teal for AI/ML, blue for general links/data.
- Animations are limited to a couple of deliberate moments (hero status blink, section hovers) and respect `prefers-reduced-motion`.

---

## 10. Tech stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — build tool and dev server
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [lucide-react](https://lucide.dev/) — icons
- No backend, no database — fully static, deployable anywhere that serves static files.
