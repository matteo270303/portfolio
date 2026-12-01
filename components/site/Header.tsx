'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { about, NAV } from '@/lib/content';
import { EASE } from '@/lib/utils';
import Magnetic from '@/components/motion/Magnetic';

/** Fixed header: hides on scroll down, returns on scroll up. */
export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 160 && !open);
    setScrolled(v > 24);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const isActive = (href: string) => pathname?.startsWith(href.replace(/\/$/, ''));

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div
          className={`mx-auto flex max-w-site items-center justify-between px-6 transition-[padding,background-color] duration-500 md:px-12 ${
            scrolled && !open ? 'bg-paper/85 py-4 backdrop-blur-md' : 'py-6'
          }`}
        >
          <Link href="/" className="group relative z-10 flex items-center gap-2 text-[15px] font-medium">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent transition-transform duration-500 group-hover:scale-150" />
            {about.name}
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <Magnetic key={item.href} strength={0.25}>
                <Link href={item.href} className="relative block px-4 py-2 text-[15px]">
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                    />
                  )}
                  <span className={`relative ${isActive(item.href) ? 'text-paper' : ''}`}>{item.label}</span>
                </Link>
              </Magnetic>
            ))}
          </nav>

          <button
            className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <motion.span className="block h-px w-6 bg-current" animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }} />
            <motion.span className="block h-px w-6 bg-current" animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-paper px-6 pb-10 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <ul className="flex flex-col gap-1">
              {NAV.map((item, i) => (
                <li key={item.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.05 }}
                  >
                    <Link href={item.href} className="flex items-baseline gap-4 text-[13vw] font-medium leading-[1.05] tracking-[-0.04em]">
                      <span className="text-[12px] tracking-normal text-mute">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[14px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <a href={`mailto:${about.email}`} className="link-u">
                {about.email}
              </a>
              <span className="flex gap-4">
                {about.social.map((s) => (
                  <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="link-u">
                    {s.label} ↗
                  </a>
                ))}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
