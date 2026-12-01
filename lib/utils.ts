/** Tiny class merger to avoid extra deps. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Resolve a path that lives in /public, accounting for basePath on GH Pages. */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/** Shared easing curve (expo-out) used by every animation. */
export const EASE = [0.22, 1, 0.36, 1] as const;
