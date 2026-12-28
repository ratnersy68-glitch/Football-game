"use client";

import { useId, useState } from "react";
import styles from "./roofing.module.css";

const materials = [
  { id: "asphalt", label: "Asphalt shingle", note: "The usual choice. Good value, quick to fit and easy to repair.", dark: "#4a4d52", base: "#5d6167", light: "#70757c" },
  { id: "metal", label: "Standing seam metal", note: "Long-lasting and light. Sheds snow and heavy rain well.", dark: "#234a4c", base: "#336266", light: "#4b7f83" },
  { id: "slate", label: "Natural slate", note: "The longest-lived option. Heavy, so we check the structure first.", dark: "#2f3440", base: "#454c5c", light: "#5d6678" },
  { id: "clay", label: "Clay tile", note: "Warm color that holds for decades. Suits hot, sunny places.", dark: "#93371f", base: "#b84d2d", light: "#cf6a47" },
] as const;

type Material = (typeof materials)[number];

/** Repeating tile for each roofing material. */
function Texture({ material, id }: { material: Material; id: string }) {
  const { dark, base, light } = material;
  if (material.id === "metal")
    return <pattern id={id} width="46" height="40" patternUnits="userSpaceOnUse"><rect width="46" height="40" fill={base} /><rect width="4" height="40" fill={light} /><rect x="4" width="3" height="40" fill={dark} /></pattern>;
  if (material.id === "clay")
    return (
      <pattern id={id} width="36" height="34" patternUnits="userSpaceOnUse">
        <rect width="36" height="34" fill={dark} /><path d="M2 0h32v16a16 16 0 0 1-32 0Z" fill={base} /><path d="M8 0h7v24a16 16 0 0 1-7-7Z" fill={light} />
      </pattern>
    );
  const slate = material.id === "slate";
  return (
    <pattern id={id} width={slate ? 56 : 72} height="44" patternUnits="userSpaceOnUse">
      <rect width="72" height="44" fill={dark} />
      {slate ? (
        <><path d="M1 0h26v20H1z" fill={base} /><path d="M29 0h26v20H29z" fill={light} /><path d="M-13 22h26v20h-26zM43 22h26v20H43z" fill={light} /><path d="M15 22h26v20H15z" fill={base} /></>
      ) : (
        <><path d="M0 0h34v19H0z" fill={base} /><path d="M35 0h20v19H35z" fill={light} /><path d="M56 0h16v19H56z" fill={base} /><path d="M0 22h16v19H0z" fill={light} /><path d="M17 22h30v19H17z" fill={base} /><path d="M48 22h24v19H48z" fill={light} /></>
      )}
    </pattern>
  );
}

export function MaterialHero() {
  const [active, setActive] = useState<Material["id"]>("clay");
  const material = materials.find((item) => item.id === active)!;
  const pattern = `roof-${useId().replace(/[^a-z0-9]/gi, "")}`;
  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={styles.intro}>
        <h1>A roof you can stop thinking about</h1>
        <div>
          <p>Repairs, replacements and straight answers about what yours needs.</p>
          <a href="#inspection" className={styles.button}>Book a roof inspection</a>
        </div>
      </div>
      <svg className={styles.house} viewBox="0 0 1600 560" preserveAspectRatio="xMidYMax slice" role="img" aria-label={`Illustrated house with a ${material.label.toLowerCase()} roof`}>
        <defs><Texture material={material} id={pattern} /></defs>
        <path d="M0 420c160-60 300-20 420-50s240-20 380 6 300-46 430-20 250 0 370-30v234H0Z" fill="#aab8a4" />
        <rect y="508" width="1600" height="52" fill="#6f8a63" />
        {/* Main house */}
        <path d="M300 330h1000v190H300Z" fill="#f4efe4" />
        <path d="M300 330h1000v26H300Z" fill="#d9d1c0" />
        <path d="M1010 60h92v150h-92Z" fill="#a4553c" /><path d="M998 46h116v24H998Z" fill="#7d3c29" />
        <path d="M430 110h740l210 232H220Z" fill={`url(#${pattern})`} />
        <path d="M424 98h752v18H424Z" fill={material.dark} />
        <path d="M214 336h1172v16H214Z" fill="#fff" /><path d="M214 350h1172v6H214Z" fill="#8d938f" />
        {/* Front gable */}
        <path d="M640 330 800 176l160 154v190H640Z" fill="#fff" />
        <path d="M800 138 588 344h54l158-148 158 148h54Z" fill={`url(#${pattern})`} /><path d="M800 196 642 344h-54l-4 10h62l154-142 154 142h62l-4-10h-54Z" fill="#8d938f" />
        <path d="M770 262h60v60h-60Z" fill="#33424a" stroke="#d9d1c0" strokeWidth="6" />
        <path d="M752 388h96v132h-96Z" fill="#22252a" /><circle cx="832" cy="456" r="5" fill="#f4efe4" />
        {/* Windows */}
        {[366, 500, 1010, 1144].map((x) => (
          <g key={x}><rect x={x} y="388" width="88" height="84" fill="#33424a" stroke="#fff" strokeWidth="8" /><path d={`M${x + 44} 388v84M${x} 430h88`} stroke="#fff" strokeWidth="5" /></g>
        ))}
        <path d="M296 522c4-44 66-44 74 0Zm92 0c8-34 60-34 68 0Zm772 0c8-46 78-46 86 0Zm96 0c4-30 50-30 56 0Z" fill="#48643f" />
        <path d="M130 520V400h12v120Z" fill="#6b4c36" /><path d="M136 220c56 50 78 116 60 170-16 36-104 36-120 0-18-54 4-120 60-170Z" fill="#5b7a50" />
        <path d="M1478 520V420h12v100Z" fill="#6b4c36" /><path d="M1484 270c44 40 62 94 48 136-14 30-82 30-96 0-14-42 4-96 48-136Z" fill="#48643f" />
      </svg>
      <div className={styles.materials}>
        <div role="group" aria-label="Choose a roofing material">
          {materials.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => setActive(item.id)}>
              <i style={{ background: `linear-gradient(135deg, ${item.light} 33%, ${item.base} 33% 66%, ${item.dark} 66%)` }} />{item.label}
            </button>
          ))}
        </div>
        <p aria-live="polite">{material.note}</p>
      </div>
    </section>
  );
}
