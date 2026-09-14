import type { Certification, LeadershipEvent } from "./types";

export const certifications: Certification[] = [
  { name: "AWS Cloud Practitioner Essentials", provider: "AWS", year: "2025" },
  { name: "Deep Learning Fundamentals", provider: "NVIDIA", year: "2025" },
  { name: "AI Fundamentals", provider: "DataCamp", year: "2025" },
  { name: "AI for Business", provider: "DataCamp", year: "2025" },
  { name: "Data Topics Certifications", provider: "DataCamp", year: "2025" },
];

export const languages = [
  { name: "Arabic" },
  { name: "French" },
  { name: "English" },
];

export const leadershipEvents: LeadershipEvent[] = [
  {
    name: "From AI to Success",
    description:
      "Organized in collaboration with 4C FST, this event connected students with AI career and learning opportunities.",
    stats: ["~100 participants", "Co-organized with 4C FST"],
  },
  {
    name: "LunarHack 2.0",
    description:
      "A 24-hour hackathon at FST centered on AI, Smart Business and Digital Marketing, bringing together participants from across the country.",
    stats: ["24 hours", "~15 institutions represented"],
  },
];
