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
}

export interface Note {
  title: string;
  field: string;
  description: string;
  pdf?: string;
}

export interface SkillGroup {
  category: string;
  items: { name: string; level: 1 | 2 | 3 | 4 | 5 }[];
}

export interface TimelineEntry {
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

export interface Experiment {
  title: string;
  status: 'in-progress' | 'completed' | 'archived';
  summary: string;
  link?: string;
}

export interface AboutData {
  name: string;
  tagline: string;
  bio: string[];
  location: string;
  email: string;
  social: { label: string; url: string }[];
  avatarColors: { skin: string; hair: string; shirt: string; pants: string };
}
