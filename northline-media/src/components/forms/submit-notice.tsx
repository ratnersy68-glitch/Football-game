"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { describeLead, type Lead } from "@/lib/validation";
import type { SubmitStatus } from "./use-lead-submit";

const messages: Partial<Record<SubmitStatus, { title: string; body: string }>> = {
  not_configured: {
    title: "Your request was not sent",
    body: "This website's form isn't connected to an inbox yet, so nobody has received your details. Your answers are still here, and you can copy them to send another way.",
  },
  spam_check: { title: "Your request was not sent", body: "It was stopped by our spam check. Wait a few seconds and try again. Your answers are still here." },
  rate_limited: { title: "Your request was not sent", body: "There have been several requests from your connection. Try again in ten minutes. Your answers are still here." },
  failed: { title: "Your request was not sent", body: "Something went wrong on our side or with the connection. Your answers are still here, so try again in a moment." },
};

export function SubmitNotice({ status, lead }: { status: SubmitStatus; lead: Lead }) {
  const [copied, setCopied] = useState<"yes" | "failed" | null>(null);
  const message = messages[status];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(describeLead(lead));
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  };

  return (
    <div role="alert">
      {message && (
        <div className="rounded-sm border border-danger p-5">
          <p className="font-medium text-danger">{message.title}</p>
          <p className="mt-1.5 leading-relaxed">{message.body}</p>
          {site.contact.email && (
            <p className="mt-2">You can also email <a className="underline underline-offset-4" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
          )}
          {status !== "spam_check" && (
            <button type="button" onClick={copy} className="mt-3 min-h-11 rounded-sm border border-line-strong px-4 transition-colors hover:border-text">
              {copied === "yes" ? "Copied" : copied === "failed" ? "Couldn't copy. Select the text instead." : "Copy my answers"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function SentPanel({ headingRef, children }: { headingRef: React.Ref<HTMLHeadingElement>; children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-md border border-accent bg-panel p-6 sm:p-10">
      <span aria-hidden="true" className="corner" />
      <h2 ref={headingRef} tabIndex={-1} className="pr-12 text-heading outline-none">We&apos;ve got your message</h2>
      <p className="mt-4 text-lg leading-relaxed text-muted">{children}</p>
    </div>
  );
}
