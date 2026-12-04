import { contactPage } from '@/content/site';
import { handleForm } from '@/lib/handleForm';
import { validateContact } from '@/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  return handleForm(request, {
    validate: (input) => validateContact(input, { roles: contactPage.roles, queryTypes: contactPage.queryTypes }),
    subject: (d) => `[Robotopia] ${d.queryType}: ${d.name}, ${d.organisation}`,
    title: (d) => `${d.queryType} enquiry from ${d.name}`,
    rows: (d) => [
      ['Name', d.name],
      ['School / Organisation', d.organisation],
      ['Role', d.role],
      ['Phone', d.phone],
      ['Email', d.email],
      ['Query type', d.queryType]
    ],
    topic: (d) => d.queryType.toLowerCase()
  });
}
