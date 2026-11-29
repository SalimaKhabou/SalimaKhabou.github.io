import type { Activity, Certification, Language } from "./types";

export const certifications: Certification[] = [
  { name: "AWS Certified Cloud Practitioner (CLF-C02)", provider: "AWS" },
  { name: "Deep Learning Fundamentals", provider: "NVIDIA" },
  { name: "AI Fundamentals", provider: "DataCamp" },
  { name: "AI for Business", provider: "DataCamp" },
  { name: "Data Topics", provider: "DataCamp"},
];

export const languages: Language[] = [
  { name: "Arabic", level: "Native" },
  { name: "French", level: "Fluent · C1" },
  { name: "English", level: "Fluent · C1" },
];

// Builds ["…/photos/<folder>/photo1.png", "…/photo2.png", …]
// Files live in public/photos/<folder>/

const photoSet = (folder: string, count: number) =>
  Array.from(
    { length: count },
    (_, i) => `${import.meta.env.BASE_URL}photos/${folder}/photo${i + 1}.jpg`
  );
export const activities: Activity[] = [
  {
    role: "President",
    organization: "ATIA Club FST",
    period: "Sep 2025 – Jul 2026",
    description:
      "Led a 150-member AI club, coordinating teams and organizing technical events for 300+ participants.",
    stat: { value: "150", label: "members led" },
    tags: ["Leadership", "Problem-solving"],
    photos: photoSet("atia", 18), // ← number of photos in public/photos/atia/
  },
  {
    role: "IT Consultant",
    organization: "Optima Junior Entreprise",
    period: "Sep 2024 – Jul 2026",
    description:
      "Worked on client IT projects within the junior enterprise, alongside project management and day-to-day teamwork.",
    tags: ["Project Management", "Teamwork"],
    photos: photoSet("optima", 20), // ← number of photos in public/photos/optima/
  },
];