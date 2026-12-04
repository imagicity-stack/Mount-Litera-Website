import PageHero from '@/components/PageHero';
import MagneticButton from '@/components/ui/MagneticButton';

export default function NotFound() {
  return (
    <PageHero tag="Error 404 // Signal lost" title="This page went offline." sub="The link may be broken, or the page has moved. Head back to base.">
      <div className="mt-9 flex flex-col gap-4 sm:flex-row">
        <MagneticButton href="/">Back to home</MagneticButton>
        <MagneticButton href="/contact" variant="secondary">
          Contact the team
        </MagneticButton>
      </div>
    </PageHero>
  );
}
