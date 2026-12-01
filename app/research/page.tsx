import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/site/PageHero';
import Reveal, { Rule } from '@/components/motion/Reveal';
import { papers, slugify } from '@/lib/content';
import { StatusBadge } from '@/components/site/ui';

export const metadata: Metadata = { title: 'Research' };

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="(Research)"
        title="Publications"
        count={papers.length}
        intro="Papers, articles and research work. Each entry comes with its abstract, PDF and a ready-to-copy citation."
      />
      <section className="mx-auto max-w-site px-6 md:px-12">
        <div className="hidden grid-cols-12 gap-4 pb-4 md:grid">
          <span className="label col-span-2">Year</span>
          <span className="label col-span-6">Title</span>
          <span className="label col-span-4">Venue</span>
        </div>
        <Rule />
        <ul>
          {papers.map((p, i) => (
            <li key={p.title}>
              <Reveal y={24} delay={i * 0.06}>
                <Link
                  href={`/research/${slugify(p.title)}/`}
                  data-cursor="Read"
                  className="group relative grid grid-cols-12 gap-4 overflow-hidden py-8 md:py-12"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" />
                  <span className="relative col-span-12 font-serif text-3xl italic text-accent md:col-span-2 md:pl-4 md:text-5xl">
                    {p.year}
                  </span>
                  <div className="relative col-span-12 transition-colors duration-500 group-hover:text-paper md:col-span-6">
                    <h2 className="text-3xl font-medium leading-[1.05] tracking-[-0.03em] md:text-5xl">{p.title}</h2>
                    <p className="mt-3 text-mute transition-colors group-hover:text-paper/60">{p.authors.join(', ')}</p>
                  </div>
                  <div className="relative col-span-12 flex items-start justify-between gap-4 text-[15px] transition-colors duration-500 group-hover:text-paper md:col-span-4 md:pr-4">
                    <span>
                      {p.venue}
                      {p.status && <StatusBadge status={p.status} />}
                    </span>
                    <span className="translate-x-[-8px] opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                      →
                    </span>
                  </div>
                </Link>
              </Reveal>
              <Rule className="!bg-line" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
