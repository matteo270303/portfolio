'use client';

import Link from 'next/link';
import { about, NAV } from '@/lib/content';
import Marquee from '@/components/motion/Marquee';
import Magnetic from '@/components/motion/Magnetic';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-32 overflow-hidden bg-ink text-paper">
      <Link href="/contact/" data-cursor="Write" className="block border-b border-white/15 py-10 md:py-16">
        <Marquee baseVelocity={-3}>
          <span className="px-6 text-[18vw] font-medium leading-none tracking-[-0.05em] md:text-[11vw]">
            Let&apos;s work together
          </span>
          <span className="px-6 font-serif text-[18vw] italic leading-none text-accent md:text-[11vw]">—</span>
        </Marquee>
      </Link>

      <div className="mx-auto grid max-w-site gap-12 px-6 py-16 md:grid-cols-12 md:px-12">
        <div className="md:col-span-6 lg:col-span-5">
          <p className="label !text-white/50">Contact</p>
          <Magnetic strength={0.2}>
            <a href={`mailto:${about.email}`} className="link-u mt-4 inline-block text-[6vw] sm:text-2xl xl:text-4xl">
              {about.email}
            </a>
          </Magnetic>
          {about.universityEmail && (
            <a href={`mailto:${about.universityEmail}`} className="link-u mt-3 block w-fit text-lg text-white/70">
              {about.universityEmail}
            </a>
          )}
        </div>
        <div className="md:col-span-2 md:col-start-8 lg:col-span-3 lg:col-start-7">
          <p className="label !text-white/50">Site</p>
          <ul className="mt-4 space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-u">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="label !text-white/50">Social</p>
          <ul className="mt-4 space-y-1">
            {about.social.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer" className="link-u whitespace-nowrap">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-site items-center justify-between px-6 pb-8 text-[13px] text-white/50 md:px-12">
        <span>
          © {year} {about.name} · {about.location}
        </span>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="link-u"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
