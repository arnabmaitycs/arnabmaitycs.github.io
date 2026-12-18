/**
 * A synthetic fingerprint: a whorl built from perturbed concentric ridges in an
 * 800 × 800 box. Some ridges are broken by a gap; both ends of every gap are
 * ridge endings, the minutiae a fingerprint matcher compares.
 *
 * Seeded, so the print is identical on the server and in the browser.
 */

export type Ridge = { d: string; dash?: string; offset?: string };
export type Minutia = { x: number; y: number; angle: number };

type Pt = { x: number; y: number };

const SIZE = 800;
const C = SIZE / 2;
const RINGS = 46;
const STEPS = 120;
const ROT = (-14 * Math.PI) / 180;

function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function rotate(p: Pt): Pt {
  const dx = p.x - C;
  const dy = p.y - C;
  return { x: C + dx * Math.cos(ROT) - dy * Math.sin(ROT), y: C + dx * Math.sin(ROT) + dy * Math.cos(ROT) };
}

function ring(k: number, p1: number, p2: number): Pt[] {
  const r = 7 + k * 8.3;
  const pts: Pt[] = [];
  for (let i = 0; i <= STEPS; i++) {
    const t = (i / STEPS) * Math.PI * 2;
    const wob =
      1 +
      0.075 * Math.sin(2 * t + p1 + k * 0.05) +
      0.035 * Math.sin(3 * t + p2) +
      0.012 * Math.sin(5 * t + k * 0.3) +
      (k < 7 ? 0.2 * Math.sin(t) : 0);
    pts.push(
      rotate({
        x: C + r * wob * Math.cos(t) * 0.88,
        // flatter below the core, as in a real whorl
        y: C + 10 + r * wob * Math.sin(t) * (Math.sin(t) > 0 ? 0.92 : 1.1) - (k < 12 ? (12 - k) * 2.6 : 0),
      }),
    );
  }
  return pts;
}

function cumulative(pts: Pt[]) {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return acc;
}

function pointAt(pts: Pt[], acc: number[], at: number): Pt {
  const L = acc[acc.length - 1];
  const a = ((at % L) + L) % L;
  for (let i = 1; i < pts.length; i++) {
    if (acc[i] >= a) {
      const f = (a - acc[i - 1]) / (acc[i] - acc[i - 1] || 1);
      return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * f, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * f };
    }
  }
  return pts[pts.length - 1];
}

/** Direction of the ridge leaving an ending, in degrees. */
function direction(pts: Pt[], acc: number[], at: number, step: number) {
  const a = pointAt(pts, acc, at);
  const b = pointAt(pts, acc, at + step);
  return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
}

const r0 = (n: number) => Math.round(n);

function build() {
  const rnd = rng(11);
  const ridges: Ridge[] = [];
  const minutiae: Minutia[] = [];

  for (let k = 1; k <= RINGS; k++) {
    const pts = ring(k, rnd() * 6.28, rnd() * 6.28);
    const d = pts.map((p, i) => `${i ? "L" : "M"}${r0(p.x)} ${r0(p.y)}`).join("") + "Z";

    if (k > 3 && rnd() < 0.55) {
      const acc = cumulative(pts);
      const L = acc[acc.length - 1];
      const gap = 12 + rnd() * 18;
      const off = rnd() * L;
      const dashLen = L - gap;
      ridges.push({ d, dash: `${dashLen.toFixed(1)} ${gap.toFixed(1)}`, offset: off.toFixed(1) });

      if (k >= 5 && k <= 42) {
        // With dasharray "dashLen gap" and offset `off`, the visible ridge starts
        // where (p + off) ≡ 0 and stops where (p + off) ≡ dashLen.
        const start = (L - off) % L;
        const end = (dashLen - off + L) % L;
        for (const [at, step] of [
          [start, 6],
          [end, -6],
        ] as const) {
          const p = pointAt(pts, acc, at);
          minutiae.push({ x: r0(p.x), y: r0(p.y), angle: r0(direction(pts, acc, at, step)) });
        }
      }
    } else {
      ridges.push({ d });
    }
  }
  return { ridges, minutiae };
}

export const print = build();
export const PRINT_SIZE = SIZE;
