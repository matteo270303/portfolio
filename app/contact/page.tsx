import type { Metadata } from 'next';
import SplitText from '@/components/motion/SplitText';
import Reveal, { Rule } from '@/components/motion/Reveal';
import Magnetic from '@/components/motion/Magnetic';
import LocalTime from '@/components/site/LocalTime';
import { CopyButton } from '@/components/site/ui';
import { about } from '@/lib/content';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-site px-6 pt-40 md:px-12 md:pt-52">
      <p className="label">(Contact)</p>
      <SplitText
        text="Let's talk."
        as="h1"
        trigger="mount"
        delay={0.3}
        className="mt-4 block text-[20vw] font-medium leading-[0.85] tracking-[-0.07em] md:text-[14vw]"
      />

      <Reveal delay={0.6} className="mt-16 md:mt-24">
        <p className="max-w-xl text-xl text-mute md:ml-[33%] md:text-2xl">
          For collaborations, research or just to exchange ideas: drop me a line, I&apos;m happy to reply.
        </p>
      </Reveal>

      <Reveal delay={0.7} className="mt-20">
        <Rule />
        {[
          { label: 'Personal', email: about.email },
          ...(about.universityEmail ? [{ label: 'University', email: about.universityEmail }] : []),
        ].map((e) => (
          <div key={e.email} className="border-b border-line py-10">
            <p className="label">{e.label}</p>
            <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <Magnetic strength={0.15}>
                <a
                  href={`mailto:${e.email}`}
                  data-cursor="Write"
                  className="block whitespace-nowrap text-[5.6vw] font-medium tracking-[-0.04em] transition-colors duration-500 hover:text-accent sm:text-3xl md:text-5xl"
                >
                  {e.email}
                </a>
              </Magnetic>
              <CopyButton text={e.email} label="Copy" />
            </div>
          </div>
        ))}
      </Reveal>

      <div className="grid gap-12 py-16 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="label">Social</p>
          <ul className="mt-6">
            {about.social.map((s) => (
              <li key={s.label} className="border-b border-line">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-4 text-2xl tracking-[-0.02em]"
                >
                  <span className="transition-transform duration-500 group-hover:translate-x-2">{s.label}</span>
                  <span className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="md:col-span-3 md:col-start-7" delay={0.1}>
          <p className="label">Based in</p>
          <p className="mt-6 text-2xl">{about.location}</p>
        </Reveal>
        <Reveal className="md:col-span-3" delay={0.2}>
          <p className="label">Local time</p>
          <p className="mt-6 text-2xl">
            <LocalTime />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
