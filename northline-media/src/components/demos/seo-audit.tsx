"use client";

import * as m from "framer-motion/m";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { auditCta } from "@/config/site";
import { sampleReport, type AuditReport } from "@/lib/audit";
import { cn } from "@/lib/cn";
import { normalizeUrl } from "@/lib/validation";

type State = { status: "idle" | "loading" } | { status: "error"; message: string; field: boolean } | { status: "done"; report: AuditReport };

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");
const verdict = (score: number) => (score >= 90 ? "Good" : score >= 50 ? "Needs work" : "Poor");

export function SeoAudit() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });
  const input = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const loading = state.status === "loading";
  const fieldError = state.status === "error" && state.field ? state.message : null;

  const show = (report: AuditReport) => {
    setState({ status: "done", report });
    requestAnimationFrame(() => result.current?.focus({ preventScroll: true }));
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (loading) return;
    const normalized = normalizeUrl(url);
    if (!normalized) {
      setState({ status: "error", field: true, message: "Enter a web address like example.com." });
      input.current?.focus();
      return;
    }
    setState({ status: "loading" });
    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: normalized }),
      });
      const data = (await response.json()) as AuditReport | { error: string };
      if (response.ok && "mode" in data) show(data);
      else setState({ status: "error", field: false, message: "error" in data ? data.error : "The audit didn't run. Try again." });
    } catch {
      setState({ status: "error", field: false, message: "The audit didn't run. Check your connection and try again." });
    }
  }

  return (
    <div className="rounded-md border border-line bg-panel">
      <form onSubmit={onSubmit} noValidate className="border-b border-line p-5 sm:p-8">
        <label htmlFor={`${id}-url`} className="block font-medium">Your website address</label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            ref={input}
            id={`${id}-url`}
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="example.com"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            aria-invalid={Boolean(fieldError)}
            aria-describedby={fieldError ? `${id}-error` : undefined}
            className={cn("min-h-12 w-full min-w-0 flex-1 rounded-sm border bg-ink px-4 text-base placeholder:text-muted", fieldError ? "border-danger" : "border-line-strong")}
          />
          <Button type="submit" disabled={loading}>
            {loading && <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />}
            {loading ? "Checking" : "Run audit"}
          </Button>
        </div>
        <div role="alert">
          {state.status === "error" && (
            <div className="mt-3 text-danger">
              <p id={`${id}-error`}>{state.message}</p>
              {!state.field && (
                <button type="button" onClick={() => show(sampleReport(normalizeUrl(url) ?? "https://example.com/"))} className="mt-1 min-h-11 rounded-sm text-text underline underline-offset-4">
                  See a sample report
                </button>
              )}
            </div>
          )}
        </div>
      </form>
      {state.status === "done" ? <Report report={state.report} headingRef={result} /> : (
        <p className="p-5 leading-relaxed text-muted sm:p-8">
          {loading ? "Checking the address. This can take up to a minute." : "Your report covers performance, mobile usability, search optimization and accessibility, with suggested improvements."}
        </p>
      )}
    </div>
  );
}

function Report({ report, headingRef }: { report: AuditReport; headingRef: React.Ref<HTMLHeadingElement> }) {
  const sample = report.mode === "sample";
  const host = hostOf(report.url);
  return (
    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <div className={cn("px-5 py-4 sm:px-8", sample ? "bg-accent text-ink" : "bg-raised")}>
        <h3 ref={headingRef} tabIndex={-1} className="text-lg font-semibold outline-none">{sample ? "Sample report" : `Report for ${host}`}</h3>
        <p className="mt-0.5 [overflow-wrap:anywhere]">
          {sample
            ? `We did not scan ${host}. These scores and findings are examples that show what a report looks like.`
            : "Measured just now by Google PageSpeed Insights, using a simulated phone. Scores vary between runs."}
        </p>
      </div>
      <dl className="grid sm:grid-cols-2">
        {report.categories.map((category) => (
          <div key={category.id} className="border-b border-line p-5 sm:p-8 sm:odd:border-r">
            <dt className="flex items-baseline justify-between gap-3">
              <span className="font-medium">{category.label}</span>
              <span className="text-sm text-muted">{verdict(category.score)}</span>
            </dt>
            <dd>
              <span className="mt-2 block font-display text-4xl font-semibold tracking-tight">
                {category.score}<span className="font-sans text-base font-normal tracking-normal text-muted"> / 100{sample && ", example"}</span>
              </span>
              <span aria-hidden="true" className="mt-3 block h-1 overflow-hidden rounded-full bg-accent/20">
                <m.span className="block h-full origin-left bg-accent" initial={{ scaleX: 0 }} animate={{ scaleX: category.score / 100 }} transition={{ duration: 0.6, ease: "easeOut" }} />
              </span>
              <span className="mt-3 block text-[0.9375rem] text-muted">{category.note}</span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="p-5 sm:p-8">
        <h4 className="font-medium">Suggested improvements{sample && " (examples)"}</h4>
        {report.improvements.length > 0 ? (
          <ul className="mt-4 grid gap-4">
            {report.improvements.map((item) => (
              <li key={item.title} className="flex gap-3">
                <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                <span>{item.title}<span className="block text-[0.9375rem] text-muted">{item.detail}</span></span>
              </li>
            ))}
          </ul>
        ) : <p className="mt-3 text-muted">The automated checks found nothing significant to fix.</p>}
        <ButtonLink href={`${auditCta.href}?website=${encodeURIComponent(host)}`} className="mt-8 whitespace-normal">
          {sample ? "Request a real audit" : "Talk through these results"}
        </ButtonLink>
      </div>
    </m.div>
  );
}
