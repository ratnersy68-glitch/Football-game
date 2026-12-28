"use client";

import { useState, type ReactNode } from "react";
import styles from "./plumbing.module.css";

type Problem = { id: string; label: string; now: string; visit: string; art: ReactNode };

const problems: Problem[] = [
  {
    id: "leak", label: "It's leaking", now: "Turn off the main shutoff valve. It's usually where the water pipe enters the house. Then put a bucket under the drip.", visit: "We find the source, repair or replace the part and check the pressure before we leave.",
    art: (<><path d="M30 92h140v16H30z" fill="#fff" /><path d="M44 108h112l-12 44H56z" fill="#dcecec" /><path d="M94 92V58c0-26 40-26 40 0v8h-13v-8c0-9-14-9-14 0v34z" fill="#9fb4b8" /><path d="M78 82h44v10H78z" fill="#7e979c" /><path className={styles.drop} d="M127 72c7 10 9 13 9 17a9 9 0 0 1-18 0c0-4 2-7 9-17z" fill="#1d86c8" /><path d="M94 152h12v48H94z" fill="#b8683a" /></>),
  },
  {
    id: "drain", label: "It won't drain", now: "Stop running water into it. Skip the chemical cleaner, because it can damage pipes and make the repair harder.", visit: "We clear the blockage, then look inside the pipe to see why it happened.",
    art: (<><path d="M24 74h152v14c0 40-24 58-56 58H80c-32 0-56-18-56-58z" fill="#fff" /><path d="M36 96h128c-3 28-20 40-44 40H80c-24 0-41-12-44-40z" fill="#1d86c8" /><path className={styles.wave} d="M36 96c14-8 24 6 38 0s24-6 38 0 24 6 52 0v8H36z" fill="#6db7e2" /><path d="M52 40h12v34H52zM52 40h30v10H52z" fill="#9fb4b8" /><path d="M94 146h12v54H94z" fill="#b8683a" /></>),
  },
  {
    id: "heater", label: "No hot water", now: "Check that the heater has power, or that the pilot light is on. If you smell gas, leave the house and call your gas company.", visit: "We test the heater, tell you if it's worth repairing and price both options.",
    art: (<><rect x="58" y="24" width="84" height="140" rx="18" fill="#fff" /><path d="M58 60h84M58 130h84" stroke="#cfe0e1" strokeWidth="5" /><circle cx="100" cy="94" r="21" fill="#dcecec" stroke="#0f3440" strokeWidth="5" /><path className={styles.needle} d="M100 94 88 82" stroke="#d3401f" strokeWidth="5" strokeLinecap="round" /><path d="M72 164h10v14H72zM118 164h10v14h-10z" fill="#7e979c" /><path d="M94 164h12v36H94z" fill="#b8683a" /></>),
  },
  {
    id: "toilet", label: "Toilet trouble", now: "Turn the small valve behind the toilet clockwise to stop the water. Don't keep flushing.", visit: "We fix running, blocked and leaking toilets, usually with parts from the van.",
    art: (<><rect x="44" y="26" width="58" height="70" rx="7" fill="#fff" /><path d="M54 38h15v7H54z" fill="#9fb4b8" /><path d="M44 96h110c4 0 6 3 5 8-5 28-24 42-46 44l5 28H60l6-34c-14-8-22-24-22-46z" fill="#fff" /><path d="M90 88h72v11H90z" fill="#cfe0e1" /><path d="M84 176h12v24H84z" fill="#b8683a" /></>),
  },
];

export function ProblemPicker() {
  const [active, setActive] = useState(problems[0].id);
  const problem = problems.find((item) => item.id === active)!;
  return (
    <div className={styles.picker}>
      <div role="group" aria-label="Choose your problem" className={styles.fixtures}>
        {problems.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => setActive(item.id)}>
            <svg viewBox="0 0 200 200" aria-hidden="true">{item.art}</svg>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className={styles.advice}>
        <div><h2>Do this now</h2><p>{problem.now}</p></div>
        <div><h2>Then we take over</h2><p>{problem.visit}</p></div>
        <a href="tel:555-0142">Call 555-0142</a>
      </div>
    </div>
  );
}
