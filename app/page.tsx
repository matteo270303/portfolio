import Link from 'next/link';
import Hero from '@/components/hero/Hero';
import ScrollText from '@/components/motion/ScrollText';
import Counter from '@/components/motion/Counter';
import Reveal from '@/components/motion/Reveal';
import Marquee from '@/components/motion/Marquee';
import Magnetic from '@/components/motion/Magnetic';
import SectionHead from '@/components/site/SectionHead';
import ProjectList from '@/components/site/ProjectList';
import { about, experiments, notes, papers, projects, skills, slugify } from '@/lib/content';

export default function HomePage() {
  const featured = papers[0];
  const allSkills = skills.flatMap((g) => g.items).sort((a, b) => b.level - a.level);
  const half = Math.ceil(allSkills.length / 2);
  const stats = [
    { n: papers.length, label: 'Publications', href: '/research/' },
    { n: projects.length, label: 'Projects', href: '/projects/' },
    { n: experiments.length, label: 'Experiments', href: '/lab/' },
    { n: notes.length, label: 'Note collections', href: '/notes/' },
  ];

  return (
    <>
      <Hero />

      {/* Intro */}
      <section className="mx-auto max-w-site px-6 py-32 md:px-12 md:py-48">
        <p className="label mb-8">(Intro)</p>
        <ScrollText
          text={about.bio.slice(0, 2).join(' ')}
          className="max-w-6xl text-3xl font-medium leading-[1.12] tracking-[-0.03em] md:text-6xl"
        />
        <Reveal className="mt-14 md:ml-[50%]">
          <Magnetic>
            <Link
              href="/about/"
              className="group inline-flex items-center gap-4 rounded-full border border-ink px-7 py-4 text-[15px] transition-colors duration-500 hover:bg-ink hover:text-paper"
            >
              About me
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </Link>
          </Magnetic>
        </Reveal>
      </section>

      {/* Numbers */}
      <section className="mx-auto grid max-w-site grid-cols-2 border-y border-line md:grid-cols-4">
        {stats.map((s, i) => (
          <Link
            key={s.label}
            href={s.href}
            className={`group px-6 py-10 transition-colors duration-500 hover:bg-ink hover:text-paper md:px-12 md:py-14 ${
              i > 0 ? 'border-l border-line' : ''
            } ${i === 2 ? 'border-l-0 md:border-l' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''}`}
          >
            <span className="block text-7xl font-medium tracking-[-0.05em] md:text-8xl">
              <Counter to={s.n} />
            </span>
            <span className="mt-3 block text-[15px] text-mute transition-colors group-hover:text-paper/70">{s.label} →</span>
          </Link>
        ))}
      </section>

      {/* Featured research */}
      {featured && (
        <section className="mx-auto max-w-site px-6 pt-32 md:px-12 md:pt-48">
          <SectionHead index="01" title="Research" href="/research/" cta="All publications" />
          <Reveal>
            <Link
              href={`/research/${slugify(featured.title)}/`}
              data-cursor="Read"
              className="group grid gap-8 md:grid-cols-12"
            >
              <span className="font-serif text-8xl italic leading-none text-accent md:col-span-3 md:text-[10rem]">
                {featured.year}
              </span>
              <div className="md:col-span-8 md:col-start-5">
                <p className="label">{featured.venue}</p>
                <h3 className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.035em] transition-colors duration-500 group-hover:text-accent md:text-6xl">
                  {featured.title}
                </h3>
                <p className="mt-4 text-mute">{featured.authors.join(', ')}</p>
                <p className="mt-8 max-w-2xl text-lg leading-relaxed">{featured.abstract}</p>
                <span className="link-u mt-8 inline-block text-[15px]">Read the paper →</span>
              </div>
            </Link>
          </Reveal>
        </section>
      )}

      {/* Projects */}
      <section className="mx-auto max-w-site px-6 pt-32 md:px-12 md:pt-48">
        <SectionHead index="02" title="Selected work" href="/projects/" cta="All projects" />
        <ProjectList items={projects.slice(0, 4)} />
      </section>

      {/* Skills marquee */}
      <section className="mt-32 space-y-2 border-y border-line py-10 md:mt-48">
        <Marquee baseVelocity={-1.5}>
          {allSkills.slice(0, half).map((s) => (
            <span key={s.name} className="flex items-center text-5xl font-medium tracking-[-0.04em] md:text-8xl">
              <span className="px-6">{s.name}</span>
              <span className="font-serif text-accent">✳</span>
            </span>
          ))}
        </Marquee>
        <Marquee baseVelocity={1.5}>
          {allSkills.slice(half).map((s) => (
            <span key={s.name} className="flex items-center font-serif text-5xl italic text-mute md:text-8xl">
              <span className="px-6">{s.name}</span>
              <span className="text-ink">·</span>
            </span>
          ))}
        </Marquee>
      </section>
    </>
  );
}
