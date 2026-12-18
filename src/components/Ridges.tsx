import { print, PRINT_SIZE } from "@/lib/print";

/** Static print with its minutiae marked. Used as a project-card illustration. */
export default function Ridges({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg className={`ridges ${className}`} viewBox={`0 0 ${PRINT_SIZE} ${PRINT_SIZE}`} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-fade`}>
          <stop offset="0" stopColor="#fff" />
          <stop offset=".6" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width={PRINT_SIZE} height={PRINT_SIZE} fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-mask)`}>
        <g className="ridge-lines">
          {print.ridges.map((r, i) => (
            <path key={i} d={r.d} strokeDasharray={r.dash} strokeDashoffset={r.offset} />
          ))}
        </g>
        <g className="minutiae">
          {print.minutiae.slice(0, 14).map((m, i) => (
            <g key={i} transform={`translate(${m.x} ${m.y}) rotate(${m.angle})`}>
              <circle r="7" />
              <line x1="7" y1="0" x2="20" y2="0" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
