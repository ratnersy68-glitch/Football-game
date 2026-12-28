/** Garden seen from above, drawn like a landscape architect's plan. Colours come from CSS variables. */
type Tree = [x: number, y: number, r: number, tone: "a" | "b" | "c"];

const trees: Tree[] = [
  [96, 110, 74, "a"], [206, 62, 52, "b"], [70, 268, 58, "b"], [884, 96, 82, "a"], [780, 54, 46, "c"], [930, 236, 60, "b"],
  [902, 640, 86, "a"], [790, 716, 52, "c"], [112, 690, 78, "b"], [236, 742, 46, "a"], [66, 548, 44, "c"], [520, 44, 36, "a"],
];

/** Rounded lumps around a circle, like a tree canopy from above. */
function canopy(cx: number, cy: number, r: number): string {
  const lumps = Math.max(9, Math.round(r / 5));
  const point = (index: number, radius: number) => {
    const angle = (index / lumps) * Math.PI * 2;
    return `${(cx + Math.cos(angle) * radius).toFixed(1)} ${(cy + Math.sin(angle) * radius).toFixed(1)}`;
  };
  let path = `M${point(0, r * 0.9)}`;
  for (let i = 0; i < lumps; i++) path += `Q${point(i + 0.5, r * 1.16)} ${point(i + 1, r * 0.9)}`;
  return `${path}Z`;
}

/** Evenly scattered flower dots inside a bed, stable between renders. */
const flowers = (x: number, y: number, w: number, h: number, count: number) =>
  Array.from({ length: count }, (_, i) => {
    const u = (i * 0.618034) % 1;
    const v = (i * 0.754878) % 1;
    return { x: +(x + u * w).toFixed(1), y: +(y + v * h).toFixed(1), r: 5 + (i % 3) * 2.5, tone: i % 3 };
  });

const beds = [flowers(300, 118, 330, 52, 34), flowers(690, 300, 60, 250, 30), flowers(330, 640, 330, 54, 34)];
const stones = Array.from({ length: 9 }, (_, i) => ({ x: 392 + i * 34, y: +(424 + Math.sin(i * 0.7) * 26).toFixed(1), a: (i * 23) % 40 }));

export function GardenPlan({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Illustrated garden plan seen from above, with a lawn, patio, pond, flower beds and trees">
      <rect width="1000" height="800" fill="var(--ground)" />
      {/* Lawn with mown stripes */}
      <clipPath id="fernhill-lawn"><path d="M300 210C380 168 610 172 668 240s52 226-4 318-270 104-348 54-92-122-88-214 14-156 72-188Z" /></clipPath>
      <g clipPath="url(#fernhill-lawn)">
        <rect x="200" y="150" width="540" height="520" fill="var(--lawn)" />
        <g fill="var(--lawn-alt)" transform="rotate(-24 480 400)">
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={120 + i * 84} y="-40" width="42" height="900" />)}
        </g>
      </g>
      {/* Planting beds */}
      <g fill="var(--bed)">
        <path d="M286 150C300 92 610 88 660 132c22 22-6 52-44 48-90-12-200-14-276 14-34 12-62-10-54-44Z" />
        <path d="M694 268c40-14 74 20 74 70v190c0 50-42 76-76 52 34-96 34-216 2-312Z" />
        <path d="M322 636c76 38 236 30 326-10 40-14 50 34 22 58-60 44-270 48-336 16-40-20-48-76-12-64Z" />
      </g>
      {beds.flat().map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.r} fill={`var(--flower-${f.tone})`} />)}
      {/* Pond */}
      <path d="M520 268c44-20 104-4 112 40s-34 66-80 60-78-24-76-54 18-34 44-46Z" fill="var(--stone)" />
      <path d="M526 280c38-16 88-4 94 32s-30 52-68 48-64-20-62-44 14-26 36-36Z" fill="var(--water)" />
      <path d="M528 316c22-12 50-10 66 0M516 332c16-6 34-6 46 0" stroke="var(--ground)" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
      {/* House corner and patio */}
      <g>
        <rect x="142" y="318" width="246" height="200" fill="var(--grout)" />
        {Array.from({ length: 30 }, (_, i) => {
          const row = Math.floor(i / 6);
          return <rect key={i} x={146 + (i % 6) * 40} y={322 + row * 39} width="37" height="36" fill={(i * 7 + row) % 5 === 0 ? "var(--paver-alt)" : "var(--paver)"} />;
        })}
        <path d="M-20 334h176v176H-20Z" fill="var(--roof)" /><path d="M-20 334 70 422-20 510M156 334 70 422l86 88" stroke="var(--roof-line)" strokeWidth="4" fill="none" />
      </g>
      {/* Table and chairs */}
      <g>
        {[0, 90, 180, 270].map((a) => <rect key={a} x="263" y="368" width="24" height="18" rx="5" fill="var(--roof)" transform={`rotate(${a} 275 418)`} />)}
        <circle cx="275" cy="418" r="27" fill="var(--ground)" stroke="var(--roof)" strokeWidth="4" />
      </g>
      {stones.map((s) => <ellipse key={s.x} cx={s.x} cy={s.y} rx="14" ry="11" fill="var(--stone)" transform={`rotate(${s.a} ${s.x} ${s.y})`} />)}
      {/* Trees, with a soft offset shadow */}
      {trees.map(([x, y, r, tone]) => (
        <g key={`${x}-${y}`}>
          <path d={canopy(x + r * 0.13, y + r * 0.17, r)} fill="var(--shade)" />
          <path d={canopy(x, y, r)} fill={`var(--tree-${tone})`} />
          <path d={canopy(x - r * 0.12, y - r * 0.12, r * 0.6)} fill="var(--tree-light)" opacity="0.45" />
          <circle cx={x} cy={y} r="4" fill="var(--roof)" />
        </g>
      ))}
    </svg>
  );
}
