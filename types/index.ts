/**
 * Content types. Each one mirrors a JSON file in /content.
 */

export interface Project {
  title: string;
  summary: string;
  tags: string[];
  link?: string;
  image?: string;
}

export interface Paper {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  abstract: string;
  pdf?: string;
  doi?: string;
  /** Publication status, e.g. "Under review". Omit once published. */
  status?: string;
}

export interface Note {
  title: string;
  field: string;
  description: string;
  /** PDF shown in the in-page viewer. */
  pdf?: string;
  /** Original slide deck offered as a download (kept untouched). */
  slides?: string;
}

export interface SkillGroup {
  category: string;
  items: { name: string; level: 1 | 2 | 3 | 4 | 5 }[];
}

export interface TimelineEntry {
  /** Period, e.g. "2022", "Oct 2025 – Jun 2027" or "Oct 2026 – Present". */
  year: string;
  role: string;
  org: string;
  description: string;
}

export interface Hobby {
  name: string;
  description: string;
  icon: string;
}

export interface AboutData {
  name: string;
  tagline: string;
  bio: string[];
  location: string;
  /** Personal email. */
  email: string;
  /** University email. */
  universityEmail?: string;
  social: { label: string; url: string }[];
  avatarColors: { skin: string; hair: string; shirt: string; pants: string };
}
