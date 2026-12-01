'use client';

import { AnimatePresence, animate, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { about } from '@/lib/content';
import { EASE } from '@/lib/utils';

/** First-visit intro: a counter to 100, then the panel lifts away. */
export default function Preloader() {
  const [show, setShow] = useState(true);
  const [instant, setInstant] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    const seen = sessionStorage.getItem('intro-seen');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce) {
      setInstant(true);
      setShow(false);
      return;
    }
    document.documentElement.style.overflow = 'hidden';
    const c = animate(0, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => {
        sessionStorage.setItem('intro-seen', '1');
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = '';
        }, 250);
      },
    });
    return () => c.stop();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader fixed inset-0 z-[90] flex flex-col justify-between bg-ink p-6 text-paper md:p-12"
          exit={instant ? { opacity: 0 } : { y: '-100%' }}
          transition={{ duration: instant ? 0.25 : 1, ease: EASE }}
        >
          <div className="flex justify-between text-[13px] text-white/60">
            <span>{about.name} — Portfolio</span>
            <span>{about.location}</span>
          </div>
          <div className="flex items-end justify-between">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="max-w-md text-xl text-white/80"
              >
                {about.tagline}
              </motion.p>
            </div>
            <span className="text-[22vw] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums md:text-[14vw]">
              {n}
              <span className="text-accent">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
