"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import type { FieldErrors, Lead } from "@/lib/validation";

type Problem = "not_configured" | "spam_check" | "rate_limited" | "failed";
export type SubmitStatus = "idle" | "submitting" | "sent" | Problem;

/** Posts a lead and reports exactly what the server said happened to it. */
export function useLeadSubmit(form: Lead["type"]) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [companyFax, setCompanyFax] = useState("");
  const openedAt = useRef(0);
  const started = useRef(false);
  useEffect(() => { openedAt.current = performance.now(); }, []);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track({ name: "form_start", form });
  };
  const reportInvalid = () => track({ name: "form_error", form, reason: "invalid" });
  const problem = (reason: Problem) => {
    setStatus(reason);
    track({ name: "form_error", form, reason });
  };

  async function submit(lead: Lead): Promise<FieldErrors | null> {
    setStatus("submitting");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, companyFax, elapsedMs: Math.round(performance.now() - openedAt.current) }),
      });
      const data = (await response.json()) as { status?: string; errors?: FieldErrors };
      if (response.ok && data.status === "sent") {
        setStatus("sent");
        track({ name: "form_success", form });
      } else if (data.status === "invalid" && data.errors) {
        setStatus("idle");
        reportInvalid();
        return data.errors;
      } else if (data.status === "not_configured" || data.status === "spam_check" || data.status === "rate_limited") problem(data.status);
      else problem("failed");
    } catch {
      problem("failed");
    }
    return null;
  }

  return { status, submit, onStart, reportInvalid, companyFax, setCompanyFax };
}
