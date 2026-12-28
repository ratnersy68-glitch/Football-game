/**
 * Two versions of a website for a made-up landscaping company.
 * Sizes use container units (cqw) so each mockup scales with its frame.
 * Colours here belong to the fictional business, not to the site's brand.
 */
export function OutdatedSite() {
  return (
    <div className="@container h-full overflow-hidden bg-[#e9e2c4] font-[Times_New_Roman,Times,serif] text-[#222]">
      {/* Fixed-width layout that ignores small screens, as old sites did. */}
      <div className="flex h-full w-full min-w-[620px] flex-col @4xl:text-[1.35cqw]">
        <div className="border-b-4 border-double border-[#5a3c12] bg-[#2f6b1f] py-[0.7em] text-center text-[#ffff66]">
          <p className="text-[2em] leading-tight font-bold italic [text-shadow:2px_2px_0_#143a0a]">~ Harlow &amp; Pine Landscaping ~</p>
          <p className="text-[0.95em] text-white">&quot;Welcome To Our Website!!&quot;</p>
        </div>
        <div className="bg-[#c9b98a] py-[0.3em] text-center text-[0.9em] text-[#0000cc] underline">
          Home | About Us | Services | Photos (new!) | Links | Guestbook | Contact
        </div>
        <div className="flex min-h-0 flex-1 gap-[1em] p-[1em]">
          <div className="w-[10em] shrink-0 border-2 border-[#5a3c12] bg-[#f7f2dc] text-[0.9em]">
            <p className="bg-[#5a3c12] px-[0.4em] py-[0.2em] font-bold text-white">MENU</p>
            <ul className="list-disc space-y-[0.3em] py-[0.6em] pl-[1.7em] text-[#0000cc] underline">
              {["Mowing", "Mulch", "Patios", "Tree Work", "Snow Plowing", "Coupons", "Employment"].map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="border-t border-[#5a3c12] p-[0.5em] text-center text-[0.85em]">You are visitor<br /><span className="bg-black px-[0.4em] font-mono text-[#33ff33]">0004127</span></p>
          </div>
          <div className="min-w-0 flex-1 text-[1em] leading-snug">
            <p className="text-center text-[1.35em] font-bold text-[#a01515]">*** NOW BOOKING FOR SPRING ***</p>
            <hr className="my-[0.6em] border-t-2 border-[#5a3c12]" />
            <div className="float-right mb-[0.5em] ml-[0.9em] w-[11em] border-2 border-[#888] bg-white p-[0.3em] text-center text-[0.8em]">
              <div className="grid h-[8em] place-items-center bg-[#ddd] text-[#555]">[ photo1.jpg ]</div>
              Click to enlarge
            </div>
            <p>Harlow &amp; Pine Landscaping is a full service landscaping company offering lawn mowing, mulching, edging, hedge trimming, planting, patios, walkways, retaining walls, tree work, leaf removal, gutter cleaning, snow plowing and more. No job too big or too small!</p>
            <p className="mt-[0.7em]">We take pride in our work and we treat every lawn like it is our own. Please look around our website and sign our guestbook. For a estimate please call the office during business hours or send a fax.</p>
            <p className="mt-[0.7em] text-[0.8em]">Office: 555-0188 &nbsp; Fax: 555-0189</p>
            <p className="mt-[1em] text-center text-[0.95em] text-[#0000cc] underline">Click Here For Our Services Page</p>
          </div>
        </div>
        <p className="border-t-2 border-[#5a3c12] bg-[#c9b98a] py-[0.4em] text-center text-[0.8em]">Best viewed in 800 x 600 resolution. Last updated March 2009.</p>
      </div>
    </div>
  );
}

export function ModernSite() {
  return (
    <div className="@container h-full bg-[#f4f3ec] font-sans text-[#17261c]">
      <div className="relative flex h-full flex-col overflow-hidden">
        <Lawn className="absolute inset-x-0 bottom-0 h-[62%] w-full @2xl:h-[74%]" />
        <div className="relative flex items-center justify-between px-[5cqw] py-[4cqw] @2xl:px-[4cqw] @2xl:py-[2cqw]">
          <p className="text-[4.4cqw] font-semibold tracking-tight @2xl:text-[1.7cqw]">Harlow &amp; Pine</p>
          <div className="flex items-center gap-[2.4cqw] text-[1.25cqw]">
            {["Lawn care", "Patios", "Planting", "Our work"].map((item) => <span key={item} className="hidden @2xl:inline">{item}</span>)}
            <span className="rounded-full bg-[#17261c] px-[4cqw] py-[1.8cqw] text-[3.4cqw] font-medium text-white @2xl:px-[1.6cqw] @2xl:py-[0.75cqw] @2xl:text-[1.25cqw]">Call 555-0188</span>
          </div>
        </div>
        <div className="relative px-[5cqw] pt-[4cqw] @2xl:px-[4cqw] @2xl:pt-[2.4cqw] @2xl:text-center">
          <p className="text-[12.5cqw] leading-[0.98] font-semibold tracking-[-0.045em] @2xl:text-[6.6cqw]">A yard you&apos;ll want to come home to</p>
          <p className="mt-[4cqw] max-w-[78cqw] text-[4.1cqw] leading-snug @2xl:mx-auto @2xl:mt-[1.6cqw] @2xl:max-w-[44cqw] @2xl:text-[1.6cqw]">Lawn care, patios and planting, looked after by one local crew from spring to snow.</p>
          <span className="mt-[5cqw] inline-block rounded-full bg-[#f2c14b] px-[6cqw] py-[3cqw] text-[4cqw] font-semibold @2xl:mt-[2cqw] @2xl:px-[2.2cqw] @2xl:py-[1.1cqw] @2xl:text-[1.45cqw]">Get a free quote</span>
        </div>
      </div>
    </div>
  );
}

/** A mown lawn with stripes meeting at the horizon, a house and a tree line. */
function Lawn({ className }: { className?: string }) {
  const stripes = Array.from({ length: 16 }, (_, index) => index);
  return (
    <svg viewBox="0 0 1600 660" preserveAspectRatio="xMidYMax slice" className={className}>
      <path d="M0 330C120 270 200 300 300 262s190 18 300-4 180-34 300 0 200-20 320 6 220-26 380 20V660H0Z" fill="#cfdcc0" />
      <path d="M0 372c60-60 110-40 150-58s110-10 150 28 100-6 160 30h720c60-70 120-34 170-62s140-14 250 40V660H0Z" fill="#5f8a55" />
      <rect y="396" width="1600" height="264" fill="#3f7a3c" />
      {stripes.filter((index) => index % 2 === 0).map((index) => (
        <polygon key={index} points={`${800 + (index - 8) * 62},396 ${800 + (index - 7) * 62},396 ${800 + (index - 7) * 330},660 ${800 + (index - 8) * 330},660`} fill="#579a4d" />
      ))}
      <g transform="translate(1085 232)">
        <rect y="70" width="300" height="106" fill="#fbf9f1" />
        <path d="M-22 74 84 0h132l106 74Z" fill="#2c3b32" />
        <rect x="132" y="106" width="38" height="70" fill="#f2c14b" />
        <rect x="34" y="104" width="62" height="38" fill="#a9c6cf" /><rect x="206" y="104" width="62" height="38" fill="#a9c6cf" />
      </g>
      <g fill="#2f5e37">
        <rect x="226" y="330" width="14" height="82" fill="#5a4330" /><ellipse cx="233" cy="286" rx="66" ry="78" />
        <rect x="355" y="362" width="10" height="50" fill="#5a4330" /><ellipse cx="360" cy="334" rx="40" ry="48" fill="#3f7347" />
      </g>
      <path d="M1040 412c10-34 60-34 70 0Zm290 0c10-34 66-34 76 0Zm70 0c8-24 50-24 58 0Z" fill="#2f5e37" />
    </svg>
  );
}
