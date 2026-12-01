import type { Metadata } from 'next';
import PageHero from '@/components/site/PageHero';
import NoProjects from '@/components/site/NoProjects';
import ProjectGrid from '@/components/site/ProjectGrid';
import { projects } from '@/lib/content';

export const metadata: Metadata = { title: 'Projects' };

export default function ProjectsPage() {
  if (projects.length === 0) return <NoProjects />;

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
