"use client";

import { useState } from "react";
import { GardenPlan } from "./garden-plan";
import styles from "./landscaping.module.css";

const seasons = [
  { id: "spring", label: "Spring", title: "Wake it up", jobs: ["Bed clearing and mulch", "First cut and feed", "New planting"] },
  { id: "summer", label: "Summer", title: "Keep it lush", jobs: ["Weekly mowing", "Watering systems", "Patio building"] },
  { id: "fall", label: "Fall", title: "Tidy and plant", jobs: ["Leaf collection", "Trees and bulbs", "Overseeding"] },
  { id: "winter", label: "Winter", title: "Prune and plan", jobs: ["Tree pruning", "Snow clearing", "Design for next year"] },
] as const;

export function SeasonHero() {
  const [active, setActive] = useState<(typeof seasons)[number]["id"]>("summer");
  const season = seasons.find((item) => item.id === active)!;
  return (
    <section className={styles.hero} data-season={active} aria-label="Introduction">
      <GardenPlan className={styles.plan} />
      <div className={styles.intro}>
        <h1>A garden for every season</h1>
        <p>We design it, build it and look after it, all year round.</p>
        <a href="#quote" className={styles.button}>Plan my garden</a>
      </div>
      <div className={styles.seasons}>
        <div role="group" aria-label="Choose a season" className={styles.seasonButtons}>
          {seasons.map((item) => <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => setActive(item.id)}>{item.label}</button>)}
        </div>
        <div aria-live="polite" className={styles.seasonJobs}>
          <strong>{season.title}</strong>
          <ul>{season.jobs.map((job) => <li key={job}>{job}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
