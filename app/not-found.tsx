'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { projects } from '@/lib/content';
import NoProjects from '@/components/site/NoProjects';

export default function NotFound() {
  // On a static host every unknown URL lands here: under /projects/ with no
  // published projects, show the empty state instead of a 404.
  const [noProjects, setNoProjects] = useState(false);
  useEffect(() => {
    setNoProjects(projects.length === 0 && window.location.pathname.includes('/projects/'));
  }, []);

  if (noProjects) return <NoProjects />;

  return (
    <section className="mx-auto flex min-h-[80vh] max-w-site flex-col justify-end px-6 pb-16 md:px-12">
      <p className="label">(Error)</p>
      <h1 className="text-[30vw] font-medium leading-[0.8] tracking-[-0.07em] md:text-[22vw]">
        4<span className="font-serif italic text-accent">0</span>4
      </h1>
      <p className="mt-8 text-xl">
        {"This page doesn't exist. "}
        <Link href="/" className="link-u">
          Back to home →
        </Link>
      </p>
    </section>
  );
}
