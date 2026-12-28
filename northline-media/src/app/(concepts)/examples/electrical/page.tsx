import { ConceptBar } from "@/components/concepts/concept-bar";
import { ConceptForm } from "@/components/concepts/concept-form";
import { conceptMetadata } from "@/lib/concept-metadata";
import { BreakerHouse } from "./breaker-house";
import styles from "./electrical.module.css";

export const metadata = conceptMetadata("electrical");

const warnings = ["A burning or fishy smell", "Outlets that spark or feel warm", "Breakers that trip again and again", "Lights that dim when something turns on"];

export default function ElectricalConcept() {
  return (
    <>
      <ConceptBar />
      <div className={styles.site}>
        <main id="top">
          <header className={styles.top}>
            <a href="#top" className={styles.logo}>brightside<b aria-hidden="true" /></a>
            <nav aria-label="Brightside Electric"><a href="#warning">Safety signs</a><a href="#visit">Visits</a><a href="#contact" className={styles.cta}>Get a quote</a></nav>
          </header>
          <div className={styles.intro}>
            <h1>Every room, working right</h1>
            <p>Home electricians for the small fixes and the big upgrades. <a href="tel:555-0177">Call 555-0177</a></p>
          </div>
          <BreakerHouse />
          <section id="warning" className={styles.warning}>
            <h2>Don&apos;t wait on these</h2>
            <ul>{warnings.map((item) => <li key={item}>{item}</li>)}</ul>
            <p>Turn that breaker off and call us. If you see smoke or flames, get out and call your local emergency number.</p>
          </section>
          <section id="visit" className={styles.visit}>
            <h2>One visit, start to finish</h2>
            <p>The electrician who quotes the job does the job. We cover the floors, test everything twice and label your panel before we go.</p>
            <p>A service call is $95 and includes the first half hour. You agree the rest before we start.</p>
          </section>
          <section id="contact" className={styles.contact}>
            <h2>Tell us what needs power</h2>
            <ConceptForm className={styles.form} jobLabel="What do you need?" jobs={["Lighting", "Safety outlets", "Fault finding", "Rewiring", "Panel upgrade", "EV charger"]} button="Get a quote" />
          </section>
        </main>
        <footer className={styles.foot}>Brightside Electric. A fictional business.</footer>
      </div>
    </>
  );
}
