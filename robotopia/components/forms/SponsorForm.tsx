'use client';

import { validateSponsor } from '@/lib/validation';
import { useTransmit } from './useTransmit';
import { ErrorNotice, Honeypot, SelectField, SubmitButton, SuccessPanel, TextArea, TextField } from './Fields';

type Props = {
  tiers: readonly string[];
  email: string;
  copy: { successTitle: string; successText: string; errorTitle: string; errorText: string };
};

export default function SponsorForm({ tiers, email, copy }: Props) {
  const { status, errors, onSubmit, formRef, clearError, reset } = useTransmit('/api/sponsor', (input) => validateSponsor(input, { tiers }));

  if (status === 'success') return <SuccessPanel copy={copy} onReset={reset} />;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="frame relative space-y-5 p-6 sm:p-9" aria-label="Sponsorship enquiry form">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="name" label="Name" autoComplete="name" error={errors.name} onInput={clearError} />
        <TextField name="company" label="Company / Brand" autoComplete="organization" error={errors.company} onInput={clearError} />
        <TextField name="designation" label="Designation" autoComplete="organization-title" error={errors.designation} onInput={clearError} />
        <SelectField name="tier" label="Interested tier" options={tiers} placeholder="Choose a tier" error={errors.tier} onInput={clearError} />
        <TextField name="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" error={errors.phone} onInput={clearError} />
        <TextField name="email" label="Email" type="email" inputMode="email" autoComplete="email" error={errors.email} onInput={clearError} />
      </div>
      <TextArea name="message" label="Message" placeholder="Tell us about your brand and what you have in mind." error={errors.message} onInput={clearError} />
      {status === 'error' ? <ErrorNotice copy={copy} email={email} /> : null}
      <SubmitButton sending={status === 'sending'} label="Send enquiry" />
    </form>
  );
}
