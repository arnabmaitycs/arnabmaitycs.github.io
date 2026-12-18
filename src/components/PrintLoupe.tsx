"use client";

import { useEffect, useRef } from "react";
import { print, PRINT_SIZE } from "@/lib/print";

const R = 118; // lens radius in print units
const C = PRINT_SIZE / 2;
const START = { x: 455, y: 360 };

/**
 * Hero print with a forensic loupe. Outside the lens the print is faint;
 * inside it the ridges sharpen and the minutiae are marked. The lens follows
 * the pointer, and drifts slowly on its own when nobody is pointing at it.
 * Lens position is written straight to the SVG so React does not re-render.
 */
export default function PrintLoupe() {
  const svgRef = useRef<SVGSVGElement>(null);
  const clipRef = useRef<SVGCircleElement>(null);
  const lensRef = useRef<SVGGElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const posRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cur = { ...START };
    const target = { ...START };
    let lastPointer = 0;
    let t = 0;
    let raf = 0;
    let running = false;
    let lastCount = -1;

    const draw = () => {
      clipRef.current?.setAttribute("cx", cur.x.toFixed(1));
      clipRef.current?.setAttribute("cy", cur.y.toFixed(1));
      lensRef.current?.setAttribute("transform", `translate(${cur.x.toFixed(1)} ${cur.y.toFixed(1)})`);
      let n = 0;
      for (const m of print.minutiae) if ((m.x - cur.x) ** 2 + (m.y - cur.y) ** 2 < R * R) n++;
      if (n !== lastCount && countRef.current) {
        countRef.current.textContent = `${n} ${n === 1 ? "minutia" : "minutiae"}`;
        lastCount = n;
      }
      if (posRef.current) posRef.current.textContent = `x ${Math.round(cur.x)}  y ${Math.round(cur.y)}`;
    };

    const tick = () => {
      if (!reduce && performance.now() - lastPointer > 2500) {
        t += 0.004;
        target.x = C + 175 * Math.sin(t * 2.1);
        target.y = C + 150 * Math.sin(t * 3.3 + 1);
      }
      const k = reduce ? 1 : 0.12;
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;
      draw();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
      target.x = Math.max(0, Math.min(PRINT_SIZE, p.x));
      target.y = Math.max(0, Math.min(PRINT_SIZE, p.y));
      lastPointer = performance.now();
      if (reduce) draw();
    };
    const onLeave = () => {
      lastPointer = 0;
    };

    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerleave", onLeave);

    // Only animate while the hero is on screen.
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(svg);
    draw();

    return () => {
      stop();
      io.disconnect();
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <figure className="loupe">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${PRINT_SIZE} ${PRINT_SIZE}`}
        role="img"
        aria-label="A fingerprint under a magnifier. Inside the lens, ridge endings (minutiae) are marked in orange."
      >
        <defs>
          <radialGradient id="loupe-fade">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".58" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </radialGradient>
          <mask id="loupe-mask">
            <rect width={PRINT_SIZE} height={PRINT_SIZE} fill="url(#loupe-fade)" />
          </mask>
          <clipPath id="loupe-clip">
            <circle ref={clipRef} cx={START.x} cy={START.y} r={R} />
          </clipPath>
          <g id="loupe-ridges">
            {print.ridges.map((r, i) => (
              <path key={i} d={r.d} strokeDasharray={r.dash} strokeDashoffset={r.offset} />
            ))}
          </g>
        </defs>

        <g mask="url(#loupe-mask)">
          <use href="#loupe-ridges" className="loupe-faint" />
        </g>

        <g clipPath="url(#loupe-clip)">
          <rect width={PRINT_SIZE} height={PRINT_SIZE} className="loupe-glass" />
          <use href="#loupe-ridges" className="loupe-sharp" />
          <g className="loupe-marks">
            {print.minutiae.map((m, i) => (
              <g key={i} transform={`translate(${m.x} ${m.y}) rotate(${m.angle})`}>
                <circle r="7" />
                <line x1="7" y1="0" x2="22" y2="0" />
              </g>
            ))}
          </g>
        </g>

        <g ref={lensRef} className="loupe-ring" transform={`translate(${START.x} ${START.y})`}>
          <circle r={R} />
          <circle r={R + 7} className="loupe-bezel" />
          {[0, 90, 180, 270].map((a) => (
            <line key={a} x1={R - 10} x2={R + 14} transform={`rotate(${a})`} />
          ))}
        </g>
      </svg>
      <figcaption className="loupe-read">
        <span>
          In the lens: <span ref={countRef} className="loupe-count">0 minutiae</span>
        </span>
        <span ref={posRef} className="loupe-pos" aria-hidden="true" />
      </figcaption>
    </figure>
  );
}

