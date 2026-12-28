"use client";

import * as m from "framer-motion/m";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { auditCta } from "@/config/site";
import { sampleLabel, sampleReport, type AuditReport } from "@/lib/audit";
import { cn } from "@/lib/cn";
import { normalizeUrl } from "@/lib/validation";

type State = { status: "loading" } | { status: "error"; message: string; field: boolean } | { status: "done"; report: AuditReport };

const sample = sampleReport();
const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");
const verdict = (score: number) => (score >= 90 ? "Good" : score >= 50 ? "Needs work" : "Fix first");

export function SeoAudit() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<State>({ status: "done", report: sample });
  const input = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const loading = state.status === "loading";
  const fieldError = state.status === "error" && state.field ? state.message : null;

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
    const fail = (message: string) => setState({ status: "error", field: false, message });
    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: normalized }),
      });
      const data = (await response.json()) as AuditReport | { error: string };
      if (!response.ok || !("mode" in data)) return fail("error" in data ? data.error : "The scan didn't run. Try again.");
      setState({ status: "done", report: data });
      requestAnimationFrame(() => result.current?.focus({ preventScroll: true }));
    } catch {
      fail("The scan didn't run. Check your connection and try again.");
    }
  }

  return (
    <div className="overflow-hidden rounded-md border border-line bg-panel">
      <form onSubmit={onSubmit} noValidate className="border-b border-line p-5 sm:p-7">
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
          <Button type="submit" variant="secondary" disabled={loading}>
            {loading && <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />}
            {loading ? "Checking" : "Check my site"}
          </Button>
        </div>
        <div role="alert">
          {state.status === "error" && (
            <div className="mt-3">
              <p id={`${id}-error`} className="text-danger">{state.message}</p>
              {!state.field && <button type="button" onClick={() => setState({ status: "done", report: sample })} className="mt-1 min-h-11 rounded-sm underline underline-offset-4">Show the sample report</button>}
            </div>
          )}
        </div>
      </form>
      {state.status === "done" && <Report key={state.report.url + state.report.mode} report={state.report} headingRef={result} />}
      {loading && <p role="status" className="p-5 leading-relaxed text-muted sm:p-7">Checking the address. This can take up to a minute.</p>}
      {state.status === "error" && <p className="p-5 leading-relaxed text-muted sm:p-7">No report to show yet.</p>}
    </div>
  );
}

function Report({ report, headingRef }: { report: AuditReport; headingRef: React.Ref<HTMLHeadingElement> }) {
  const isSample = report.mode === "sample";
  const host = report.url ? hostOf(report.url) : null;
  return (
    <div>
      <div className={cn("px-5 py-4 sm:px-7", isSample ? "bg-accent text-ink" : "bg-raised")}>
        <h3 ref={headingRef} tabIndex={-1} className="text-lg font-semibold outline-none">{isSample ? "Sample audit" : `Report for ${host}`}</h3>
        <p className="mt-0.5 [overflow-wrap:anywhere]">
          {isSample ? sampleLabel : "Measured just now by Google PageSpeed Insights on a simulated phone. Scores vary between runs."}
          {isSample && host && ` We did not scan ${host}. Request your free audit and we'll look at it ourselves.`}
        </p>
      </div>
      <ul className="px-5 sm:px-7">
        {report.categories.map((category) => (
          <li key={category.id} className="grid gap-x-8 gap-y-2 border-b border-line py-5 sm:grid-cols-[1.5fr_1fr] sm:items-center">
            <div>
              <h4 className="font-medium">{category.label}</h4>
              <p className="text-[0.9375rem] text-muted">{category.meaning}</p>
              <p className="mt-1.5">{category.finding}</p>
            </div>
            <div>
              <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className={cn("font-medium whitespace-nowrap", category.score < 50 && "text-danger")}>{verdict(category.score)}</span>
                <span className="text-[0.9375rem] whitespace-nowrap text-muted tabular-nums">{category.score} of 100{isSample && " (example)"}</span>
              </p>
              <span aria-hidden="true" className="mt-2 block h-1.5 overflow-hidden rounded-full bg-accent/20">
                <m.span className="block h-full origin-left rounded-full bg-accent" style={{ width: `${category.score}%` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: "easeOut" }} />
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="p-5 sm:p-7">
        <h4 className="font-medium">What to fix first{isSample && " (examples)"}</h4>
        {report.improvements.length > 0 ? (
          <ol className="mt-3 grid gap-3">
            {report.improvements.map((item) => (
              <li key={item.title} className="flex gap-3">
                <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                <span>{item.title}<span className="block text-[0.9375rem] text-muted">{item.detail}</span></span>
              </li>
            ))}
          </ol>
        ) : <p className="mt-3 text-muted">The automated checks found nothing significant to fix.</p>}
        {!isSample && <p className="mt-5 leading-relaxed text-muted">A scan can&apos;t judge how easy you are to contact, or your Google Business Profile. A person checks those in your free audit.</p>}
        {host && <ButtonLink href={`${auditCta.href}?website=${encodeURIComponent(host)}`} className="mt-6">{auditCta.label}</ButtonLink>}
      </div>
    </div>
  );
}
