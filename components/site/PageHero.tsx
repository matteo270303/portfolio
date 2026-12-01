'use client';

import { motion } from 'framer-motion';
import SplitText from '@/components/motion/SplitText';
import { EASE } from '@/lib/utils';

/** Large title block at the top of every inner page. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  count,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  count?: number;
}) {
  return (
    <section className="mx-auto max-w-site px-6 pb-16 pt-40 md:px-12 md:pb-24 md:pt-52">
      <motion.p
        className="label"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
      >
        {eyebrow}
      </motion.p>
      <div className="mt-4 flex items-start gap-4">
        <SplitText
          text={title}
          as="h1"
          trigger="mount"
          delay={0.35}
          className="text-[17vw] font-medium leading-[0.85] tracking-[-0.06em] md:text-[11vw]"
        />
        {count !== undefined && (
          <motion.sup
            className="mt-[1.5vw] font-serif text-3xl italic text-accent md:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.8 }}
          >
            ({count})
          </motion.sup>
        )}
      </div>
      {intro && (
        <motion.p
          className="mt-10 max-w-2xl text-xl leading-snug text-mute md:ml-[33%] md:text-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.7 }}
        >
          {intro}
        </motion.p>
      )}
    </section>
  );
}
