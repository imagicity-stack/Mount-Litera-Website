type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
  tone?: 'paper' | 'tint' | 'none';
  labelledBy?: string;
};

export function Section({ id, className = '', children, tone = 'paper', labelledBy }: SectionProps) {
  const bg = tone === 'tint' ? 'bg-paper-2' : tone === 'paper' ? 'bg-paper' : '';
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative py-20 sm:py-28 ${bg} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

type HeaderProps = {
  id: string;
  tag: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
};

export function SectionHeader({ id, tag, title, intro, align = 'left', as = 'h2' }: HeaderProps) {
  const Heading = as;
  const center = align === 'center';
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="tag">{tag}</p>
      <Heading id={id} className="display mt-4 text-[clamp(2rem,7.5vw,3.6rem)] leading-[1.02]">
        {title}
      </Heading>
      {intro ? <p className="mt-5 text-lg text-ink-muted">{intro}</p> : null}
    </div>
  );
}
