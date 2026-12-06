export type ProjectCover = "grid" | "bars" | "rings";

export type Project = {
  name: string;
  summary: string;
  tags: string[];
  year: string;
  cover: ProjectCover;
  /** Add a URL when the case study is ready. */
  href?: string;
};

/**
 * Placeholder entries. Replace the three projects below with real work as it
 * ships; the homepage and case-study links read from this file.
 */
export const PROJECTS: Project[] = [
  {
    name: "Northline",
    summary: "Trip search and booking for a small adventure operator.",
    tags: ["Product design", "Next.js"],
    year: "2026",
    cover: "grid",
  },
  {
    name: "Ledger",
    summary: "Cash-flow dashboard for founders who don't read spreadsheets.",
    tags: ["Dashboard", "React"],
    year: "2026",
    cover: "bars",
  },
  {
    name: "Kiln",
    summary: "Catalogue and order flow for a ceramics studio.",
    tags: ["Site", "Tailwind"],
    year: "2026",
    cover: "rings",
  },
];
