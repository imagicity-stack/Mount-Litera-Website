import { sponsors } from '@/content/site';
import { handleForm } from '@/lib/handleForm';
import { validateSponsor } from '@/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const tiers = [...sponsors.tiers.items.map((t) => t.name), 'Not sure yet'];

export async function POST(request: Request) {
  return handleForm(request, {
    validate: (input) => validateSponsor(input, { tiers }),
    subject: (d) => `[Robotopia] Sponsorship: ${d.company} (${d.tier})`,
    title: (d) => `Sponsorship enquiry from ${d.company}`,
    rows: (d) => [
      ['Name', d.name],
      ['Company / Brand', d.company],
      ['Designation', d.designation],
      ['Phone', d.phone],
      ['Email', d.email],
      ['Interested tier', d.tier]
    ],
    topic: (d) => `sponsorship (${d.tier})`
  });
}
