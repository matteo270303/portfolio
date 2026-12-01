import type { Metadata } from 'next';
import PageHero from '@/components/site/PageHero';
import SectionHead from '@/components/site/SectionHead';
import Reveal from '@/components/motion/Reveal';
import { experiments, STATUS_LABEL } from '@/lib/content';
import type { Experiment } from '@/types';

export const metadata: Metadata = { title: 'Lab' };

const ORDER: Experiment['status'][] = ['in-progress', 'completed', 'archived'];

function Status({ status }: { status: Experiment['status'] }) {
  const live = status === 'in-progress';
  return (
    <span className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em]">
      <span className="relative flex h-2 w-2">
        {live && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${live ? 'bg-accent' : status === 'completed' ? 'bg-ink' : 'bg-line'}`} />
      </span>
      {STATUS_LABEL[status]}
    </span>
  );
}

export default function LabPage() {
  const groups = ORDER.map((s) => ({ status: s, items: experiments.filter((e) => e.status === s) })).filter(
    (g) => g.items.length > 0,
  );

  return (
    <>
      <PageHero
        eyebrow="(Laboratory)"
        title="Lab"
        count={experiments.length}
        intro="Prototypes, experiments and ideas in the works. Some become projects, others stay here."
      />
      {groups.map((g, gi) => (
        <section key={g.status} className="mx-auto max-w-site px-6 pb-24 md:px-12">
          <SectionHead index={String(gi + 1).padStart(2, '0')} title={STATUS_LABEL[g.status]} />
          <div className="grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
            {g.items.map((e, i) => {
              const Tag = e.link ? 'a' : 'div';
              return (
                <Reveal key={e.title} delay={i * 0.08} className="h-full">
                  <Tag
                    {...(e.link ? { href: e.link, target: '_blank', rel: 'noreferrer', 'data-cursor': 'Repo' } : {})}
                    className={`group flex h-full min-h-[320px] flex-col justify-between bg-paper p-8 transition-colors duration-500 ${
                      e.link ? 'hover:bg-accent hover:text-paper' : ''
                    } ${g.status === 'archived' ? 'text-mute' : ''}`}
                  >
                    <Status status={e.status} />
                    <div>
                      <h3 className="text-3xl font-medium tracking-[-0.03em] md:text-4xl">{e.title}</h3>
                      <p className="mt-3 opacity-70">{e.summary}</p>
                      {e.link && (
                        <span className="mt-6 inline-block text-[14px] transition-transform duration-500 group-hover:translate-x-2">
                          GitHub ↗
                        </span>
                      )}
                    </div>
                  </Tag>
                </Reveal>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
