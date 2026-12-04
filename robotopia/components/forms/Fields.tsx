'use client';

import { AlertTriangle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { HONEYPOT_FIELD } from '@/lib/validation';

const inputCls =
  'mt-2 block w-full border bg-white px-4 text-base text-ink placeholder:text-ink-faint/80 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15';

type Base = {
  name: string;
  label: string;
  error?: string;
  onInput?: (name: string) => void;
  className?: string;
};

function FieldShell({ name, label, error, className = '', children }: Base & { children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${name}`} className="text-xs font-bold uppercase italic tracking-[0.18em] text-ink-muted">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`f-${name}-error`} className="mt-1.5 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const a11y = (name: string, error?: string) => ({
  id: `f-${name}`,
  name,
  'aria-invalid': error ? true : undefined,
  'aria-describedby': error ? `f-${name}-error` : undefined
});

const border = (error?: string) => (error ? 'border-red-600' : 'border-ink/20');

export function TextField(props: Base & { type?: string; autoComplete?: string; inputMode?: 'text' | 'tel' | 'email'; placeholder?: string }) {
  const { name, error, onInput, type = 'text', autoComplete, inputMode, placeholder } = props;
  return (
    <FieldShell {...props}>
      <input
        {...a11y(name, error)}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        onInput={() => onInput?.(name)}
        className={`${inputCls} h-12 ${border(error)}`}
      />
    </FieldShell>
  );
}

export function SelectField(props: Base & { options: readonly string[]; placeholder?: string }) {
  const { name, error, onInput, options, placeholder = 'Select' } = props;
  return (
    <FieldShell {...props}>
      <select {...a11y(name, error)} defaultValue="" onChange={() => onInput?.(name)} className={`${inputCls} h-12 ${border(error)}`}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

export function TextArea(props: Base & { placeholder?: string }) {
  const { name, error, onInput, placeholder } = props;
  return (
    <FieldShell {...props}>
      <textarea {...a11y(name, error)} rows={5} placeholder={placeholder} onInput={() => onInput?.(name)} className={`${inputCls} py-3 ${border(error)}`} />
    </FieldShell>
  );
}

/** Invisible to humans, irresistible to bots. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function SubmitButton({ sending, label }: { sending: boolean; label: string }) {
  return (
    <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-70 sm:w-auto">
      <span className="btn-inner">
        {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
        {sending ? 'Transmitting...' : label}
      </span>
    </button>
  );
}

type Copy = { successTitle: string; successText: string; errorTitle: string; errorText: string };

export function SuccessPanel({ copy, onReset }: { copy: Copy; onReset: () => void }) {
  return (
    <div className="frame p-7 text-center sm:p-10" role="status" aria-live="polite">
      <CheckCircle2 className="mx-auto h-14 w-14 text-brand" aria-hidden="true" />
      <p className="mt-5 font-display text-2xl font-black italic tracking-wide text-ink sm:text-3xl">{copy.successTitle}</p>
      <p className="mt-2 text-lg text-ink-muted">{copy.successText}</p>
      <button type="button" onClick={onReset} className="mt-6 text-sm font-bold uppercase italic tracking-[0.18em] text-brand underline-offset-4 hover:underline">
        Send another message
      </button>
    </div>
  );
}

export function ErrorNotice({ copy, email }: { copy: Copy; email: string }) {
  return (
    <div role="alert" className="flex gap-3 border-l-4 border-red-600 bg-red-50 p-4 text-ink">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
      <p>
        <strong className="font-black italic">{copy.errorTitle}</strong> {copy.errorText}{' '}
        <a href={`mailto:${email}`} className="break-all font-bold text-brand underline">
          {email}
        </a>
        .
      </p>
    </div>
  );
}
