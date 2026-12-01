import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SplitText from '@/components/motion/SplitText';
import Reveal, { Rule } from '@/components/motion/Reveal';
import { CopyButton, PdfFrame, PillLink, StatusBadge } from '@/components/site/ui';
import { bibtex, paperBySlug, papers, slugify } from '@/lib/content';
import { asset } from '@/lib/utils';

export function generateStaticParams() {
  return papers.map((p) => ({ slug: slugify(p.title) }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = paperBySlug(params.slug);
  return { title: p?.title ?? 'Paper', description: p?.abstract };
}

export default function PaperPage({ params }: { params: { slug: string } }) {
  const paper = paperBySlug(params.slug);
  if (!paper) notFound();
  const idx = papers.indexOf(paper);
  const next = papers[(idx + 1) % papers.length];

  const meta = [
    { k: 'Authors', v: paper.authors.join(', ') },
    { k: paper.status ? 'Submitted to' : 'Published in', v: paper.venue },
    ...(paper.status ? [{ k: 'Status', v: paper.status }] : []),
    { k: 'Year', v: String(paper.year) },
    ...(paper.doi ? [{ k: 'DOI', v: paper.doi }] : []),
  ];

  return (
    <article>
      <header className="mx-auto max-w-site px-6 pb-16 pt-40 md:px-12 md:pt-52">
        <Link href="/research/" className="link-u label !text-ink">
          ← Publications
        </Link>
        <SplitText
          text={paper.title}
          as="h1"
          trigger="mount"
          delay={0.3}
          stagger={0.04}
          className="mt-8 block max-w-6xl text-5xl font-medium leading-[0.95] tracking-[-0.045em] md:text-8xl"
        />
        {paper.status && (
          <Reveal delay={0.6} y={10} className="-ml-3 mt-8">
            <StatusBadge status={paper.status} />
          </Reveal>
        )}
      </header>

      <section className="mx-auto max-w-site px-6 md:px-12">
        <Rule />
        <dl className="grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          {meta.map((m, i) => (
            <Reveal key={m.k} delay={0.4 + i * 0.07} y={20}>
              <dt className="label">{m.k}</dt>
              <dd className="mt-2 text-[15px]">{m.v}</dd>
            </Reveal>
          ))}
        </dl>
        <Rule className="!bg-line" />

        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <Reveal className="md:col-span-3">
            <p className="label">(Abstract)</p>
          </Reveal>
          <Reveal className="md:col-span-8 md:col-start-5" delay={0.1}>
            <p className="text-xl leading-relaxed first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-accent md:text-2xl">
              {paper.abstract}
            </p>
            <div className="mt-12 flex flex-wrap gap-3">
              {paper.pdf && (
                <PillLink href={asset(paper.pdf)} external dark>
                  Open PDF ↗
                </PillLink>
              )}
              {paper.pdf && (
                <PillLink href={asset(paper.pdf)} download>
                  Download
                </PillLink>
              )}
              {paper.doi && (
                <PillLink href={`https://doi.org/${paper.doi}`} external>
                  DOI ↗
                </PillLink>
              )}
              <CopyButton text={bibtex(paper)} label="Copy BibTeX" />
            </div>
          </Reveal>
        </div>

        {paper.pdf && (
          <Reveal>
            <PdfFrame src={paper.pdf} title={paper.title} />
          </Reveal>
        )}
      </section>

      {next && next !== paper && (
        <section className="mx-auto mt-32 max-w-site px-6 md:px-12">
          <Rule />
          <Link href={`/research/${slugify(next.title)}/`} data-cursor="Next" className="group block py-16">
            <p className="label">Next paper</p>
            <p className="mt-4 text-4xl font-medium tracking-[-0.04em] transition-all duration-700 group-hover:translate-x-4 group-hover:text-accent md:text-7xl">
              {next.title} →
            </p>
          </Link>
        </section>
      )}
    </article>
  );
}
