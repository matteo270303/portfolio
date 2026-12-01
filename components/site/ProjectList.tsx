'use client';

import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import type { Project } from '@/types';
import { slugify } from '@/lib/content';
import { asset, EASE } from '@/lib/utils';
import { Rule } from '@/components/motion/Reveal';

/** Fallback visual for projects without an image: a typographic tile. */
export function ProjectTile({ project, index, className = '' }: { project: Project; index: number; className?: string }) {
  const tones = ['bg-accent text-paper', 'bg-ink text-paper', 'bg-[#D8D2C4] text-ink'];
  return (
    <div className={`flex h-full w-full flex-col justify-between p-5 ${tones[index % tones.length]} ${className}`}>
      <span className="text-[12px] uppercase tracking-[0.14em] opacity-70">{project.tags.join(' / ')}</span>
      <span className="font-serif text-5xl italic leading-none">{project.title}</span>
    </div>
  );
}

export function ProjectVisual({ project, index }: { project: Project; index: number }) {
  return project.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset(project.image)} alt="" className="h-full w-full bg-[#E7E3DA] object-cover" />
  ) : (
    <ProjectTile project={project} index={index} />
  );
}

/**
 * Editorial index of projects. Hovering a row reveals a floating preview
 * that trails the pointer.
 */
export default function ProjectList({ items }: { items: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul>
        {items.map((p, i) => (
          <li key={p.title} onPointerEnter={() => setActive(i)}>
            <Link
              href={`/projects/${slugify(p.title)}/`}
              data-cursor="Open"
              className="group grid grid-cols-12 items-baseline gap-4 py-7 md:py-10"
            >
              <span className="col-span-2 text-[13px] text-mute md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
              <span className="col-span-10 text-3xl font-medium tracking-[-0.03em] transition-[transform,color] duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-4 group-hover:text-accent md:col-span-6 md:text-6xl">
                {p.title}
              </span>
              <span className="col-span-10 col-start-3 text-[15px] text-mute md:col-span-5 md:col-start-auto md:text-right">
                {p.tags.join(' · ')}
              </span>
            </Link>
            <Rule className="!bg-line" />
          </li>
        ))}
      </ul>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[260px] w-[360px] overflow-hidden md:block"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: active === null ? 0 : 1, opacity: active === null ? 0 : 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <AnimatePresence initial={false}>
          {active !== null && (
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <ProjectVisual project={items[active]} index={active} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
