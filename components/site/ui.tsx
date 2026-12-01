'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { asset, EASE } from '@/lib/utils';
import Magnetic from '@/components/motion/Magnetic';

/** Pill filter bar with a sliding active indicator. */
export function FilterBar({
  options,
  value,
  onChange,
  id,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  id: string;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {options.map((o) => (
        <button
          key={o}
          role="tab"
          aria-selected={o === value}
          onClick={() => onChange(o)}
          className="relative rounded-full border border-ink px-5 py-2 text-[14px]"
        >
          {o === value && (
            <motion.span
              layoutId={`filter-${id}`}
              className="absolute inset-0 rounded-full bg-ink"
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            />
          )}
          <span className={`relative transition-colors ${o === value ? 'text-paper' : ''}`}>{o}</span>
        </button>
      ))}
    </div>
  );
}

/** Round pill button/link with an ink fill that rises on hover. */
export function PillLink({
  href,
  children,
  external,
  download,
  dark,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  download?: boolean;
  dark?: boolean;
}) {
  return (
    <Magnetic strength={0.25}>
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        download={download}
        className={`group relative inline-flex overflow-hidden rounded-full border px-6 py-3 text-[15px] ${
          dark ? 'border-ink bg-ink text-paper' : 'border-ink'
        }`}
      >
        <span
          className={`absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0 ${
            dark ? 'bg-accent' : 'bg-ink'
          }`}
        />
        <span className={`relative transition-colors duration-500 ${dark ? '' : 'group-hover:text-paper'}`}>{children}</span>
      </a>
    </Magnetic>
  );
}

/** Copies text to the clipboard with an animated confirmation. */
export function CopyButton({ text, label, done = 'Copied' }: { text: string; label: string; done?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Magnetic strength={0.25}>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            /* clipboard unavailable */
          }
        }}
        className="relative inline-flex overflow-hidden rounded-full border border-ink px-6 py-3 text-[15px] transition-colors duration-500 hover:bg-ink hover:text-paper"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? 'done' : 'idle'}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {copied ? `${done} ✓` : label}
          </motion.span>
        </AnimatePresence>
      </button>
    </Magnetic>
  );
}

/** Small pill for a paper's publication status (e.g. "Under review"), with a live dot. */
export function StatusBadge({ status }: { status: string }) {
  return (
    <span className="ml-3 inline-flex items-center gap-2 rounded-full border border-accent px-3 py-0.5 align-middle text-[11px] uppercase tracking-[0.14em] text-accent">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      {status}
    </span>
  );
}

/**
 * Native browser PDF viewer (works with static export). Phones and small
 * tablets can't scroll embedded PDFs reliably, so below `md` the viewer is
 * replaced by a card that opens the file full screen.
 */
export function PdfFrame({ src, title, className = 'h-[80vh]' }: { src: string; title: string; className?: string }) {
  const url = asset(src);
  return (
    <>
      <iframe title={title} src={`${url}#view=FitH`} className={`hidden w-full border border-line bg-white md:block ${className}`} />
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="group flex min-h-[180px] flex-col justify-between border border-ink p-6 transition-colors duration-500 active:bg-ink active:text-paper md:hidden"
      >
        <span className="label">PDF</span>
        <span>
          <span className="block text-2xl font-medium leading-tight tracking-[-0.02em]">{title}</span>
          <span className="mt-3 inline-block text-[15px] text-accent">Open full screen ↗</span>
        </span>
      </a>
    </>
  );
}
