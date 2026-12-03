import Reveal from './Reveal';

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 md:mb-16 max-w-2xl">
      <p className="text-sm font-medium tracking-[0.2em] uppercase text-lavender-600 mb-4">
        {label}
      </p>
      <h2 className="font-display text-3xl md:text-5xl font-semibold text-charcoal-900 leading-[1.1] mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-charcoal-500 leading-relaxed text-base md:text-lg">{subtitle}</p>
      )}
    </Reveal>
  );
}
