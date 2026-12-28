import { ConceptBar } from "@/components/concepts/concept-bar";
import { ConceptForm } from "@/components/concepts/concept-form";
import { conceptMetadata } from "@/lib/concept-metadata";
import { MaterialHero } from "./material-hero";
import styles from "./roofing.module.css";

export const metadata = conceptMetadata("roofing");

const checks = [
  { place: "Ridge", look: "Loose or cracked caps where the two slopes meet" },
  { place: "Slopes", look: "Missing, curled or worn shingles and tiles" },
  { place: "Flashing", look: "Gaps around chimneys, vents and skylights" },
  { place: "Gutters", look: "Sagging, blockages and grit washed off the roof" },
  { place: "Attic", look: "Damp patches, daylight and poor airflow" },
];

export default function RoofingConcept() {
  return (
    <>
      <ConceptBar />
      <div className={styles.site}>
        <header className={styles.top}>
          <a href="#top" className={styles.logo}><svg viewBox="0 0 48 28" aria-hidden="true"><path d="M0 28 24 2l24 26H36L24 15 12 28Z" fill="currentColor" /></svg>Highcourse Roofing</a>
          <nav aria-label="Highcourse Roofing"><a href="#services">Services</a><a href="#checks">What we check</a><a href="tel:555-0163" className={styles.call}>Call 555-0163</a></nav>
        </header>
        <main id="top">
          <MaterialHero />
          <section id="services" className={styles.services}>
            <article><h2>Repair</h2><p>Leaks, storm damage and slipped tiles. If a repair will do, that&apos;s what we&apos;ll suggest.</p></article>
            <article><h2>Replace</h2><p>Old roof off, new one on, site cleaned. You choose the material and approve the price first.</p></article>
            <article><h2>Protect</h2><p>Gutters, vents and yearly checks that catch small problems while they&apos;re still small.</p></article>
          </section>
          <section id="checks" className={styles.checks}>
            <h2>What we look at on an inspection</h2>
            <table>
              <thead><tr><th scope="col">Where</th><th scope="col">What we&apos;re looking for</th></tr></thead>
              <tbody>{checks.map((item) => <tr key={item.place}><th scope="row">{item.place}</th><td>{item.look}</td></tr>)}</tbody>
            </table>
          </section>
          <section id="inspection" className={styles.inspection}>
            <div><h2>Book your inspection</h2><p>We take photos of what we find and send you a written price. Inspections are free.</p></div>
            <ConceptForm className={styles.form} jobLabel="What's going on?" jobs={["The roof is leaking", "Storm damage", "I want a new roof", "I'd like a checkup"]} button="Request my inspection" />
          </section>
        </main>
        <footer className={styles.foot}>Highcourse Roofing. A fictional business.</footer>
      </div>
    </>
  );
}
