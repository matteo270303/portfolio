import aboutJson from '@/content/about.json';
import projectsJson from '@/content/projects.json';
import papersJson from '@/content/papers.json';
import notesJson from '@/content/notes.json';
import skillsJson from '@/content/skills.json';
import timelineJson from '@/content/timeline.json';
import hobbiesJson from '@/content/hobbies.json';
import type { AboutData, Hobby, Note, Paper, Project, SkillGroup, TimelineEntry } from '@/types';

export const about = aboutJson as AboutData;
export const projects = projectsJson as Project[];
export const notes = notesJson as Note[];
export const skills = skillsJson as SkillGroup[];
export const timeline = timelineJson as TimelineEntry[];
export const hobbies = hobbiesJson as Hobby[];

/** Papers, newest first. */
export const papers = [...(papersJson as Paper[])].sort((a, b) => b.year - a.year);

/** URL-safe slug derived from a title (no extra JSON field needed). */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const paperBySlug = (slug: string) => papers.find((p) => slugify(p.title) === slug);
export const projectBySlug = (slug: string) => projects.find((p) => slugify(p.title) === slug);

/** Unique values preserving first-seen order. */
export function unique<T>(values: T[]): T[] {
  return Array.from(new Set(values));
}

/** BibTeX entry generated from paper fields. */
export function bibtex(p: Paper): string {
  const first = (p.authors[0] ?? 'anon').split(/\s+/).pop() ?? 'anon';
  const key = `${slugify(first).replace(/-/g, '')}${p.year}${slugify(p.title).split('-')[0]}`;
  const lines = [
    `  title   = {${p.title}}`,
    `  author  = {${p.authors.join(' and ')}}`,
    `  journal = {${p.venue}}`,
    `  year    = {${p.year}}`,
  ];
  if (p.doi) lines.push(`  doi     = {${p.doi}}`);
  if (p.status) lines.push(`  note    = {${p.status}}`);
  return `@article{${key},\n${lines.join(',\n')}\n}`;
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/**
 * True when a timeline entry is still ongoing: its period says "Present"
 * or ends ("Mon YYYY" or "YYYY") in the future.
 */
export function isCurrent(entry: TimelineEntry, now = new Date()): boolean {
  if (/present/i.test(entry.year)) return true;
  const end = entry.year.split(/[–-]/).pop()?.trim() ?? '';
  const m = end.match(/(?:([A-Za-z]{3})[a-z]*\s+)?(\d{4})/);
  if (!m || !entry.year.match(/[–-]/)) return false;
  const month = m[1] ? MONTHS.indexOf(m[1].toLowerCase()) : 11;
  const endDate = new Date(Number(m[2]), Math.max(0, month) + 1, 0, 23, 59);
  return endDate >= now;
}

/** Primary navigation; sections without content are hidden. */
export const NAV = [
  { href: '/about/', label: 'About' },
  { href: '/research/', label: 'Research' },
  ...(projects.length > 0 ? [{ href: '/projects/', label: 'Projects' }] : []),
  { href: '/notes/', label: 'Notes' },
  { href: '/contact/', label: 'Contact' },
];
