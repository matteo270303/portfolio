import Link from 'next/link';
import SplitText from '@/components/motion/SplitText';
import { Rule } from '@/components/motion/Reveal';

/** Numbered section heading with a self-drawing rule. */
export default function SectionHead({
  index,
  title,
  href,
  cta,
}: {
  index: string;
  title: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="mb-10 md:mb-16">
      <div className="flex items-end justify-between gap-6 pb-5">
        <div className="flex items-baseline gap-4 md:gap-8">
          <span className="font-serif text-2xl italic text-accent md:text-3xl">{index}</span>
          <SplitText text={title} as="h2" className="text-4xl font-medium tracking-[-0.04em] md:text-7xl" />
        </div>
        {href && (
          <Link href={href} className="link-u hidden shrink-0 text-[15px] md:inline">
            {cta ?? 'View all'} →
          </Link>
        )}
      </div>
      <Rule />
    </div>
  );
}
