import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SplitText from '@/components/motion/SplitText';
import Reveal, { Rule } from '@/components/motion/Reveal';
import Parallax from '@/components/motion/Parallax';
import { PillLink } from '@/components/site/ui';
import { ProjectVisual } from '@/components/site/ProjectList';
import NoProjects from '@/components/site/NoProjects';
import { projectBySlug, projects, slugify } from '@/lib/content';

export function generateStaticParams() {
  // Static export needs at least one path; with no projects it shows the empty state.
  if (projects.length === 0) return [{ slug: 'none' }];
  return projects.map((p) => ({ slug: slugify(p.title) }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projectBySlug(params.slug);
  return { title: p?.title ?? 'Project', description: p?.summary };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projectBySlug(params.slug);
  if (!project) {
    if (projects.length === 0) return <NoProjects />;
    notFound();
  }
  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article>
      <header className="mx-auto max-w-site px-6 pb-12 pt-40 md:px-12 md:pt-52">
        <Link href="/projects/" className="link-u label !text-ink">
          ← Projects
        </Link>
        <div className="mt-8 flex items-start gap-4">
          <SplitText
            text={project.title}
            as="h1"
            trigger="mount"
            delay={0.3}
            className="text-[15vw] font-medium leading-[0.88] tracking-[-0.06em] md:text-[10vw]"
          />
          <sup className="mt-[1.5vw] font-serif text-3xl italic text-accent md:text-5xl">
            ({String(idx + 1).padStart(2, '0')})
          </sup>
        </div>
      </header>

      <section className="mx-auto max-w-site px-6 md:px-12">
        <Rule />
        <div className="grid gap-8 py-8 md:grid-cols-12">
          <Reveal className="md:col-span-3" y={20}>
            <p className="label">Stack</p>
            <p className="mt-2 text-[15px]">{project.tags.join(', ')}</p>
          </Reveal>
          {project.link && (
            <Reveal className="md:col-span-3" y={20} delay={0.08}>
              <p className="label">Link</p>
              <a href={project.link} target="_blank" rel="noreferrer" className="link-u mt-2 inline-block text-[15px]">
                {project.link.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗
              </a>
            </Reveal>
          )}
        </div>
      </section>

      <Reveal className="mx-auto max-w-site px-6 md:px-12">
        <Parallax speed={0.08} className="aspect-[16/9] overflow-hidden">
          <div className="h-[115%] w-full">
            <ProjectVisual project={project} index={idx} />
          </div>
        </Parallax>
      </Reveal>

      <section className="mx-auto grid max-w-site gap-12 px-6 py-24 md:grid-cols-12 md:px-12 md:py-32">
        <Reveal className="md:col-span-3">
          <p className="label">(Overview)</p>
        </Reveal>
        <Reveal className="md:col-span-8 md:col-start-5" delay={0.1}>
          <p className="text-3xl font-medium leading-[1.2] tracking-[-0.02em] md:text-4xl">{project.summary}</p>
          {project.link && (
            <div className="mt-12">
              <PillLink href={project.link} external dark>
                View project ↗
              </PillLink>
            </div>
          )}
        </Reveal>
      </section>

      {next && next !== project && (
        <section className="mx-auto max-w-site px-6 md:px-12">
          <Rule />
          <Link href={`/projects/${slugify(next.title)}/`} data-cursor="Next" className="group block py-16">
            <p className="label">Next project</p>
            <p className="mt-4 text-5xl font-medium tracking-[-0.05em] transition-all duration-700 group-hover:translate-x-4 group-hover:text-accent md:text-9xl">
              {next.title} →
            </p>
          </Link>
        </section>
      )}
    </article>
  );
}
