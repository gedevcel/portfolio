# Barcelona drawing animation

Files:

| File | What it is |
| --- | --- |
| `thin.svg` | Original artwork (unchanged) |
| `thin-animated.svg` | Standalone animated SVG (47 KB, ~4 s, plays once) |
| `demo.html` | Standalone HTML/CSS embed example |
| `build-draw.py` | Regenerates the two files below from `thin.svg` |
| `../../components/barcelona-draw.tsx` | React / Next.js component |
| `../../components/barcelona-paths.ts` | Generated geometry + timings for the component |

## How it works

`thin.svg` is one filled path with `fill-rule="evenodd"`: subpath 0 is the outer contour of the
whole skyline, and the other 125 subpaths are its holes (windows, arches, gondolas…).

The artwork itself is never stroked or changed. It is rendered once, exactly as in `thin.svg`
(same coordinates, `#fff`, evenodd), and revealed through a `<mask>`:

1. Inside the mask each subpath becomes its own `<path pathLength="1">` stroke, animated with
   `stroke-dasharray: 1 1` / `stroke-dashoffset: 1 → 0`. Because every contour is a separate
   element, no lines can join disconnected parts.
2. The outer contour is the main "pen" (3.4 s, gentle ease-in-out). It starts on the
   Sagrada Família's spire and travels the skyline. Each hole starts drawing when the pen passes
   closest to it, so windows and arches fill in behind the pen.
3. The pen is 9 units wide, enough to reveal about 97 % of the line work as it passes.
   At 3.45 s a full white rect fades into the mask (0.6 s), which fills in the last few thick
   areas. From then on the result is pixel-identical to `thin.svg`.

No JavaScript runs. `prefers-reduced-motion: reduce` turns the animations off and shows the
finished drawing straight away.

## Plain HTML

Either reference it as an image:

```html
<img src="/barcelona.svg" alt="Barcelona skyline" width="916" height="419"
     style="display:block;width:100%;height:auto" />
```

Or paste the contents of `thin-animated.svg` inline and give it
`style="display:block;width:100%;height:auto"`.

The `width`/`height` attributes (or `aspect-ratio: 916 / 419`) reserve the exact box before
the file loads, so the page doesn't shift. The animation runs inside an `<img>` too, and the
reduced-motion query is still respected there.

## Next.js (this project)

`<BarcelonaDraw />` is a Server Component with no client JS. To use it in place of the current
static drawing in `components/barcelona.tsx`:

```tsx
import { BarcelonaDraw } from "@/components/barcelona-draw";

export function Barcelona() {
  return (
    <section className="mt-10 max-w-60">
      <p className="font-mono text-sm text-zinc-500">barcelona / es</p>
      <BarcelonaDraw className="mt-3" />
    </section>
  );
}
```

Notes:

- The animation plays when the SVG is first rendered. With the App Router that is the first
  page load, and again after client-side navigation if the component remounts.
- If you render it more than once on a page, give each copy its own `maskId`, for example
  `<BarcelonaDraw maskId="bcn-hero" />`.
- To start it later, such as on scroll into view, add a class that sets
  `animation-play-state: paused` on `.bcn-pen, .bcn-settle` and remove it with an
  `IntersectionObserver`.

## Tweaking

Edit the constants at the top of `build-draw.py` (`MAIN_DUR`, `EASE`, `PEN_WIDTH`,
`SETTLE_AT`, …), then run:

```bash
python3 assets/barcelona/build-draw.py
```
