import type { Metadata } from 'next';
import PageHero from '@/components/site/PageHero';
import NotesBrowser from '@/components/site/NotesBrowser';
import { notes } from '@/lib/content';

export const metadata: Metadata = { title: 'Notes' };

export default function NotesPage() {
  return (
    <>
      <PageHero
        eyebrow="(Study)"
        title="Notes"
        count={notes.length}
        intro="Seminars, talks and study material, mostly on world models and deep learning. Free to read and download."
      />
      <section className="mx-auto max-w-site px-6 md:px-12">
        <NotesBrowser items={notes} />
      </section>
    </>
  );
}
