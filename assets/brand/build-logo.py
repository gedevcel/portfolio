import math, sys
def build(w=56, gap=44, k=0.25, top=262, bot=762, left=206, right=818, r=120, gl=0, bg="#000", fg="#fff", tab=0.30):
    ws = w*math.sqrt(1+k*k)              # horizontal width of a band along the cut
    cx = 512 + (left+right-1024)/2*0     # cut passes through centre
    cutL=lambda y: 512-gap/2+(512-y)*k
    cutR=lambda y: 512+gap/2+(512-y)*k
    f=lambda v: f"{v:.2f}"
    ymid=(top+bot)/2+22
    # ---- G (union of filled pieces, clipped left of cut)
    gp=[]
    if gl:  # rounded left corners
        ri=gl-w
        gp.append(f"M{f(cutL(top))} {top}H{left+gl}A{gl} {gl} 0 0 0 {left} {top+gl}V{bot-gl}A{gl} {gl} 0 0 0 {left+gl} {bot}H{f(cutL(bot))}"
                  f"L{f(cutL(bot-w))} {bot-w}H{left+gl}A{ri} {ri} 0 0 1 {left+w} {bot-gl}V{top+gl}A{ri} {ri} 0 0 1 {left+gl} {top+w}H{f(cutL(top+w))}Z")
    else:
        gp.append(f"M{f(cutL(top))} {top}H{left}V{bot}H{f(cutL(bot))}L{f(cutL(bot-w))} {bot-w}H{left+w}V{top+w}H{f(cutL(top+w))}Z")
    y1=ymid-w/2
    gp.append(f"M{f(cutL(y1))} {f(y1)}L{f(cutL(bot))} {bot}H{f(cutL(bot)-ws)}L{f(cutL(y1+w)-ws)} {f(y1+w)}"
              f"H{f(left+(right-left)*tab)}V{f(y1)}Z")
    # ---- D (outer minus inner, evenodd)
    ri=max(r-w,0)
    xr=right
    outer=(f"M{f(cutR(top))} {top}H{xr-r}A{r} {r} 0 0 1 {xr} {top+r}V{bot-r}A{r} {r} 0 0 1 {xr-r} {bot}H{f(cutR(bot))}Z")
    inner=(f"M{f(cutR(top+w)+ws)} {top+w}H{xr-w-ri}A{ri} {ri} 0 0 1 {xr-w} {top+w+ri}V{bot-w-ri}"
           f"A{ri} {ri} 0 0 1 {xr-w-ri} {bot-w}H{f(cutR(bot-w)+ws)}Z") if r>=w else (
           f"M{f(cutR(top+w)+ws)} {top+w}H{xr-w}V{bot-w}H{f(cutR(bot-w)+ws)}Z")
    bgr=f'<rect width="1024" height="1024" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">{bgr}'
            f'<g fill="{fg}">{"".join(f"<path d=\"{p}\"/>" for p in gp)}'
            f'<path fill-rule="evenodd" d="{outer} {inner}"/></g></svg>')


if __name__ == "__main__":
    # Final mark: python3 assets/brand/build-logo.py > assets/brand/gd-logo.svg
    print(build(bg=None, w=64, gap=46, gl=128, r=128, tab=0.24))
