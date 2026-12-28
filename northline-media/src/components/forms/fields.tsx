import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const control = (invalid: boolean) =>
  cn("w-full rounded-sm border bg-ink px-4 text-base placeholder:text-muted disabled:opacity-50", invalid ? "border-danger" : "border-line-strong");

type Shared = { id: string; label: string; error?: string; hint?: string; optional?: boolean };

function FieldShell({ id, label, error, hint, optional, children }: Shared & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block font-medium">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="mt-1 text-[0.9375rem] text-muted">{hint}</p>}
      <div className="mt-2.5">{children}</div>
      <FieldError id={id} error={error} />
    </div>
  );
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  return error ? <p id={`${id}-error`} className="mt-2 text-[0.9375rem] text-danger">{error}</p> : null;
}

const describedBy = ({ id, error, hint }: Shared) =>
  [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

export function TextField({ label, error, hint, optional, id, ...props }: Shared & Omit<ComponentProps<"input">, "id">) {
  const shared = { id, label, error, hint, optional };
  return (
    <FieldShell {...shared}>
      <input id={id} aria-invalid={Boolean(error)} aria-describedby={describedBy(shared)} aria-required={!optional} className={cn(control(Boolean(error)), "min-h-12")} {...props} />
    </FieldShell>
  );
}

export function TextArea({ label, error, hint, optional, id, ...props }: Shared & Omit<ComponentProps<"textarea">, "id">) {
  const shared = { id, label, error, hint, optional };
  return (
    <FieldShell {...shared}>
      <textarea id={id} rows={6} aria-invalid={Boolean(error)} aria-describedby={describedBy(shared)} aria-required={!optional} className={cn(control(Boolean(error)), "py-3 leading-relaxed")} {...props} />
    </FieldShell>
  );
}

/** Hidden from people and assistive technology. Bots that fill every field trip it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" value={value} onChange={(event) => onChange(event.target.value)} />
      </label>
    </div>
  );
}
