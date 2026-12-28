"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { LIMITS, validateLead, type ContactLead, type FieldErrors } from "@/lib/validation";
import { Honeypot, TextArea, TextField } from "./fields";
import { SentPanel, SubmitNotice } from "./submit-notice";
import { useLeadSubmit } from "./use-lead-submit";

const FIELDS = ["name", "business", "email", "website", "message"] as const;

export function ContactForm() {
  const [values, setValues] = useState<ContactLead>({ type: "contact", name: "", business: "", email: "", website: "", message: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const { status, submit, onStart, reportInvalid, companyFax, setCompanyFax } = useLeadSubmit("contact");
  const sentHeading = useRef<HTMLHeadingElement>(null);
  const lead: ContactLead = {
    type: "contact", name: values.name.trim(), business: values.business.trim(), email: values.email.trim(), website: values.website.trim(), message: values.message.trim(),
  };

  useEffect(() => { if (status === "sent") sentHeading.current?.focus(); }, [status]);

  const set = (key: (typeof FIELDS)[number]) => (event: { target: { value: string } }) => {
    onStart();
    setValues((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };
  const reveal = (found: FieldErrors) => {
    setErrors(found);
    const first = FIELDS.find((key) => found[key]);
    if (first) document.getElementById(`contact-${first}`)?.focus();
    return Boolean(first);
  };
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === "submitting") return;
    if (reveal(validateLead(lead))) return reportInvalid();
    const serverErrors = await submit(lead);
    if (serverErrors) reveal(serverErrors);
  }

  if (status === "sent") return <SentPanel headingRef={sentHeading}>We&apos;ll reply to {lead.email}.</SentPanel>;

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-6 rounded-md border border-line bg-panel p-5 sm:p-8">
      <TextField id="contact-name" label="Full name" autoComplete="name" maxLength={LIMITS.name} value={values.name} onChange={set("name")} error={errors.name} />
      <TextField id="contact-business" label="Business name" optional autoComplete="organization" maxLength={LIMITS.business} value={values.business} onChange={set("business")} error={errors.business} />
      <TextField id="contact-email" label="Email" type="email" autoComplete="email" maxLength={LIMITS.email} value={values.email} onChange={set("email")} error={errors.email} />
      <TextField id="contact-website" label="Website" optional inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} placeholder="example.com" maxLength={LIMITS.url} value={values.website} onChange={set("website")} error={errors.website} />
      <TextArea id="contact-message" label="Message" maxLength={LIMITS.message} value={values.message} onChange={set("message")} error={errors.message} />
      <Honeypot value={companyFax} onChange={setCompanyFax} />
      <SubmitNotice status={status} lead={lead} />
      <p className="text-[0.9375rem] text-muted">We use your details only to reply. <Link href="/privacy" className="text-text underline underline-offset-4">Privacy policy</Link></p>
      <Button type="submit" disabled={status === "submitting"} className="sm:justify-self-start">
        {status === "submitting" && <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />}
        {status === "submitting" ? "Sending" : "Send message"}
      </Button>
    </form>
  );
}
