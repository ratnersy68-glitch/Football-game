"use client";

import { useId, useState, type FormEvent } from "react";

/**
 * Working-looking quote form for the concept sites. It never sends anything
 * and says so. Styling comes from each concept's own stylesheet.
 */
export function ConceptForm({ className, jobs, jobLabel, button }: { className: string; jobs: string[]; jobLabel: string; button: string }) {
  const [done, setDone] = useState(false);
  const id = useId();
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setDone(true);
  };
  return (
    <form className={className} onSubmit={onSubmit}>
      <label htmlFor={`${id}-name`}>Your name</label>
      <input id={`${id}-name`} required maxLength={80} autoComplete="off" />
      <label htmlFor={`${id}-contact`}>Phone or email</label>
      <input id={`${id}-contact`} required maxLength={80} autoComplete="off" />
      <label htmlFor={`${id}-job`}>{jobLabel}</label>
      <select id={`${id}-job`}>{jobs.map((job) => <option key={job}>{job}</option>)}</select>
      <button type="submit">{button}</button>
      <p role="status">{done ? "This is a concept site, so nothing was sent. On a real site, the owner would have your details now." : ""}</p>
    </form>
  );
}
