"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { getService, services } from "@/config/services";
import { auditCta, auditOffer } from "@/config/site";
import { LIMITS, serviceName, validateLead, type AuditLead, type FieldErrors } from "@/lib/validation";
import { Honeypot, TextField } from "./fields";
import { SentPanel, SubmitNotice } from "./submit-notice";
import { useLeadSubmit } from "./use-lead-submit";

const FIELDS = ["name", "business", "email", "website"] as const;
type Field = (typeof FIELDS)[number];

/** Reads ?service= and ?website=, which links elsewhere on the site add. */
export function AuditFormFromUrl() {
  const params = useSearchParams();
  const service = params.get("service") ?? "";
  const interest = service === "all" ? services.map((item) => item.id) : getService(service) ? [service] : [];
  return <AuditForm interest={interest} initialWebsite={(params.get("website") ?? "").slice(0, LIMITS.url)} />;
}

export function AuditForm({ interest = [], initialWebsite = "" }: { interest?: string[]; initialWebsite?: string }) {
  const [values, setValues] = useState<Record<Field, string>>({ name: "", business: "", email: "", website: initialWebsite });
  const [errors, setErrors] = useState<FieldErrors>({});
  const { status, submit, onStart, reportInvalid, companyFax, setCompanyFax } = useLeadSubmit("audit");
  const sentHeading = useRef<HTMLHeadingElement>(null);
  const lead: AuditLead = {
    type: "audit", name: values.name.trim(), business: values.business.trim(), email: values.email.trim(), website: values.website.trim(), services: interest,
  };

  useEffect(() => { if (status === "sent") sentHeading.current?.focus(); }, [status]);

  const bind = (field: Field) => ({
    id: `audit-${field}`,
    name: field,
    value: values[field],
    error: errors[field],
    maxLength: LIMITS[field === "website" ? "url" : field],
    onChange: (event: { target: { value: string } }) => {
      onStart();
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    },
  });
  const reveal = (found: FieldErrors) => {
    setErrors(found);
    const first = FIELDS.find((field) => found[field]);
    if (first) document.getElementById(`audit-${first}`)?.focus();
    return Boolean(first);
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === "submitting") return;
    if (reveal(validateLead(lead))) return reportInvalid();
    const serverErrors = await submit(lead);
    if (serverErrors) reveal(serverErrors);
  }

  if (status === "sent")
    return <SentPanel headingRef={sentHeading}>We&apos;ll look at your online presence and reply to {lead.email}.</SentPanel>;

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-6 rounded-md border border-line bg-panel p-5 sm:p-8">
      {interest.length > 0 && (
        <p className="border-b border-line pb-5 text-muted">You were looking at <span className="text-text">{interest.length === services.length ? "a custom package" : serviceName(interest[0])}</span>. We&apos;ll keep that in mind.</p>
      )}
      <TextField label="Full name" autoComplete="name" {...bind("name")} />
      <TextField label="Business name" autoComplete="organization" {...bind("business")} />
      <TextField label="Business email" type="email" autoComplete="email" {...bind("email")} />
      <TextField label="Website" optional hint="No website yet? Leave this blank." inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} placeholder="example.com" {...bind("website")} />
      <Honeypot value={companyFax} onChange={setCompanyFax} />
      <SubmitNotice status={status} lead={lead} />
      <div>
        <Button type="submit" disabled={status === "submitting"} className="w-full">
          {status === "submitting" && <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />}
          {status === "submitting" ? "Sending" : auditCta.label}
        </Button>
        <p className="mt-4 text-center">{auditOffer.reassurance}</p>
        <p className="mt-2 text-center text-[0.9375rem] text-muted">
          We use your details only to prepare the audit and reply. <Link href="/privacy" className="text-text underline underline-offset-4">Privacy policy</Link>
        </p>
      </div>
    </form>
  );
}
