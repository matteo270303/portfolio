import Link from 'next/link';
import PageHero from './PageHero';

/** Shown on the Projects pages while no project has been published. */
export default function NoProjects() {
  return (
    <>
      <PageHero eyebrow="(Work)" title="Projects" intro="No projects published yet. They will appear here soon." />
      <section className="mx-auto max-w-site px-6 md:px-12">
        <Link href="/research/" className="link-u text-[15px]">
          Meanwhile, see my research →
        </Link>
      </section>
    </>
  );
}
