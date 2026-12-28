import random
from pathlib import Path

r = random.Random(37)
parts = ['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 850" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#f8cf82"/><stop offset=".48" stop-color="#dd7740"/><stop offset="1" stop-color="#793323"/></linearGradient>
 <radialGradient id="sun"><stop stop-color="#fff3ba" stop-opacity=".85"/><stop offset="1" stop-color="#ffd18a" stop-opacity="0"/></radialGradient>
 <linearGradient id="floor" x2="0" y2="1"><stop stop-color="#bd6234"/><stop offset="1" stop-color="#612c23"/></linearGradient>
 <path id="leaf" d="M0 10l-3-5-7 1 3-4-7-5 7 1-2-7 6 4 3-10 3 10 6-4-2 7 7-1-7 5 3 4-7-1z"/>
</defs>
<path fill="url(#sky)" d="M0 0h1600v850H0z"/>
<ellipse cx="820" cy="170" rx="680" ry="420" fill="url(#sun)"/>''']

def crown(x, y, w, h, color, opacity):
    points = []
    for j in range(18):
        import math
        a = j * math.tau / 18
        k = r.uniform(.82, 1.12)
        points.append(f'{x + math.cos(a)*w*k:.1f},{y + math.sin(a)*h*k:.1f}')
    parts.append(f'<polygon points="{" ".join(points)}" fill="{color}" opacity="{opacity}"/>')

layers = [
    (36, 380, 125, ['#da8747','#d37a40','#e49a50'], '#b8663b', .72),
    (24, 510, 190, ['#c66332','#d97935','#b84c29','#e18c3c'], '#864128', .94),
    (13, 710, 260, ['#9e3828','#b64b2b','#cd6530','#d88032'], '#622e23', 1),
]
for count, base, spread, palette, trunk, opacity in layers:
    for i in range(count):
        x = i * 1600 / (count-1) + r.uniform(-32,32)
        bottom = base + r.uniform(-25,30)
        top = bottom - spread * r.uniform(1.05,1.8)
        lean = r.uniform(-32,32)
        width = r.uniform(5,13) * (base/400)
        parts.append(f'<g opacity="{opacity}"><path d="M{x-width:.1f} {bottom:.1f} Q{x+lean:.1f} {(top+bottom)/2:.1f} {x+lean:.1f} {top:.1f} L{x+lean+3:.1f} {top:.1f} Q{x+width:.1f} {(top+bottom)/2:.1f} {x+width:.1f} {bottom:.1f}Z" fill="{trunk}"/>')
        for side in (-1, 1):
            bx = x + side*r.uniform(25,70)
            by = top + r.uniform(15,55)
            parts.append(f'<path d="M{x:.1f} {top+85:.1f} Q{x+side*22:.1f} {top+45:.1f} {bx:.1f} {by:.1f}" fill="none" stroke="{trunk}" stroke-width="{width*.45:.1f}" stroke-linecap="round"/>')
            crown(bx, by, r.uniform(35,65)*base/500, r.uniform(22,42)*base/500, r.choice(palette), .95)
        crown(x+lean, top, spread*.34, spread*.23, r.choice(palette), 1)
        parts.append('</g>')
    parts.append(f'<path d="M0 {base} Q250 {base-30} 480 {base+4} T950 {base} T1600 {base-12} V850H0Z" fill="{palette[0]}" opacity=".35"/>')

parts.append('<path d="M0 728 Q240 675 480 737 T950 718 T1600 704 V850H0Z" fill="url(#floor)"/>')
for i in range(430):
    x, y = r.uniform(0,1600), r.uniform(0,850)
    if y < 570 and r.random() < .58:
        continue
    color = r.choice(['#f4b64f','#e39337','#bd4a2d','#f4c572','#9e3828'])
    size = r.uniform(.16,.53) if y < 650 else r.uniform(.18,.65)
    parts.append(f'<use href="#leaf" transform="translate({x:.1f} {y:.1f}) rotate({r.randrange(360)}) scale({size:.2f})" fill="{color}" opacity="{r.uniform(.35,.8):.2f}"/>')
parts.append('</svg>')
Path(__file__).with_name('autumn-forest.svg').write_text(''.join(parts), encoding='utf-8')
