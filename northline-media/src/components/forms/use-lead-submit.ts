"use client";

import { useEffect, useRef, useState } from "react";
import type { FieldErrors, Lead } from "@/lib/validation";

export type SubmitStatus = "idle" | "submitting" | "sent" | "not_configured" | "spam_check" | "rate_limited" | "failed";

/** Posts a lead and reports exactly what the server said happened to it. */
export function useLeadSubmit() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [companyFax, setCompanyFax] = useState("");
  const startedAt = useRef(0);
  useEffect(() => { startedAt.current = performance.now(); }, []);

  async function submit(lead: Lead): Promise<FieldErrors | null> {
    setStatus("submitting");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, companyFax, elapsedMs: Math.round(performance.now() - startedAt.current) }),
      });
      const data = (await response.json()) as { status?: string; errors?: FieldErrors };
      if (response.ok && data.status === "sent") setStatus("sent");
      else if (data.status === "invalid" && data.errors) {
        setStatus("idle");
        return data.errors;
      } else if (data.status === "not_configured" || data.status === "spam_check" || data.status === "rate_limited") setStatus(data.status);
      else setStatus("failed");
    } catch {
      setStatus("failed");
    }
    return null;
  }

  return { status, submit, companyFax, setCompanyFax };
}
