import DecodeText from '@/components/ui/DecodeText';

/** Inner-page hero: poster light, grid and slashes. No canvas (only the home hero gets one). */
export default function PageHero({ tag, title, sub, children }: { tag: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-[calc(var(--nav-h)+3.5rem)] sm:pb-20 sm:pt-[calc(var(--nav-h)+5rem)]">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="paper-glow absolute inset-0" />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_20%,black_15%,transparent_70%)]" />
        <div className="slash absolute -right-6 top-28 hidden h-16 w-24 opacity-80 sm:block" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="tag">{tag}</p>
        <h1 className="display mt-5 max-w-4xl text-[clamp(2.4rem,9vw,5rem)] leading-[0.98]">
          <DecodeText text={title} delay={100} />
        </h1>
        {sub ? <p className="mt-6 max-w-2xl text-lg text-ink-muted sm:text-xl">{sub}</p> : null}
        {children}
      </div>
    </section>
  );
}
