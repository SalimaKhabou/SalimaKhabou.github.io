import type { Experience } from "./types";

export const experience: Experience[] = [
  {
    company: "Sofrecom",
    role: "Software Engineering Intern",
    period: "Jul – Aug 2026",
    location: "Tunis, Tunisia",
    summary:
      "Integrated a Drools business-rules module into an existing enterprise information system, within an Agile team.",
    bullets: [
      "Built a catalog that synchronizes 615 Drools rules (.drl) idempotently, using Java, Spring, JPA and SHA-256 hashing.",
      "Developed Angular 16 features secured with JWT authentication.",
    ],
    stack: ["Java", "Spring", "JPA", "Angular 16", "JWT", "Drools"],
  },
  {
    company: "Mobelite Labs",
    role: "Machine Learning Intern",
    period: "Jul – Aug 2025",
    location: "Tunis, Tunisia",
    summary:
      "Built a travel recommendation system, from data exploration to a working web interface.",
    bullets: [
      "Trained a scikit-learn model reaching a 0.898 F1-score and 92% recall.",
      "Preprocessed data with Pandas and NumPy, evaluated and visualized results with Matplotlib and Seaborn.",
      "Built a Flask web interface to serve the recommendations.",
    ],
    stack: ["Python", "scikit-learn", "Flask", "Pandas", "NumPy"],
  },
  {
    company: "STEG",
    role: "Web Development Intern",
    period: "Jul 2024",
    location: "Sfax, Tunisia",
    summary: "One-month internship building a full-stack web application.",
    bullets: [
      "Developed a full-stack Django web app.",
      "Optimized ORM queries and indexing, reducing data processing time by 20%.",
    ],
    stack: ["Django", "Python", "ORM"],
  },
];