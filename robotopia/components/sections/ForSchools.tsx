import { School } from 'lucide-react';
import { home, site } from '@/content/site';
import MagneticButton from '@/components/ui/MagneticButton';

export default function ForSchools() {
  const { forSchools } = home;
  const [before, after] = forSchools.body.split(site.contact.email);
  return (
    <section id="schools" aria-labelledby="schools-title" className="bg-paper pb-20 sm:pb-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="frame frame-hover grid gap-8 p-7 sm:p-10 md:grid-cols-[auto_1fr] md:items-center">
          <span className="flex h-20 w-20 items-center justify-center bg-brand-tint text-brand">
            <School className="h-10 w-10" aria-hidden="true" />
          </span>
          <div>
            <p className="tag">{forSchools.tag}</p>
            <h2 id="schools-title" className="display mt-3 text-[clamp(1.75rem,6vw,2.6rem)] leading-tight">
              {forSchools.title}
            </h2>
            <p className="mt-4 text-lg text-ink-muted">
              {before}
              {after !== undefined ? (
                <>
                  <a href={`mailto:${site.contact.email}`} className="inline-block whitespace-nowrap font-bold text-brand underline-offset-4 hover:underline">
                    {site.contact.email}
                  </a>
                  {after}
                </>
              ) : null}
            </p>
            <div className="mt-7">
              <MagneticButton href={forSchools.cta.href}>{forSchools.cta.label}</MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
