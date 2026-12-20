import type { CSSProperties } from "react";
import { CSS, ORIGINAL_D, PENS, VIEW_BOX } from "./barcelona-paths";

type Props = {
  className?: string;
  /** Must be unique on the page if you render the drawing more than once. */
  maskId?: string;
};

/**
 * Barcelona skyline (assets/barcelona/thin.svg) that draws itself once on load.
 * Pure SVG + CSS: works as a Server Component, no JS runs in the browser.
 * The original artwork is revealed through an animated mask, so its geometry
 * and #fff fill are never changed. Reduced-motion users see it immediately.
 */
export function BarcelonaDraw({ className, maskId = "bcn-mask" }: Props) {
  const [x, y, w, h] = VIEW_BOX.split(" ");
  return (
    <svg
      viewBox={VIEW_BOX}
      role="img"
      aria-label="Barcelona skyline"
      className={className}
      style={{ display: "block", width: "100%", height: "auto" }}
    >
      <style>{CSS}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
          {PENS.map((p, i) => (
            <path
              key={i}
              className="bcn-pen"
              pathLength={1}
              d={p.d}
              style={{ "--delay": `${p.delay}s`, "--dur": `${p.dur}s` } as CSSProperties}
            />
          ))}
          <rect className="bcn-settle" x={x} y={y} width={w} height={h} fill="#fff" />
        </mask>
      </defs>
      <path fill="#fff" fillRule="evenodd" mask={`url(#${maskId})`} d={ORIGINAL_D} />
    </svg>
  );
}
