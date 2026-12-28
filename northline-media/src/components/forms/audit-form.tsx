"use client";

import * as m from "framer-motion/m";
import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { services } from "@/config/services";
import { cn } from "@/lib/cn";
import { LIMITS, auditSteps, serviceOptions, validateLead, type AuditLead, type FieldErrors } from "@/lib/validation";
import { FieldError, Honeypot, TextArea, TextField } from "./fields";
import { SentPanel, SubmitNotice } from "./submit-notice";
import { useLeadSubmit } from "./use-lead-submit";

type TextKey = "name" | "business" | "email" | "phone" | "website" | "goals";

/** Reads ?service= and ?website= so links elsewhere on the site can prefill the form. */
export function AuditFormFromUrl() {
  const params = useSearchParams();
  const service = params.get("service");
  const preselected = service === "all" ? services.map((item) => item.id as string) : serviceOptions.some((option) => option.value === service) ? [service!] : [];
  return <AuditForm initialServices={preselected} initialWebsite={(params.get("website") ?? "").slice(0, LIMITS.url)} />;
}

export function AuditForm({ initialServices = [], initialWebsite = "" }: { initialServices?: string[]; initialWebsite?: string }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<AuditLead>({
    type: "audit", name: "", business: "", email: "", phone: "", website: initialWebsite, noWebsite: false, services: initialServices, goals: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const { status, submit, companyFax, setCompanyFax } = useLeadSubmit();
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const sentHeading = useRef<HTMLHeadingElement>(null);
  const focusTarget = useRef<string | null>(null);

  const lead: AuditLead = {
    ...values,
    name: values.name.trim(), business: values.business.trim(), email: values.email.trim(),
    phone: values.phone.trim(), website: values.website.trim(), goals: values.goals.trim(),
  };

  // After a step change, focus the first field with a problem, or else the step heading.
  useEffect(() => {
    const target = focusTarget.current;
    if (target === null) return;
    focusTarget.current = null;
    (target ? document.getElementById(`audit-${target}`) : stepHeading.current)?.focus();
  }, [step, errors]);
  useEffect(() => { if (status === "sent") sentHeading.current?.focus(); }, [status]);

  const clear = (key: string) => setErrors((current) => ({ ...current, [key]: undefined }));
  const bind = (key: TextKey) => ({
    id: `audit-${key}`,
    name: key,
    value: values[key],
    error: errors[key],
    maxLength: LIMITS[key === "website" ? "url" : key === "goals" ? "message" : key],
    onChange: (event: { target: { value: string } }) => {
      setValues((current) => ({ ...current, [key]: event.target.value }));
      clear(key);
    },
  });
  const goTo = (next: number, target = "") => {
    focusTarget.current = target;
    setStep(next);
  };
  /** Moves to the first step containing an error. Returns true if there was one. */
  const showErrors = (found: FieldErrors) => {
    const index = auditSteps.findIndex((item) => item.fields.some((field) => found[field]));
    if (index === -1) return false;
    setErrors(found);
    goTo(index, auditSteps[index].fields.find((field) => found[field]));
    return true;
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === "submitting") return;
    const found = validateLead(lead);
    const visible = auditSteps.slice(0, step + 1).flatMap((item) => [...item.fields]);
    if (showErrors(Object.fromEntries(visible.filter((field) => found[field]).map((field) => [field, found[field]])))) return;
    if (step < auditSteps.length - 1) return goTo(step + 1);
    const serverErrors = await submit(lead);
    if (serverErrors) showErrors(serverErrors);
  }

  const toggleService = (value: string) => {
    setValues((current) => ({
      ...current,
      services: current.services.includes(value) ? current.services.filter((item) => item !== value) : [...current.services, value],
    }));
    clear("services");
  };

  if (status === "sent")
    return <SentPanel headingRef={sentHeading}>We&apos;ll review what you shared and reply to {lead.email} with next steps.</SentPanel>;

  const lastStep = step === auditSteps.length - 1;
  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-md border border-line bg-panel">
      <ol className="grid grid-cols-3 border-b border-line">
        {auditSteps.map((item, index) => (
          <li key={item.title} aria-current={index === step ? "step" : undefined} className={cn("relative border-line px-3 py-4 text-[0.9375rem] not-first:border-l sm:px-6", index === step ? "text-text" : "text-muted")}>
            <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-0.5", index <= step && "bg-accent")} />
            <span className="tabular-nums">{index + 1}.</span> {item.title}
            {index < step && <span className="sr-only"> (completed)</span>}
          </li>
        ))}
      </ol>

      <m.div key={step} initial={step === 0 ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22 }} className="grid gap-6 p-5 sm:p-8">
        <h2 ref={stepHeading} tabIndex={-1} className="text-2xl tracking-tight outline-none">
          {auditSteps[step].title} <span className="sr-only">, step {step + 1} of {auditSteps.length}</span>
        </h2>

        {step === 0 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
              <TextField label="Full name" autoComplete="name" {...bind("name")} />
              <TextField label="Business name" autoComplete="organization" {...bind("business")} />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
              <TextField label="Email" type="email" autoComplete="email" {...bind("email")} />
              <TextField label="Phone number" type="tel" autoComplete="tel" optional {...bind("phone")} />
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div>
              <TextField label="Website address" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} placeholder="example.com" disabled={values.noWebsite} {...bind("website")} />
              <label className="mt-2 flex min-h-11 w-fit cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  className="size-5 accent-accent"
                  checked={values.noWebsite}
                  onChange={(event) => {
                    setValues((current) => ({ ...current, noWebsite: event.target.checked }));
                    clear("website");
                  }}
                />
                I don&apos;t have a website yet
              </label>
            </div>
            <fieldset aria-describedby={errors.services ? "audit-services-error" : undefined}>
              <legend className="font-medium">Which services interest you?</legend>
              <p className="mt-1 text-[0.9375rem] text-muted">Choose all that apply.</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {serviceOptions.map((option, index) => {
                  const checked = values.services.includes(option.value);
                  return (
                    <label key={option.value} className={cn("flex min-h-13 cursor-pointer items-center gap-3 rounded-sm border px-4 transition-colors", checked ? "border-accent bg-accent/10" : errors.services ? "border-danger" : "border-line-strong hover:border-text")}>
                      <input id={index === 0 ? "audit-services" : undefined} type="checkbox" className="size-5 accent-accent" checked={checked} onChange={() => toggleService(option.value)} aria-invalid={Boolean(errors.services)} />
                      {option.label}
                    </label>
                  );
                })}
              </div>
              <FieldError id="audit-services" error={errors.services} />
            </fieldset>
          </>
        )}

        {step === 2 && (
          <>
            <TextArea label="What would you like to achieve?" hint="For example: more quote requests, fewer missed calls, or replacing an old website." {...bind("goals")} />
            <p className="text-[0.9375rem] leading-relaxed text-muted">
              We use these details to prepare your audit and reply to you. See the <Link href="/privacy" className="text-text underline underline-offset-4">privacy policy</Link>.
            </p>
          </>
        )}
        <Honeypot value={companyFax} onChange={setCompanyFax} />
        {lastStep && <SubmitNotice status={status} lead={lead} />}
      </m.div>

      <div className="flex flex-col-reverse gap-3 border-t border-line p-5 sm:flex-row sm:justify-between sm:px-8">
        {step > 0 ? <Button variant="secondary" onClick={() => goTo(step - 1)} disabled={status === "submitting"}>Back</Button> : <span className="hidden sm:block" />}
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" && <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />}
          {status === "submitting" ? "Sending" : lastStep ? "Request my free audit" : "Continue"}
        </Button>
      </div>
    </form>
  );
}
