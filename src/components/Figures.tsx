import Ridges from "./Ridges";
import type { Project } from "@/content/site";

/** LatentPrintFormer pipeline as a row of steps. */
export function Pipeline() {
  const steps = [
    "Latent probe",
    "Orientation-guided Gabor",
    "EfficientNet-B0 + attention",
    "Swin-Tiny",
    "Embedding",
    "Cosine match",
  ];
  return (
    <ol className="pipeline" aria-label="Identification pipeline">
      {steps.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ol>
  );
}

/* ---------- project card illustrations ---------- */

function RegistryVisual() {
  const frames = Array.from({ length: 9 }, (_, i) => i);
  const ticks = Array.from({ length: 23 }, (_, i) => 20 + i * 20);
  return (
    <svg viewBox="0 0 480 300" className="vis-svg" aria-hidden="true">
      {frames.map((i) => (
        <rect key={i} x={20 + i * 50} y={56} width={42} height={64} rx={4}
          className={i >= 4 && i <= 6 ? "frame hit" : "frame"} />
      ))}
      <text x="20" y="40" className="vlabel">QUERY VIDEO</text>
      <rect x="20" y="168" width="440" height="22" rx="11" className="bar" />
      {ticks.map((x) => <line key={x} x1={x} x2={x} y1="173" y2="185" className="tick" />)}
      <rect x="220" y="164" width="148" height="30" rx="15" className="seg" />
      <text x="220" y="226" className="vlabel">t₀</text>
      <text x="368" y="226" className="vlabel" textAnchor="end">t₁</text>
      <text x="20" y="276" className="vlabel accent">REGISTERED CLIP LOCATED</text>
    </svg>
  );
}

function EnergyVisual() {
  const pts: string[] = [];
  for (let x = 0; x <= 480; x += 4) {
    const t = x / 480;
    const y = 130 - 62 * Math.sin(t * Math.PI * 6) - 12 * Math.sin(t * Math.PI * 18);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  const bars = [46, 62, 38, 80, 70, 92, 58, 74, 66, 88, 52, 96];
  return (
    <svg viewBox="0 0 480 300" className="vis-svg" aria-hidden="true">
      {[70, 130, 190].map((y) => <line key={y} x1="0" x2="480" y1={y} y2={y} className="grid" />)}
      <polyline points={pts.join(" ")} className="wave" />
      {bars.map((h, i) => (
        <rect key={i} x={24 + i * 37} y={290 - h * 0.7} width={22} height={h * 0.7} rx={3} className="ebar" />
      ))}
      <text x="20" y="34" className="vlabel">V · A · W · kWh</text>
    </svg>
  );
}

function OmrVisual() {
  const rows = 7;
  const answers = [1, 3, 0, 2, 3, 1, 2];
  return (
    <svg viewBox="0 0 480 300" className="vis-svg" aria-hidden="true">
      <g transform="rotate(-5 240 150)">
        <rect x="120" y="22" width="240" height="268" rx="10" className="sheet" />
        {Array.from({ length: rows }, (_, r) => (
          <g key={r}>
            <text x="144" y={66 + r * 32} className="qnum">{r + 1}</text>
            {[0, 1, 2, 3].map((c) => (
              <circle key={c} cx={190 + c * 40} cy={62 + r * 32} r={11}
                className={answers[r] === c ? "bubble on" : "bubble"} />
            ))}
          </g>
        ))}
      </g>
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
