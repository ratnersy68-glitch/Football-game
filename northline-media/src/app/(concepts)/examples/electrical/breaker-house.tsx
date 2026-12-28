"use client";

import { useState, type ReactNode } from "react";
import styles from "./electrical.module.css";

type Circuit = { id: string; room: string; job: string; detail: string; x: number; y: number; w: number; h: number; art: ReactNode };

/** Each breaker is a service, wired to one part of the house. */
const circuits: Circuit[] = [
  { id: "bedroom", room: "Bedroom", job: "Lighting", detail: "New fixtures, dimmers and reading lights.", x: 130, y: 170, w: 250, h: 180,
    art: <><path d="M30 134h150v34H30zM30 104h20v64H30z" /><path d="M56 116h44v18H56z" opacity=".55" /><path d="M204 168v-40h28v40zM210 128l4-26h10l4 26z" /></> },
  { id: "bath", room: "Bathroom", job: "Safety outlets", detail: "Outlets that cut the power if they get wet.", x: 388, y: 170, w: 160, h: 180,
    art: <><path d="M20 118h104c0 32-14 44-30 46v4H50v-4c-16-2-30-14-30-46z" /><path d="M112 60h8v58h-8zM96 60h24v8H96z" /></> },
  { id: "office", room: "Office", job: "Fault finding", detail: "Flickering, tripping and dead outlets, traced and fixed.", x: 556, y: 170, w: 254, h: 180,
    art: <><path d="M40 118h160v10H40zM50 128h10v40H50zM180 128h10v40h-10z" /><path d="M88 66h72v44H88zM118 110h12v8h-12z" /><path d="M214 100h26v68h-26z" opacity=".55" /></> },
  { id: "living", room: "Living room", job: "Rewiring", detail: "Old wiring replaced, room by room if you prefer.", x: 130, y: 358, w: 300, h: 192,
    art: <><path d="M34 122c0-14 22-14 22 0v14h110v-14c0-14 22-14 22 0v50H34z" /><path d="M240 180V84h6v96zM222 84l10-30h22l10 30z" /><path d="M78 40h64v42H78z" opacity=".55" /></> },
  { id: "kitchen", room: "Kitchen", job: "Panel upgrades", detail: "More capacity for modern kitchens and heating.", x: 438, y: 358, w: 372, h: 192,
    art: <><path d="M30 120h210v60H30zM260 50h66v130h-66z" /><path d="M30 34h90v44H30zM150 34h90v44h-90z" opacity=".55" /><path d="M293 60v34" stroke="#241433" strokeWidth="5" /></> },
  { id: "garage", room: "Garage", job: "EV chargers", detail: "A home charger, sized for your car and your panel.", x: 818, y: 358, w: 292, h: 192,
    art: <><path d="M26 140c4-16 16-20 34-22l22-26h78l30 28c30 2 44 8 46 26v18H26z" /><circle cx="76" cy="166" r="17" /><circle cx="194" cy="166" r="17" /><path d="M252 60h22v44h-22zM256 104c0 40-14 40-24 44" /></> },
];

export function BreakerHouse() {
  const [on, setOn] = useState<string[]>(["living", "garage", "office"]);
  const [latest, setLatest] = useState("garage");
  const toggle = (id: string) => {
    setOn((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
    setLatest(id);
  };
  const current = circuits.find((circuit) => circuit.id === latest)!;
  const allOn = on.length === circuits.length;

  return (
    <div className={styles.stage}>
      <svg className={styles.house} viewBox="60 20 1110 590" role="img" aria-label={`Cutaway house at night. Lit rooms: ${on.map((id) => circuits.find((c) => c.id === id)!.room).join(", ") || "none"}.`}>
        <circle cx="1040" cy="110" r="42" fill="#e9dff5" /><circle cx="1058" cy="98" r="38" fill="#2f1b43" />
        <path d="M60 550h1110v60H60z" fill="#1a0e26" />
        <path d="M92 170 470 36l378 134z" fill="#51356e" /><path d="M640 60h50v76h-50z" fill="#51356e" />
        <path d="M118 158h704v404H118zM806 346h316v216H806z" fill="#51356e" /><path d="M796 330h340v20H796z" fill="#6a4a8c" />
        {circuits.map((circuit) => {
          const lit = on.includes(circuit.id);
          return (
            <g key={circuit.id} className={lit ? styles.lit : styles.unlit} transform={`translate(${circuit.x} ${circuit.y})`}>
              <rect className={styles.wall} width={circuit.w} height={circuit.h} />
              <path className={styles.beam} d={`M${circuit.w / 2 - 14} 26h28l${circuit.w * 0.26} ${circuit.h - 26}H${circuit.w * 0.24 - 14}z`} />
              <path d={`M${circuit.w / 2} 0v14m-16 12 6-12h20l6 12z`} className={styles.lamp} />
              <g className={styles.furniture} transform={`translate(0 ${circuit.h - 180})`}>{circuit.art}</g>
            </g>
          );
        })}
      </svg>

      <div className={styles.panel}>
        <h2>Flip a breaker to see what we do</h2>
        <ul>
          {circuits.map((circuit) => (
            <li key={circuit.id}>
              <button type="button" role="switch" aria-checked={on.includes(circuit.id)} onClick={() => toggle(circuit.id)}>
                <span>{circuit.job}<small>{circuit.room}</small></span><i aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <p aria-live="polite">{allOn ? "The whole house is on. That's how it should feel." : <><strong>{current.job}.</strong> {current.detail}</>}</p>
      </div>
    </div>
  );
}
