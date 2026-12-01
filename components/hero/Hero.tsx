'use client';

import { motion, useReducedMotion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { about, isCurrent, timeline } from '@/lib/content';
import { EASE } from '@/lib/utils';
import SplitText from '@/components/motion/SplitText';

const ParticleField = dynamic(() => import('./ParticleField'), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => setWebgl(hasWebGL()), []);
  // Ongoing roles; master's degree first so it reads as the main affiliation.
  const current = timeline
    .filter((t) => isCurrent(t))
    .sort((a, b) => Number(/degree/i.test(b.role)) - Number(/degree/i.test(a.role)))
    .slice(0, 2);
  const particles = webgl && !reduce;

  return (
    <section className="relative flex h-[100svh] min-h-[600px] flex-col justify-end overflow-hidden px-6 pb-8 md:px-12 md:pb-12">
      <h1 className="sr-only">{about.name}</h1>

      {particles ? (
        <ParticleField text="Welcome" />
      ) : (
        webgl !== null && (
          <div aria-hidden className="absolute inset-0 flex items-center justify-center">
            <SplitText
              text="Welcome"
              trigger="mount"
              className="text-[20vw] font-medium leading-none tracking-[-0.06em]"
            />
          </div>
        )
      )}

      <div className="pointer-events-none relative mx-auto grid w-full max-w-site grid-cols-2 items-end gap-6 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-5">
          <p className="label mb-3">{about.name} ({about.location})</p>
          <SplitText
            text={about.tagline}
            as="p"
            trigger="mount"
            delay={0.6}
            className="font-serif text-4xl italic leading-[1.05] md:text-5xl xl:text-6xl"
          />
        </div>
        {current.length > 0 && (
          <motion.div
            className="lg:col-span-3 lg:col-start-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.9 }}
          >
            <p className="label">Now</p>
            {current.map((c) => (
              <p key={c.role} className="mt-2 text-[15px] leading-snug">
                {c.role}
                <br />
                <span className="text-mute">{c.org}</span>
              </p>
            ))}
          </motion.div>
        )}
        <motion.div
          className="flex items-center justify-end gap-3 text-[13px] lg:col-span-3 lg:col-start-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
        >
          <span className="label">Scroll</span>
          <span className="relative block h-12 w-px overflow-hidden bg-line">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-ink"
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
