import type { Experience } from "./types";

export const experience: Experience[] = [
  {
    company: "Sofrecom Tunisia — Orange Group",
    role: "Software Engineering Intern",
    period: "Summer 2026",
    summary:
      "Integrated a new business-rules metadata module into a large, existing internal information system, giving teams a read-only catalogue synchronized from Drools rule files.",
    bullets: [
      "Built a multi-module Maven backend (model, JPA consumer, business, Jersey provider) with a non-blocking startup listener.",
      "Designed an idempotent synchronization process, using SHA-256 hashing to detect changes across Drools .drl rule files.",
      "Implemented JWT authentication via a custom header, PDF report generation with iText 5, and filtered CSV export.",
      "Built the Angular 16 interface, including blob-based file downloads, and fixed a CriteriaQuery filtering bug involving Strings and Enums.",
    ],
    stack: ["Java", "Spring", "Maven", "Angular 16", "JPA", "Jersey", "JWT", "Drools"],
    details: [
      {
        label: "Architecture",
        items: [
          "Multi-module Maven project separating domain model, persistence, business logic and REST layer",
          "Non-blocking startup listener so the catalogue sync never delays application boot",
          "Idempotent synchronization job, safe to re-run without duplicating or corrupting data",
        ],
      },
      {
        label: "Data & reporting",
        items: [
          "SHA-256 hashing to detect rule changes across Drools .drl files without reprocessing unchanged rules",
          "PDF report generation with iText 5 and filtered CSV export for business users",
          "Fixed a CriteriaQuery filtering issue mixing String and Enum comparisons",
        ],
      },
    ],
  },
  {
    company: "Mobelite Labs Tunisia",
    role: "AI/ML & Web Development Intern",
    period: "July – August 2025",
    summary:
      "Built an AI-powered travel recommendation system end to end, from data exploration to a Flask API and a working web interface, following the CRISP-DM methodology.",
    bullets: [
      "Explored and prepared datasets covering users, places, ratings and reviews using CRISP-DM.",
      "Implemented and compared KNN collaborative filtering, Decision Tree regression and Random Forest regression.",
      "Selected the Decision Tree model based on evaluation results, then served it through a Flask API.",
      "Built endpoints including /travel_styles, /preferred_activities, /countries, /places_by_country/<country> and /recommend.",
      "Built the frontend with HTML, Tailwind CSS and Select2 for a smooth filtering experience.",
    ],
    stack: ["Python", "Flask", "Scikit-learn", "CRISP-DM", "Tailwind CSS"],
  },
  {
    company: "Société Tunisienne de l'Électricité et du Gaz (STEG)",
    role: "Web Development Intern",
    period: "July 2024 · 1 month",
    location: "Sfax, Tunisia",
    summary:
      "One-month internship contributing to internal web tooling as an early hands-on introduction to professional software development.",
    bullets: [
      "Contributed to internal web development tasks in a professional engineering environment.",
      "Gained first exposure to working within an established codebase and team workflow.",
    ],
    stack: ["Web Development"],
  },
  {
    company: "OPTIMA Junior Entreprise",
    role: "IT Consultant → Business Development Consultant",
    period: "Sept 2024 – Aug 2026",
    summary:
      "Two consecutive roles combining technical consulting with client-facing business development, building skills that complement engineering work.",
    bullets: [
      "IT Consultant (Sept 2024 – Aug 2025): advised on technical projects and supported client delivery.",
      "Business Development Consultant (Sept 2025 – Aug 2026): led client interaction, proposal development and team coordination.",
      "Developed communication, negotiation and problem-solving skills alongside day-to-day teamwork.",
    ],
    stack: ["Consulting", "Client Relations", "Team Coordination"],
  },
];
