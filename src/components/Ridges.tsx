/**
 * Fingerprint ridge field: a whorl drawn from perturbed concentric loops.
 * Some ridges are left open, and a few of those endings are circled the way
 * a minutiae extractor would mark them. Computed at build time from a seeded
 * RNG, so the pattern is identical on every render and needs no client JS.
 */

type Pt = { x: number; y: number };

const CX = 400;
const CY = 410;
const RINGS = 38;
const STEPS = 180;

function makeRng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function ring(k: number, p1: number, p2: number): Pt[] {
  const r = 9 + k * 10.2;
  const pts: Pt[] = [];
  for (let i = 0; i <= STEPS; i++) {
    const t = (i / STEPS) * Math.PI * 2;
    const wob =
      1 +
      0.075 * Math.sin(2 * t + p1 + k * 0.05) +
      0.035 * Math.sin(3 * t + p2) +
      (k < 6 ? 0.18 * Math.sin(t) : 0);
    pts.push({
      x: CX + r * wob * Math.cos(t) * 0.88,
      y: CY + r * wob * Math.sin(t) * 1.04 - (k < 10 ? (10 - k) * 3 : 0),
    });
  }
  return pts;
}

function lengthOf(pts: Pt[]) {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  return L;
}

function pointAt(pts: Pt[], at: number): Pt {
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    if (acc + seg >= at) {
      const f = (at - acc) / seg;
      return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * f, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * f };
    }
    acc += seg;
  }
  return pts[pts.length - 1];
}

const f1 = (n: number) => n.toFixed(1);

function build() {
  const rnd = makeRng(7);
  const paths: { d: string; dash?: string; offset?: string }[] = [];
  const endings: { pts: Pt[]; L: number; off: number }[] = [];

  for (let k = 1; k <= RINGS; k++) {
    const pts = ring(k, rnd() * 6.28, rnd() * 6.28);
    const d = pts.map((p, i) => `${i ? "L" : "M"}${f1(p.x)} ${f1(p.y)}`).join("") + "Z";
    if (k > 3 && rnd() < 0.42) {
      const L = lengthOf(pts);
      const gap = 14 + rnd() * 22;
      const off = rnd() * L;
      paths.push({ d, dash: `${f1(L - gap)} ${f1(gap)}`, offset: f1(off) });
      if (k > 7 && k < 28) endings.push({ pts, L, off });
    } else {
      paths.push({ d });
    }
  }

  const marks = endings
    .map((e) => ({ e, key: rnd() }))
    .sort((a, b) => a.key - b.key)
    .slice(0, 5)
    .map(({ e }) => pointAt(e.pts, (e.L - e.off + e.L) % e.L));

  return { paths, marks };
}

const { paths, marks } = build();

/** `id` must be unique per page (it names the fade mask). Colours come from CSS. */
export default function Ridges({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg className={`ridges ${className}`} viewBox="0 0 800 800" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-fade`}>
          <stop offset="0" stopColor="#fff" />
          <stop offset=".62" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width="800" height="800" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-mask)`} transform="rotate(-14 400 400)">
        {paths.map((p, i) => (
          <path key={i} d={p.d} strokeDasharray={p.dash} strokeDashoffset={p.offset} />
        ))}
        {marks.map((m, i) => (
          <circle key={i} cx={f1(m.x)} cy={f1(m.y)} r={6} />
        ))}
      </g>
    </svg>
  );
}
