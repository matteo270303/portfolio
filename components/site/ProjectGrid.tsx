'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Project } from '@/types';
import { slugify, unique } from '@/lib/content';
import { EASE } from '@/lib/utils';
import { FilterBar } from './ui';
import { ProjectVisual } from './ProjectList';

const ALL = 'All';

/** Filterable project grid; cards re-flow with layout animations. */
export default function ProjectGrid({ items }: { items: Project[] }) {
  const tags = useMemo(() => [ALL, ...unique(items.flatMap((p) => p.tags))], [items]);
  const [tag, setTag] = useState(ALL);
  const shown = items.filter((p) => tag === ALL || p.tags.includes(tag));

  return (
    <>
      <FilterBar id="projects" options={tags} value={tag} onChange={setTag} />
      <motion.ul layout className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => {
            const index = items.indexOf(p);
            return (
              <motion.li
                key={p.title}
                layout
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.05 }}
                className={i % 2 === 1 ? 'md:mt-24' : ''}
              >
                <Link href={`/projects/${slugify(p.title)}/`} data-cursor="Open" className="group block">
                  <div className="aspect-[4/3] overflow-hidden">
                    <div className="h-full w-full transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]">
                      <ProjectVisual project={p} index={index} />
                    </div>
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                      <span className="link-u">{p.title}</span>
                    </h2>
                    <span className="text-[13px] text-mute">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="mt-2 max-w-lg text-mute">{p.summary}</p>
                  <p className="mt-4 text-[13px] uppercase tracking-[0.12em]">{p.tags.join(' · ')}</p>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
