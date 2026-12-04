'use client';

import { validateContact } from '@/lib/validation';
import { useTransmit } from './useTransmit';
import { ErrorNotice, Honeypot, SelectField, SubmitButton, SuccessPanel, TextArea, TextField } from './Fields';

type Props = {
  roles: readonly string[];
  queryTypes: readonly string[];
  email: string;
  copy: { successTitle: string; successText: string; errorTitle: string; errorText: string };
};

export default function ContactForm({ roles, queryTypes, email, copy }: Props) {
  const { status, errors, onSubmit, formRef, clearError, reset } = useTransmit('/api/contact', (input) =>
    validateContact(input, { roles, queryTypes })
  );

  if (status === 'success') return <SuccessPanel copy={copy} onReset={reset} />;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="frame relative space-y-5 p-6 sm:p-9" aria-label="Contact form">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="name" label="Name" autoComplete="name" error={errors.name} onInput={clearError} />
        <TextField name="organisation" label="School / Organisation" autoComplete="organization" error={errors.organisation} onInput={clearError} />
        <SelectField name="role" label="Role" options={roles} placeholder="Select your role" error={errors.role} onInput={clearError} />
        <SelectField name="queryType" label="Query type" options={queryTypes} placeholder="What is this about?" error={errors.queryType} onInput={clearError} />
        <TextField name="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" error={errors.phone} onInput={clearError} />
        <TextField name="email" label="Email" type="email" inputMode="email" autoComplete="email" error={errors.email} onInput={clearError} />
      </div>
      <TextArea name="message" label="Message" placeholder="How can we help?" error={errors.message} onInput={clearError} />
      {status === 'error' ? <ErrorNotice copy={copy} email={email} /> : null}
      <SubmitButton sending={status === 'sending'} label="Send transmission" />
    </form>
  );
}
