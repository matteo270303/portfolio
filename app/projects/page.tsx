import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/site/PageHero';
import ProjectGrid from '@/components/site/ProjectGrid';
import { projects } from '@/lib/content';

export const metadata: Metadata = { title: 'Projects' };

export default function ProjectsPage() {
  if (projects.length === 0) {
    return (
      <>
        <PageHero
          eyebrow="(Work)"
          title="Projects"
          intro="The first projects from my research on world models will appear here soon."
        />
        <section className="mx-auto max-w-site px-6 md:px-12">
          <Link href="/research/" className="link-u text-[15px]">
            Meanwhile, see my research →
          </Link>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="(Work)"
        title="Projects"
        count={projects.length}
        intro="Tools, prototypes and products I have built. Filter by technology."
      />
      <section className="mx-auto max-w-site px-6 md:px-12">
        <ProjectGrid items={projects} />
      </section>
    </>
  );
}
