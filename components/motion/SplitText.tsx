'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { createElement, type ElementType } from 'react';
import { EASE } from '@/lib/utils';

/**
 * Splits text into words and slides each one up from behind a mask.
 * `trigger="view"` animates when scrolled into view, `"mount"` right away.
 */
export default function SplitText({
  text,
  as = 'span',
  className,
  delay = 0,
  stagger = 0.06,
  trigger = 'view',
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: 'view' | 'mount';
}) {
  const reduce = useReducedMotion();
  const words = text.split(' ');

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word = {
    hidden: { y: reduce ? 0 : '110%', rotate: reduce ? 0 : 4 },
    show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE } },
  };

  const animateProps =
    trigger === 'mount'
      ? { animate: 'show' }
      : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };

  return createElement(
    as,
    { className, 'aria-label': text },
    <motion.span
      aria-hidden
      className="inline"
      variants={container}
      initial="hidden"
      {...animateProps}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span className="inline-block origin-bottom-left" variants={word}>
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>,
  );
}
