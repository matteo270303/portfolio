'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import type { Note } from '@/types';
import { unique } from '@/lib/content';
import { asset, EASE } from '@/lib/utils';
import { FilterBar, PdfFrame, PillLink } from './ui';

const ALL = 'All';

/** Notes filtered by field; opening one shows its PDF in an animated sheet. */
export default function NotesBrowser({ items }: { items: Note[] }) {
  const fields = useMemo(() => [ALL, ...unique(items.map((n) => n.field))], [items]);
  const [field, setField] = useState(ALL);
  const [open, setOpen] = useState<Note | null>(null);
  const shown = items.filter((n) => field === ALL || n.field === field);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', esc);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <>
      <FilterBar id="notes" options={fields} value={field} onChange={setField} />
      <motion.ul layout className="mt-12 border-t border-ink">
        <AnimatePresence mode="popLayout">
          {shown.map((n, i) => (
            <motion.li
              key={n.title}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
              className="border-b border-line"
            >
              <button
                onClick={() => n.pdf && setOpen(n)}
                data-cursor={n.pdf ? 'Open' : undefined}
                className="group grid w-full grid-cols-12 items-baseline gap-4 py-8 text-left md:py-10"
              >
                <span className="label col-span-12 md:col-span-3">{n.field}</span>
                <span className="col-span-12 md:col-span-5">
                  <motion.span layoutId={`note-title-${n.title}`} className="block text-3xl font-medium tracking-[-0.03em] transition-colors duration-500 group-hover:text-accent md:text-5xl">
                    {n.title}
                  </motion.span>
                </span>
                <span className="col-span-12 text-mute md:col-span-4">{n.description}</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {open && open.pdf && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end bg-ink/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            data-lenis-prevent
          >
            <motion.div
              role="dialog"
              aria-modal
              aria-label={open.title}
              className="flex h-[92vh] w-full flex-col bg-paper"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.8, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5 md:px-12">
                <div>
                  <p className="label">{open.field}</p>
                  <motion.h2 layoutId={`note-title-${open.title}`} className="text-2xl font-medium tracking-[-0.03em] md:text-4xl">
                    {open.title}
                  </motion.h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {open.slides && (
                    <PillLink href={asset(open.slides)} download dark>
                      Download animated slides (.pptx)
                    </PillLink>
                  )}
                  <PillLink href={asset(open.pdf)} download>
                    {open.slides ? 'PDF' : 'Download'}
                  </PillLink>
                  <button
                    onClick={() => setOpen(null)}
                    className="rounded-full border border-ink px-6 py-3 text-[15px] transition-colors hover:bg-ink hover:text-paper"
                  >
                    Close ✕
                  </button>
                </div>
              </div>
              {open.slides && (
                <p className="px-6 pt-4 text-[14px] text-mute md:px-12">
                  Static preview. The animations are part of the talk: download the .pptx to see the slides as presented.
                </p>
              )}
              <div className="flex-1 p-4 md:p-8">
                <PdfFrame src={open.pdf} title={open.title} className="h-full" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
