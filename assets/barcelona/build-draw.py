#!/usr/bin/env python3
"""Build the animated "hand-drawn" Barcelona SVG from thin.svg.

Usage:  python3 assets/barcelona/build-draw.py

Writes:
  assets/barcelona/thin-animated.svg   standalone animated SVG
  components/barcelona-paths.ts        geometry + timings for <BarcelonaDraw />

How the effect works
--------------------
thin.svg is one filled compound path (fill-rule evenodd): subpath 0 is the
outer outline of the whole silhouette, the other subpaths are its holes
(windows, arches, ...). The thin "lines" you see are the filled area between
those contours.

We never stroke or alter the artwork itself. The original compound path is
rendered untouched and revealed through a <mask>. Inside the mask every
subpath is drawn as its own stroke (stroke-dasharray/dashoffset), so the
reveal follows the real contours like a pen and no connecting lines can
appear between disconnected parts. Each hole starts drawing when the "pen"
on the outer outline passes nearest to it. A final full-white rect fades
into the mask so the end state is pixel-identical to the original.
"""

import math
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
SRC = HERE / "thin.svg"

# ---- timing (seconds) -------------------------------------------------------
START = 0.15          # small beat before the pen touches the paper
MAIN_DUR = 3.4        # outer outline
EASE = (0.45, 0.05, 0.55, 0.95)  # gentle ease-in-out for the pen
HOLE_MIN, HOLE_MAX = 0.45, 1.0   # per-hole duration range
SETTLE_AT = MAIN_DUR + START - 0.1  # full reveal begins
SETTLE_DUR = 0.6
PEN_WIDTH = 9         # mask stroke width (user units)


def bezier(t, p1, p2):
    u = 1 - t
    return 3 * u * u * t * p1 + 3 * u * t * t * p2 + t ** 3


def eased_time_for_progress(p):
    """Inverse of the CSS cubic-bezier: time fraction at which progress == p."""
    x1, y1, x2, y2 = EASE
    lo, hi = 0.0, 1.0
    for _ in range(40):  # find s with y(s) == p, then return x(s)
        mid = (lo + hi) / 2
        if bezier(mid, y1, y2) < p:
            lo = mid
        else:
            hi = mid
    return bezier((lo + hi) / 2, x1, x2)


def fmt(v):
    return str(int(v)) if v == int(v) else repr(v)


svg = SRC.read_text()
view_box = re.search(r'viewBox="([^"]+)"', svg).group(1)
d = re.search(r' d="([^"]+)"', svg).group(1)

subpaths = []
for chunk in re.findall(r"M[^M]*", d):
    pts = [(float(x), float(y)) for x, y in re.findall(r"([-\d.]+),([-\d.]+)", chunk)]
    subpaths.append(pts)

def length(pts):
    closed = pts + [pts[0]]
    return sum(math.dist(a, b) for a, b in zip(closed, closed[1:]))

def to_d(pts):
    return "M" + "L".join(f"{fmt(x)} {fmt(y)}" for x, y in pts) + "Z"

main = subpaths[0]
cum = [0.0]
for a, b in zip(main, main[1:] + [main[0]]):
    cum.append(cum[-1] + math.dist(a, b))
main_len = cum[-1]

items = [{"d": to_d(main), "delay": START, "dur": MAIN_DUR, "main": True}]
hole_lens = [length(p) for p in subpaths[1:]]
lmin, lmax = min(hole_lens), max(hole_lens)
for pts, L in zip(subpaths[1:], hole_lens):
    cx = sum(x for x, _ in pts) / len(pts)
    cy = sum(y for _, y in pts) / len(pts)
    i = min(range(len(main)), key=lambda k: math.dist(main[k], (cx, cy)))
    when = START + eased_time_for_progress(cum[i] / main_len) * MAIN_DUR
    k = math.sqrt((L - lmin) / (lmax - lmin)) if lmax > lmin else 0
    dur = HOLE_MIN + k * (HOLE_MAX - HOLE_MIN)
    delay = max(START, when - dur * 0.3)
    delay = min(delay, SETTLE_AT - 0.2)
    items.append({"d": to_d(pts), "delay": round(delay, 3), "dur": round(dur, 3), "main": False})

# Original geometry, only re-serialised without the trailing ".0"s.
original_d = " ".join(to_d(p) for p in subpaths)

ease_css = "cubic-bezier({},{},{},{})".format(*EASE)
CSS = f"""
.bcn-pen{{fill:none;stroke:#fff;stroke-width:{PEN_WIDTH};stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 1;stroke-dashoffset:1;animation:bcn-draw var(--dur) {ease_css} var(--delay) forwards}}
.bcn-settle{{opacity:0;animation:bcn-settle {SETTLE_DUR}s ease-out {SETTLE_AT:.2f}s forwards}}
@keyframes bcn-draw{{to{{stroke-dashoffset:0}}}}
@keyframes bcn-settle{{to{{opacity:1}}}}
@media (prefers-reduced-motion:reduce){{.bcn-pen,.bcn-settle{{animation:none}}.bcn-pen{{stroke-dashoffset:0}}.bcn-settle{{opacity:1}}}}
""".strip()

vb = [float(v) for v in view_box.split()]

pens = "\n".join(
    f'      <path class="bcn-pen" pathLength="1" '
    f'style="--delay:{it["delay"]}s;--dur:{it["dur"]}s" d="{it["d"]}"/>'
    for it in items
)

out_svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view_box}" role="img" aria-label="Barcelona skyline">
  <style>
{CSS}
  </style>
  <defs>
    <mask id="bcn-mask" maskUnits="userSpaceOnUse" x="{fmt(vb[0])}" y="{fmt(vb[1])}" width="{fmt(vb[2])}" height="{fmt(vb[3])}">
{pens}
      <rect class="bcn-settle" x="{fmt(vb[0])}" y="{fmt(vb[1])}" width="{fmt(vb[2])}" height="{fmt(vb[3])}" fill="#fff"/>
    </mask>
  </defs>
  <path fill="#fff" fill-rule="evenodd" mask="url(#bcn-mask)" d="{original_d}"/>
</svg>
"""
(HERE / "thin-animated.svg").write_text(out_svg)

ts = ["// Generated by assets/barcelona/build-draw.py from thin.svg — do not edit by hand.",
      f'export const VIEW_BOX = "{view_box}";',
      f"export const PEN_WIDTH = {PEN_WIDTH};",
      f"export const SETTLE_AT = {SETTLE_AT:.2f};",
      f"export const SETTLE_DUR = {SETTLE_DUR};",
      f"export const CSS = {CSS!r};",
      f'export const EASE = "{ease_css}";',
      f'export const ORIGINAL_D =\n  "{original_d}";',
      "export const PENS: { d: string; delay: number; dur: number }[] = ["]
ts += [f'  {{ delay: {it["delay"]}, dur: {it["dur"]}, d: "{it["d"]}" }},' for it in items]
ts.append("];\n")
(ROOT / "components" / "barcelona-paths.ts").write_text("\n".join(ts))

print(f"{len(subpaths)} subpaths, outline length {main_len:.0f}, "
      f"svg {len(out_svg)/1024:.1f} KB, ends at {SETTLE_AT + SETTLE_DUR:.2f}s")
