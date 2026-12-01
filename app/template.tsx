'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from '@/lib/utils';

/**
 * Re-mounted on every navigation: an ink curtain sweeps off the screen
 * while the new page rises into place.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[80] origin-top bg-ink"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      )}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay: reduce ? 0 : 0.25 }}
      >
        {children}
      </motion.div>
    </>
  );
}
