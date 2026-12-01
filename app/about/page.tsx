import type { Metadata } from 'next';
import PageHero from '@/components/site/PageHero';
import SectionHead from '@/components/site/SectionHead';
import Timeline from '@/components/site/Timeline';
import Reveal from '@/components/motion/Reveal';
import Parallax from '@/components/motion/Parallax';
import { about, hobbies, skills, timeline } from '@/lib/content';

export const metadata: Metadata = { title: 'About' };

export default function AboutPage() {
  const { skin, hair, shirt, pants } = about.avatarColors;
  return (
    <>
      <PageHero eyebrow="(About)" title="About me" intro={about.tagline} />

      {/* Bio */}
      <section className="mx-auto grid max-w-site gap-12 px-6 md:grid-cols-12 md:px-12">
        <div className="md:col-span-4">
          {/* Abstract portrait built from the avatar palette */}
          <Parallax speed={0.12} className="aspect-[3/4] overflow-hidden">
            <div className="flex h-[120%] flex-col">
              <div className="flex-[3]" style={{ background: hair }} />
              <div className="flex-[4]" style={{ background: skin }} />
              <div className="flex-[5]" style={{ background: shirt }} />
              <div className="flex-[4]" style={{ background: pants }} />
            </div>
          </Parallax>
          <div className="mt-4 flex justify-between text-[13px] text-mute">
            <span>{about.name}</span>
            <span>{about.location}</span>
          </div>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          {about.bio.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p
                className={
                  i === 0
                    ? 'mb-10 text-3xl font-medium leading-[1.15] tracking-[-0.025em] md:text-5xl'
                    : 'mb-6 max-w-2xl text-lg leading-relaxed text-mute md:text-xl'
                }
              >
                {p}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-site px-6 pt-32 md:px-12 md:pt-48">
        <SectionHead index="01" title="Experience" />
        <Timeline items={timeline} />
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-site px-6 pt-24 md:px-12 md:pt-32">
        <SectionHead index="02" title="Skills" />
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g, gi) => (
            <Reveal key={g.category} delay={gi * 0.08} className="bg-paper p-6 md:p-8">
              <h3 className="label">{g.category}</h3>
              <ul className="mt-6 space-y-3">
                {[...g.items]
                  .sort((a, b) => b.level - a.level)
                  .map((s) => (
                    <li key={s.name} className="flex items-center justify-between text-xl tracking-[-0.01em]">
                      {s.name}
                      {s.level >= 5 && <span className="text-[11px] uppercase tracking-[0.14em] text-accent">Core</span>}
                    </li>
                  ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Hobbies */}
      <section className="mx-auto max-w-site px-6 pt-32 md:px-12 md:pt-48">
        <SectionHead index="03" title="Off the clock" />
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((h, i) => (
            <Reveal key={h.name} delay={(i % 3) * 0.08} className="h-full">
              <div className="group relative h-full overflow-hidden bg-paper p-8 md:p-10">
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" />
                <div className="relative transition-colors duration-500 group-hover:text-paper">
                  <span className="text-[13px] text-mute group-hover:text-paper/60">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-10 flex items-center justify-between text-3xl font-medium tracking-[-0.03em]">
                    {h.name}
                    <span aria-hidden className="text-2xl transition-transform duration-700 group-hover:-rotate-12 group-hover:scale-150">
                      {h.icon}
                    </span>
                  </h3>
                  <p className="mt-3 text-mute group-hover:text-paper/70">{h.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
