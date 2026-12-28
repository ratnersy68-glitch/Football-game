import { ConceptBar } from "@/components/concepts/concept-bar";
import { ConceptForm } from "@/components/concepts/concept-form";
import { conceptMetadata } from "@/lib/concept-metadata";
import styles from "./plumbing.module.css";
import { ProblemPicker } from "./problem-picker";

export const metadata = conceptMetadata("plumbing");

const planned = ["Bathroom and kitchen installs", "Water heater replacement", "Repiping", "Outdoor taps and hoses", "Water softeners", "Yearly checkups"];

export default function PlumbingConcept() {
  return (
    <>
      <ConceptBar />
      <div className={styles.site}>
        <main id="top">
          <section className={styles.hero}>
            <header className={styles.top}>
              <a href="#top" className={styles.logo}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2c8 11 11 15 11 20a11 11 0 0 1-22 0C5 17 8 13 16 2Z" fill="#1d86c8" /></svg>Tideway Plumbing</a>
              <nav aria-label="Tideway Plumbing"><a href="#planned">Planned work</a><a href="#prices">Prices</a><a href="#book">Book a visit</a></nav>
            </header>
            <div className={styles.intro}>
              <h1>What&apos;s gone wrong?</h1>
              <p>Tap the problem. We&apos;ll tell you what to do first, then come and fix it.</p>
            </div>
            <ProblemPicker />
          </section>
          <section id="prices" className={styles.prices}>
            <h2>You&apos;ll know the price before we pick up a wrench</h2>
            <div>
              <p><strong>$89</strong> to come out and find the problem. It comes off the bill if we do the repair.</p>
              <p><strong>One price</strong> for the job, agreed with you before we start. If something changes, we stop and ask.</p>
            </div>
          </section>
          <section id="planned" className={styles.planned}>
            <h2>Not an emergency?</h2>
            <p>We do the jobs you&apos;ve been putting off, too.</p>
            <ul>{planned.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section id="book" className={styles.book}>
            <div><h2>Book a visit</h2><p>Leave your number and we&apos;ll call you back to agree a time.</p></div>
            <ConceptForm className={styles.form} jobLabel="What's the job?" jobs={["Something is leaking", "Blocked drain", "No hot water", "Toilet trouble", "Planned work"]} button="Call me back" />
          </section>
        </main>
        <footer className={styles.foot}>Tideway Plumbing. A fictional business.</footer>
      </div>
    </>
  );
}
