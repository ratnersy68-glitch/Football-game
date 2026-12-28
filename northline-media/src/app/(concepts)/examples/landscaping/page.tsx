import { ConceptBar } from "@/components/concepts/concept-bar";
import { ConceptForm } from "@/components/concepts/concept-form";
import { conceptMetadata } from "@/lib/concept-metadata";
import styles from "./landscaping.module.css";
import { SeasonHero } from "./season-hero";

export const metadata = conceptMetadata("landscaping");

const services = [
  { name: "Lawns", text: "Mowing, feeding, edging and repair, on a schedule that suits how you use the space." },
  { name: "Planting", text: "Beds, borders and trees chosen for your soil, your light and the time you have to look after them." },
  { name: "Patios and paths", text: "Stone and brick laid on a proper base, so it stays level through frost and rain." },
  { name: "Pruning", text: "Trees and hedges shaped in the right month, with everything cleared away." },
];

export default function LandscapingConcept() {
  return (
    <>
      <ConceptBar />
      <div className={styles.site}>
        <header className={styles.top}>
          <a href="#top" className={styles.logo}>Fernhill<span> Garden Co.</span></a>
          <nav aria-label="Fernhill Garden Co."><a href="#work">What we do</a><a href="#quote">Contact</a><a href="tel:555-0131" className={styles.call}>555-0131</a></nav>
        </header>
        <main id="top">
          <SeasonHero />
          <section id="work" className={styles.work}>
            <h2>Everything between the back door and the fence</h2>
            <dl>
              {services.map((service) => <div key={service.name}><dt>{service.name}</dt><dd>{service.text}</dd></div>)}
            </dl>
          </section>
          <section className={styles.visit}>
            <h2>It starts with a walk around your garden</h2>
            <ol>
              <li><strong>We visit.</strong> Show us what you love, what you don&apos;t and where the sun goes.</li>
              <li><strong>You get a plan.</strong> A drawing like the one above, with a price for each part.</li>
              <li><strong>We build it.</strong> All at once, or one corner at a time.</li>
            </ol>
          </section>
          <section id="quote" className={styles.quote}>
            <div>
              <h2>Tell us about your garden</h2>
              <p>We&apos;ll call to arrange a visit. The first one is free.</p>
              <a href="tel:555-0131">Or call 555-0131</a>
            </div>
            <ConceptForm className={styles.form} jobLabel="What would you like?" jobs={["A new garden design", "Regular lawn care", "A patio or path", "Tree and hedge work"]} button="Ask for a visit" />
          </section>
        </main>
        <footer className={styles.foot}><span>Fernhill Garden Co.</span><span>A fictional business.</span></footer>
      </div>
    </>
  );
}
