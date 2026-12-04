import { home } from '@/content/site';
import { Section, SectionHeader } from '@/components/ui/Section';
import Timeline from '@/components/ui/Timeline';

export default function Programme() {
  const { programme } = home;
  return (
    <Section id="programme" labelledBy="programme-title">
      <SectionHeader id="programme-title" tag={programme.tag} title={programme.title} align="center" />
      <div className="mt-14">
        <Timeline items={programme.items} />
      </div>
    </Section>
  );
}
