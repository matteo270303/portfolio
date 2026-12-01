'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import type { TimelineEntry } from '@/types';
import Reveal from '@/components/motion/Reveal';

/** Vertical timeline whose spine fills in as you scroll through it. */
export default function Timeline({ items }: { items: TimelineEntry[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative ml-2 md:ml-0">
      <span className="absolute bottom-0 left-0 top-0 w-px bg-line md:left-[25%]" />
      <motion.span className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent md:left-[25%]" style={{ scaleY }} />
      {items.map((t) => (
        <li key={`${t.year}-${t.role}`} className="relative grid pb-16 pl-8 md:grid-cols-4 md:pl-0">
          <span className="absolute left-0 top-3 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-accent bg-paper md:left-[25%]" />
          <Reveal y={20} className="md:pr-12 md:text-right">
            <span className="font-serif text-3xl italic leading-tight text-accent md:text-4xl">{t.year}</span>
          </Reveal>
          <Reveal y={30} delay={0.1} className="mt-2 md:col-span-3 md:mt-0 md:pl-12">
            <h3 className="text-2xl font-medium tracking-[-0.02em] md:text-4xl">{t.role}</h3>
            <p className="mt-1 text-mute">{t.org}</p>
            <p className="mt-4 max-w-xl leading-relaxed">{t.description}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
