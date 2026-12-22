"""Small self-contained SVGs for GitHub. Standard library only."""
from math import exp, sin, cos, pi
from html import escape
from textwrap import dedent

def svg(w, h, title, body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img">\n<title>{escape(title)}</title>\n{body.strip()}\n</svg>\n'

def cover():
    wave = []
    for i in range(47):
        x = 847+i*5
        def g(at,scale):
            return exp(-((i-at)/scale)**2)
        y = (4+34*g(10,4)+65*g(24,5)+25*g(38,4))*(.68+.32*sin(i*4.15))
        wave.append(f'<path d="M{x} {176-y:.1f} V{176+y:.1f}" stroke-width="2.8" stroke-linecap="round"/>')
    orbit = []
    for angle in (0, 42,-42):
        orbit.append(f'<ellipse cx="962" cy="174" rx="168" ry="104" transform="rotate({angle} 962 174)" fill="none" stroke="#b1cbff" stroke-opacity=".22" stroke-width="1.1" stroke-dasharray="3 6"/>')
    dots = []
    for i in range(82):
        a, b = i*2*pi/82, i%4
        x, y = 962+178*cos(a),174+157*sin(a)
        dots.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{1.8 if b==0 else 1}" fill="#bdb8ff" opacity=".65"/>')
    return svg(1280,348,"UniCAE · Cross-Modal Affective Computing",dedent("""
    <defs>
      <linearGradient id="field" x2="1" y2=".35"><stop stop-color="#101c36"/><stop offset=".53" stop-color="#172345"/><stop offset="1" stop-color="#352856"/></linearGradient>
      <linearGradient id="sound"><stop stop-color="#69e4df"/><stop offset=".5" stop-color="#e7dfff"/><stop offset="1" stop-color="#ffa69a"/></linearGradient>
      <radialGradient id="halo"><stop stop-color="#8b70ed" stop-opacity=".36"/><stop offset="1" stop-color="#8b70ed" stop-opacity="0"/></radialGradient>
      <path id="face" d="M0 337 Q66 303 82 283 C103 254 100 247 94 225 C69 205 51 162 54 126 C59 70 94 31 151 34 C204 34 234 70 236 111 Q236 124 233 130 Q232 137 255 166 Q262 175 252 178 L241 181 Q236 183 239 192 Q246 199 233 203 Q243 208 236 214 Q231 218 234 230 C236 249 214 246 192 244 Q171 242 169 260 Q165 296 226 339"/>
    </defs>
    <rect width="1280" height="348" rx="22" fill="url(#field)"/>
    <g transform="translate(117 48) scale(.86)">
    <circle cx="966" cy="168" r="308" fill="url(#halo)"/>
    """)+''.join(orbit+dots)+"""
    <g fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.4">
      <g transform="translate(580 5)" stroke="#76e7db">
        <use href="#face" fill="#67e0df" fill-opacity=".05"/>
        <use href="#face" transform="translate(-11 0)" opacity=".26"/>
        <use href="#face" transform="translate(-22 0)" opacity=".12"/>
        <path d="M186 118 Q198 109 220 113 M194 128 Q204 134 215 129 M233 203 Q221 204 213 198"/>
        <path d="M117 136 C87 98 80 186 121 171 Q134 165 117 150" opacity=".55"/>
      </g>
      <g transform="translate(1344 5) scale(-1 1)" stroke="#ffab9d">
        <use href="#face" fill="#ffba9b" fill-opacity=".05"/>
        <use href="#face" transform="translate(-11 0)" opacity=".26"/>
        <use href="#face" transform="translate(-22 0)" opacity=".12"/>
        <path d="M184 116 Q199 115 217 110 M193 130 Q205 124 216 130 Q202 136 193 130 M233 203 Q220 205 214 202"/>
        <path d="M117 136 C87 98 80 186 121 171 Q134 165 117 150" opacity=".55"/>
      </g>
    </g>
    <g>"""+''.join(x.replace('<path ',f'<path stroke="{("#76e7db" if i<16 else "#e2d9ff" if i<31 else "#ffab9d")}" ') for i,x in enumerate(wave))+"""
    </g>
    <g fill="none" stroke="url(#sound)" stroke-width="2">
      <path d="M820 134 C885 140 885 71 958 82 S1048 132 1118 134"/>
      <path d="M813 208 C885 205 907 304 985 264 S1055 211 1111 208"/>
    </g>
    <circle cx="937" cy="81" r="5" fill="#afcafa"/>
    <circle cx="985" cy="264" r="5" fill="#ffb1a8"/>
    </g>
    <g font-family="Arial, Helvetica, sans-serif">
      <text x="54" y="65" fill="#76e7db" font-weight="700" font-size="25">UniCAE</text>
      <path stroke="#8d96b0" d="M169 46 V67"/>
      <text x="194" y="64" font-size="17" font-weight="600" letter-spacing="3.3" fill="#c9d4ef">SURVEY COMPANION</text>
      <g font-family="Georgia, 'Times New Roman', serif" fill="#fffdf9" font-weight="bold" letter-spacing="-1.8">
        <text x="51" y="154" font-size="74">Cross-Modal</text>
        <text x="51" y="229" font-size="55">Affective Computing</text>
      </g>
      <text x="54" y="290" font-size="23" fill="#cfdbef">Understanding <tspan fill="#72e7d4"> / </tspan> Generation <tspan fill="#ffae93"> / </tspan> Interaction</text>
    </g>""")

ICONS = [
'M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
'M1 12Q12 -5 23 12 12 29 1 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
'M10 2q0 9 9 10-9 1-9 10Q9 13 1 12q9-1 9-10ZM20 2v6M17 5h6',
'M10 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM15 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z',
'M3 4h14v10H9l-5 4v-4H2V4ZM20 8h2v11h-3v3l-5-3h-4',
'M12 2a10 10 0 1 0 .1 0M16 7l-2 7-7 3 3-7Z']
def assets(chapters, counts):
    result = {'assets/cover.svg': cover()}
    colors = ['#445879','#20559b','#994619','#14665b','#774283','#8f3857']
    for j,(n,(_,name,*_)) in enumerate(chapters.items()):
        c=colors[j]
        result[f'assets/nav/{n}.svg'] = svg(260,68,f'Section {n}. {name}. {counts[n]} papers.',f"""
        <rect x="1" y="1" width="258" height="66" rx="12" fill="{c}"/>
        <g transform="translate(18,18) scale(1.32)" fill="none" stroke="#ffffff" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="{ICONS[j]}"/></g>
        <g font-family="Arial, Helvetica, sans-serif" fill="white">
          <text x="64" y="31" font-size="20" font-weight="bold">{name}</text>
          <text x="64" y="51" font-size="13.5" fill-opacity=".90">§ {n}  ·  {counts[n]} works</text>
        </g>""")
    for key,name,c,w in [('survey','Survey guide','#344669',132),('home','UniCAE','#6549ab',96),('data','Benchmarks','#156a60',135),('bib','BibTeX','#17568a',97),('search','Explorer','#8a3c56',104),('add','Contribute','#81491e',116)]:
        result[f'assets/nav/{key}.svg']=svg(w,34,name,f'<rect fill="{c}" width="{w}" height="34" rx="8"/><text x="{w/2}" y="22.5" text-anchor="middle" fill="#fff" font-family="Arial, Helvetica, sans-serif" font-size="16.5" font-weight="bold">{name}</text>')
    return result
