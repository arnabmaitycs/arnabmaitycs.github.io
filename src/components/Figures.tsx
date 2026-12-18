import Ridges from "./Ridges";
import type { Project } from "@/content/site";

/*
 * Project illustrations. One rule across all of them: navy is the material,
 * orange is what the system detected (the matched clip, the minutiae, the
 * measured signal, the marked bubbles).
 */

function RegistryVisual() {
  const frames = Array.from({ length: 9 }, (_, i) => i);
  const ticks = Array.from({ length: 21 }, (_, i) => 40 + i * 20);
  return (
    <svg viewBox="0 0 480 360" className="vis-svg" aria-hidden="true">
      <text x="40" y="70" className="vlabel">query video</text>
      {frames.map((i) => (
        <rect key={i} x={40 + i * 46} y={88} width={38} height={58} rx={3} className={i >= 4 && i <= 6 ? "frame hit" : "frame"} />
      ))}
      <rect x="40" y="196" width="400" height="18" rx="2" className="bar" />
      {ticks.map((x) => (
        <line key={x} x1={x} x2={x} y1="199" y2="211" className="tick" />
      ))}
      <rect x="224" y="192" width="132" height="26" rx="2" className="hit-bar" />
      <text x="224" y="244" className="vlabel">t₀</text>
      <text x="356" y="244" className="vlabel" textAnchor="end">t₁</text>
      <text x="40" y="300" className="vlabel hit-text">registered clip found at t₀–t₁</text>
    </svg>
  );
}

function EnergyVisual() {
  const pts: string[] = [];
  for (let x = 40; x <= 440; x += 4) {
    const t = (x - 40) / 400;
    const y = 150 - 52 * Math.sin(t * Math.PI * 5) - 10 * Math.sin(t * Math.PI * 15);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  const bars = [46, 62, 38, 80, 70, 92, 58, 74, 66, 88, 52, 96];
  return (
    <svg viewBox="0 0 480 360" className="vis-svg" aria-hidden="true">
      <text x="40" y="70" className="vlabel">mains waveform</text>
      {[100, 150, 200].map((y) => (
        <line key={y} x1="40" x2="440" y1={y} y2={y} className="grid" />
      ))}
      <polyline points={pts.join(" ")} className="wave" />
      <text x="40" y="250" className="vlabel">energy per interval</text>
      {bars.map((h, i) => (
        <rect key={i} x={40 + i * 33.5} y={320 - h * 0.6} width={22} height={h * 0.6} className="ebar" />
      ))}
    </svg>
  );
}

function OmrVisual() {
  const answers = [1, 3, 0, 2, 3, 1, 2];
  return (
    <svg viewBox="0 0 480 360" className="vis-svg" aria-hidden="true">
      <rect x="130" y="34" width="220" height="292" rx="4" className="sheet" />
      {["A", "B", "C", "D"].map((l, c) => (
        <text key={l} x={207 + c * 36} y="70" textAnchor="middle" className="vlabel">{l}</text>
      ))}
      {answers.map((a, r) => (
        <g key={r}>
          <text x="160" y={106 + r * 32} className="vlabel">{r + 1}</text>
          {[0, 1, 2, 3].map((c) => (
            <circle key={c} cx={207 + c * 36} cy={101 + r * 32} r={10} className={a === c ? "bubble on" : "bubble"} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  switch (kind) {
    case "registry":
      return <RegistryVisual />;
    case "fingerprint":
      return <Ridges id="card-ridges" className="card-ridges" />;
    case "energy":
      return <EnergyVisual />;
    case "omr":
      return <OmrVisual />;
  }
}
