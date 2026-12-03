# Busy house: dollhouse cross-section for the "make" label game (original drawing).
import math
O = []
def a(s): O.append(s)

INK = "#3B2A22"
def person(cx, feet, H, skin, hair, style, shirt, pants, hands, face="smile", kid=False, skirt=False, shoes="#3B2A22", flip=False, sit=False):
    r = H * (0.14 if kid else 0.115)
    hy = feet - H + r
    sy = hy + r + H * 0.05            # shoulders
    hipy = sy + H * (0.34 if not kid else 0.30)
    sw = H * (0.15 if not kid else 0.17)
    g = []
    # hair behind head
    if style in ("long", "pony", "braids"):
        if style == "long":
            g.append(f'<path d="M{cx-r*1.12},{hy} Q{cx-r*1.25},{hy+r*2.3} {cx-r*0.6},{hy+r*2.1} L{cx+r*0.6},{hy+r*2.1} Q{cx+r*1.25},{hy+r*2.3} {cx+r*1.12},{hy} Z" fill="{hair}"/>')
        if style == "pony":
            px = cx + (-r*1.15 if flip else r*1.15)
            g.append(f'<ellipse cx="{px}" cy="{hy+r*0.9}" rx="{r*0.42}" ry="{r*1.05}" fill="{hair}" transform="rotate({ -18 if flip else 18} {px} {hy})"/>')
        if style == "braids":
            for sx in (-1, 1):
                for k in range(4):
                    g.append(f'<circle cx="{cx+sx*r*1.0}" cy="{hy+r*0.5+k*r*0.42}" r="{r*0.26}" fill="{hair}"/>')
                g.append(f'<circle cx="{cx+sx*r*1.0}" cy="{hy+r*2.25}" r="{r*0.16}" fill="#E85D75"/>')
    # legs
    if sit:
        dx = -1 if flip else 1
        g.append(f'<path d="M{cx-sw*0.7},{hipy} L{cx+dx*H*0.30},{hipy} L{cx+dx*H*0.30},{feet}" stroke="{pants}" stroke-width="{H*0.09}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
        g.append(f'<path d="M{cx+sw*0.2},{hipy+2} L{cx+dx*H*0.34},{hipy+2} L{cx+dx*H*0.34},{feet}" stroke="{pants}" stroke-width="{H*0.09}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>')
        g.append(f'<ellipse cx="{cx+dx*H*0.36}" cy="{feet}" rx="{H*0.07}" ry="{H*0.03}" fill="{shoes}"/>')
    else:
        lw = H * 0.085
        for sx in (-1, 1):
            x = cx + sx * sw * 0.42
            g.append(f'<line x1="{x}" y1="{hipy-4}" x2="{x}" y2="{feet-H*0.03}" stroke="{pants if not skirt else skin}" stroke-width="{lw}" stroke-linecap="round"/>')
            g.append(f'<ellipse cx="{x+sx*2}" cy="{feet-H*0.02}" rx="{H*0.065}" ry="{H*0.03}" fill="{shoes}"/>')
        if skirt:
            g.append(f'<path d="M{cx-sw*0.9},{hipy-H*0.06} L{cx+sw*0.9},{hipy-H*0.06} L{cx+sw*1.35},{hipy+H*0.2} Q{cx},{hipy+H*0.25} {cx-sw*1.35},{hipy+H*0.2} Z" fill="{pants}"/>')
    # torso
    g.append(f'<path d="M{cx-sw},{sy+4} Q{cx-sw},{sy-2} {cx-sw+6},{sy-2} L{cx+sw-6},{sy-2} Q{cx+sw},{sy-2} {cx+sw},{sy+4} L{cx+sw*0.92},{hipy} Q{cx},{hipy+5} {cx-sw*0.92},{hipy} Z" fill="{shirt}"/>')
    # neck + head
    g.append(f'<rect x="{cx-r*0.28}" y="{hy+r*0.7}" width="{r*0.56}" height="{r*0.6}" fill="{skin}"/>')
    g.append(f'<circle cx="{cx}" cy="{hy}" r="{r}" fill="{skin}"/>')
    # face
    fdx = (-r*0.12 if flip else r*0.12)
    ex = r * 0.36
    if face == "closed":
        for sx in (-1, 1):
            g.append(f'<path d="M{cx+fdx+sx*ex-3},{hy} q3,3 6,0" stroke="{INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
    else:
        for sx in (-1, 1):
            g.append(f'<circle cx="{cx+fdx+sx*ex}" cy="{hy+r*0.02}" r="{max(1.7, r*0.1)}" fill="{INK}"/>')
    for sx in (-1, 1):
        g.append(f'<circle cx="{cx+fdx+sx*ex*1.25}" cy="{hy+r*0.38}" r="{r*0.18}" fill="#F28B82" opacity=".45"/>')
    my = hy + r * 0.45
    if face in ("smile", "closed"):
        g.append(f'<path d="M{cx+fdx-r*0.25},{my} Q{cx+fdx},{my+r*0.28} {cx+fdx+r*0.25},{my}" stroke="{INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
    elif face == "open":
        g.append(f'<ellipse cx="{cx+fdx}" cy="{my+2}" rx="{r*0.2}" ry="{r*0.17}" fill="#8A2F2F"/>')
    elif face == "shout":
        g.append(f'<ellipse cx="{cx+fdx}" cy="{my+3}" rx="{r*0.24}" ry="{r*0.26}" fill="#8A2F2F"/>')
    # hair on top
    if style == "bun":
        g.append(f'<circle cx="{cx}" cy="{hy-r*1.05}" r="{r*0.42}" fill="{hair}"/>')
    if style == "curly":
        for k in range(9):
            ang = math.pi + k * math.pi / 8
            g.append(f'<circle cx="{cx+math.cos(ang)*r*0.95}" cy="{hy+math.sin(ang)*r*0.95}" r="{r*0.36}" fill="{hair}"/>')
    else:
        fx = cx + (r*0.25 if flip else -r*0.25)
        g.append(f'<path d="M{cx-r*1.04},{hy+r*0.15} A{r*1.04},{r*1.04} 0 0 1 {cx+r*1.04},{hy+r*0.15} Q{fx},{hy-r*0.55} {cx-r*1.04},{hy+r*0.15} Z" fill="{hair}"/>')
    if style == "short":
        pass
    # arms
    aw = H * 0.07
    for (sx, (hx, hy2)) in zip((-1, 1), hands):
        x0 = cx + sx * (sw - aw * 0.4); y0 = sy + aw * 0.6
        mx = (x0 + hx) / 2 + sx * H * 0.05; my2 = max(y0, hy2) + H * 0.04
        g.append(f'<path d="M{x0},{y0} Q{mx},{my2} {hx},{hy2}" stroke="{shirt}" stroke-width="{aw}" fill="none" stroke-linecap="round"/>')
        g.append(f'<circle cx="{hx}" cy="{hy2}" r="{H*0.038}" fill="{skin}"/>')
    a("<g>" + "".join(g) + "</g>")

W, Hh = 1000, 760
a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {Hh}" class="lbl-art" role="img" aria-label="A busy house: eight people in different rooms">')
a('<defs><pattern id="pdots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="2.4" fill="#F3B9C4"/></pattern>'
  '<pattern id="pstripe" width="28" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#F8E7BF"/></pattern>'
  '<pattern id="ptile" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#FFFFFF"/><path d="M0 0H24V24" fill="none" stroke="#BFE0CF" stroke-width="2"/></pattern>'
  '<pattern id="pplank" width="60" height="18" patternUnits="userSpaceOnUse"><rect width="60" height="18" fill="#D6A877"/><path d="M0 17.5H60M40 0V18" stroke="#BE8E5E" stroke-width="1.5"/></pattern>'
  '<pattern id="pshingle" width="34" height="20" patternUnits="userSpaceOnUse"><rect width="34" height="20" fill="#C8553D"/><path d="M0 20 Q8.5 8 17 20 Q25.5 8 34 20" fill="none" stroke="#A9432F" stroke-width="2"/></pattern>'
  '<pattern id="pstar" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M20 12l2.4 5 5.4.6-4 3.7 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z" fill="#C9DBF2"/></pattern></defs>')
# sky + ground
a(f'<rect width="{W}" height="{Hh}" rx="26" fill="#EAF3FA"/>')
for (x, y, s) in [(120, 70, 1), (850, 60, 1.2), (300, 30, .7)]:
    a(f'<g fill="#fff" opacity=".9" transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="0" rx="42" ry="16"/><ellipse cx="-22" cy="-8" rx="22" ry="16"/><ellipse cx="16" cy="-12" rx="26" ry="20"/></g>')
a(f'<path d="M0 716 H{W} V734 Q{W} {Hh} {W-26} {Hh} H26 Q0 {Hh} 0 734 Z" fill="#8CC08A"/>')
a('<g fill="#6FA56E">' + "".join(f'<path d="M{x} 716 l4 -9 l4 9z"/>' for x in range(14, 990, 37)) + '</g>')
# roof + attic
a('<polygon points="38,206 500,24 962,206" fill="url(#pshingle)" stroke="#8E3A28" stroke-width="6" stroke-linejoin="round"/>')
a('<polygon points="110,198 500,58 890,198" fill="#F3E6D4"/>')
a('<circle cx="500" cy="138" r="34" fill="#BFE0F5" stroke="#8C5E3C" stroke-width="7"/><path d="M466 138H534M500 104V172" stroke="#8C5E3C" stroke-width="4"/>')
# sleeping cat in the attic
a('<g transform="translate(640 186)"><ellipse cx="0" cy="0" rx="34" ry="14" fill="#F2A65A"/><circle cx="-30" cy="-8" r="13" fill="#F2A65A"/><path d="M-40 -16 l3 -12 l8 9z M-27 -19 l7 -10 l3 12z" fill="#F2A65A"/>'
  '<path d="M-35 -8 q3 2 6 0 M-27 -8 q3 2 6 0" stroke="#3B2A22" stroke-width="1.5" fill="none"/><path d="M30 2 q22 -4 12 -22" stroke="#F2A65A" stroke-width="7" fill="none" stroke-linecap="round"/>'
  '<text x="-4" y="-22" font-size="18" fill="#7A8CA8" font-family="Georgia,serif" font-style="italic">z z</text></g>')
# house body
a('<rect x="70" y="198" width="860" height="522" fill="#8C5E3C" rx="6"/>')
rooms = {
    "emma": (82, 210, 278, 238, "#F9DCE2", "url(#pdots)"),
    "jake": (370, 210, 270, 238, "#DCE8F6", "url(#pstar)"),
    "lily": (650, 210, 268, 238, "#E9E1F8", None),
    "kitchen": (82, 460, 348, 248, "#DDF0E4", None),
    "living": (440, 460, 478, 248, "#FBF1D6", "url(#pstripe)"),
}
for k, (x, y, w, h, c, p) in rooms.items():
    a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>')
    if p: a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{p}" opacity=".9"/>')
    a(f'<rect x="{x}" y="{y+h-26}" width="{w}" height="26" fill="url(#pplank)"/>')

# ---------- EMMA: making her bed ----------
a('<rect x="96" y="356" width="10" height="66" rx="4" fill="#B07A4F"/><rect x="290" y="380" width="10" height="42" rx="4" fill="#B07A4F"/>')
a('<rect x="100" y="388" width="196" height="24" rx="6" fill="#C98E5E"/>')
a('<rect x="104" y="372" width="188" height="20" rx="8" fill="#FFFFFF"/>')
a('<rect x="110" y="358" width="56" height="22" rx="10" fill="#FFFFFF" stroke="#F3B9C4" stroke-width="2"/>')
a('<path d="M168 374 Q230 352 300 370 L304 404 Q240 396 176 396 Z" fill="#F07C8F"/><path d="M190 380 l8 6 M215 376 l8 6 M240 374 l8 6 M265 376 l8 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>')
person(330, 422, 118, "#F5C9A6", "#6B3E26", "braids", "#7BC8A4", "#3D6FB6", [(300, 370), (306, 380)], kid=True, flip=True)
# poster
a('<rect x="200" y="270" width="56" height="70" rx="4" fill="#fff" stroke="#E7A3B1" stroke-width="3"/><path d="M228 286 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2z" fill="#F7C548"/>')

# ---------- JAKE: doing his homework ----------
a('<rect x="474" y="356" width="150" height="12" rx="4" fill="#B07A4F"/><rect x="482" y="368" width="10" height="54" fill="#9C6A42"/><rect x="606" y="368" width="10" height="54" fill="#9C6A42"/>')
a('<rect x="500" y="338" width="54" height="18" rx="2" fill="#fff" stroke="#9DB3CF" stroke-width="2"/><path d="M506 344h40M506 350h30" stroke="#9DB3CF" stroke-width="2"/>')
a('<rect x="574" y="322" width="12" height="34" fill="#E46A4E"/><rect x="587" y="328" width="12" height="28" fill="#4E8FD8"/><rect x="600" y="318" width="12" height="38" fill="#F2B544"/>')
a('<path d="M600 300 l18 -26 M618 274 l-22 -6" stroke="#5E6B7D" stroke-width="5" stroke-linecap="round"/><path d="M584 270 l26 -10 6 18z" fill="#F7C548"/>')
a('<rect x="420" y="374" width="54" height="10" rx="3" fill="#E46A4E"/><rect x="424" y="384" width="7" height="38" fill="#B14F38"/><rect x="464" y="384" width="7" height="38" fill="#B14F38"/><rect x="420" y="318" width="10" height="60" rx="3" fill="#E46A4E"/>')
person(452, 422, 120, "#E9B48A", "#2E2420", "short", "#F2B544", "#4C5D78", [(500, 346), (520, 348)], kid=True, sit=True)
a('<path d="M522 350 l14 -14" stroke="#3B6FB6" stroke-width="4" stroke-linecap="round"/>')

# ---------- LILY: making a video ----------
a('<circle cx="712" cy="318" r="40" fill="none" stroke="#fff" stroke-width="10"/><circle cx="712" cy="318" r="40" fill="none" stroke="#F7E6A8" stroke-width="3" opacity=".9"/>')
a('<rect x="700" y="296" width="24" height="42" rx="5" fill="#2F3442"/><circle cx="712" cy="303" r="3" fill="#7FA4FF"/>')
a('<path d="M712 340 V372 M712 372 L690 422 M712 372 L712 422 M712 372 L734 422" stroke="#4A4F5C" stroke-width="5" stroke-linecap="round"/>')
a('<circle cx="770" cy="268" r="5" fill="#E8473B"/><text x="780" y="273" font-family="Arial,sans-serif" font-weight="700" font-size="14" fill="#E8473B">REC</text>')
person(850, 422, 140, "#F7D2B5", "#B5652E", "pony", "#B892F0", "#2F3442", [(810, 288), (834, 348)], face="open", flip=True)
a('<path d="M796 278 q-8 -8 -2 -16 M790 290 q-12 -6 -10 -18" stroke="#B892F0" stroke-width="2.5" fill="none" stroke-linecap="round"/>')
a('<rect x="872" y="300" width="36" height="36" rx="4" fill="#fff" stroke="#B892F0" stroke-width="3"/><path d="M879 327 l9 -12 7 8 5 -5 6 9z" fill="#9BD1A7"/>')

# ---------- KITCHEN: Mom making dinner, Grandma making a cake ----------
a('<rect x="94" y="520" width="150" height="46" rx="4" fill="#fff" stroke="#BFE0CF" stroke-width="3"/><path d="M144 520V566M194 520V566" stroke="#BFE0CF" stroke-width="3"/>')
a('<rect x="92" y="604" width="112" height="78" rx="4" fill="#E7ECEF" stroke="#AEB8C0" stroke-width="3"/><rect x="104" y="628" width="88" height="44" rx="4" fill="#3A4048"/><rect x="90" y="596" width="116" height="10" rx="3" fill="#5B636D"/>')
a('<path d="M112 596 h56 v-34 q0 -8 -8 -8 h-40 q-8 0 -8 8z" fill="#E46A4E"/><rect x="104" y="558" width="72" height="8" rx="4" fill="#C9543B"/>')
a('<path d="M126 548 q-8 -12 0 -22 q8 -10 0 -22 M146 548 q-8 -12 0 -22 q8 -10 0 -22 M166 548 q-8 -12 0 -22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>')
a('<path d="M156 560 L196 616" stroke="#9C6A42" stroke-width="6" stroke-linecap="round"/>')
person(222, 682, 146, "#F1C3A0", "#5A3825", "long", "#E46A4E", "#3D4F6B", [(196, 616), (200, 626)], flip=True)
# window
a('<rect x="300" y="512" width="90" height="56" rx="6" fill="#BFE0F5" stroke="#8C5E3C" stroke-width="5"/><path d="M345 512V568M300 540H390" stroke="#8C5E3C" stroke-width="3"/>')
# table
a('<rect x="290" y="606" width="132" height="12" rx="4" fill="#B07A4F"/><rect x="298" y="618" width="9" height="64" fill="#9C6A42"/><rect x="404" y="618" width="9" height="64" fill="#9C6A42"/>')
person(366, 682, 132, "#EBC4A8", "#D7D7DF", "bun", "#7C9BD6", "#6B5B95", [(330, 596), (348, 588)], face="closed", skirt=True)
a('<rect x="290" y="606" width="132" height="12" rx="4" fill="#B07A4F"/>')
a('<path d="M300 584 h56 l-6 22 h-44z" fill="#F2F4F7" stroke="#C8CED6" stroke-width="2"/><path d="M340 586 l14 -22" stroke="#9AA3AD" stroke-width="4" stroke-linecap="round"/>')
a('<rect x="380" y="582" width="38" height="24" rx="4" fill="#F7D6E0"/><rect x="380" y="582" width="38" height="8" rx="4" fill="#fff"/><circle cx="399" cy="578" r="4" fill="#E8473B"/>')

# ---------- LIVING ROOM: twins making a mess, Max making a noise, Dad taking a photo ----------
a('<rect x="462" y="664" width="250" height="20" rx="10" fill="#E9A3A3" opacity=".7"/>')
a('<rect x="770" y="612" width="140" height="58" rx="14" fill="#5E8C6A"/><rect x="762" y="586" width="156" height="40" rx="14" fill="#6F9F7A"/><rect x="770" y="668" width="10" height="16" fill="#3E5E46"/><rect x="900" y="668" width="10" height="16" fill="#3E5E46"/>')
# toys / mess
for (x, y, c) in [(470, 672, "#E46A4E"), (498, 678, "#4E8FD8"), (660, 676, "#F2B544"), (690, 664, "#7BC8A4"), (600, 680, "#B892F0")]:
    a(f'<rect x="{x}" y="{y}" width="18" height="18" rx="3" fill="{c}" transform="rotate(14 {x+9} {y+9})"/>')
a('<circle cx="632" cy="676" r="11" fill="#E8473B"/><path d="M621 676 h22" stroke="#fff" stroke-width="3"/>')
a('<path d="M548 560 l26 -6 4 18 -26 6z" fill="#F7C548" transform="rotate(-20 560 566)"/>')
a('<rect x="452" y="566" width="30" height="22" rx="8" fill="#E9A3A3" transform="rotate(25 467 577)"/>')
person(508, 684, 104, "#E2A87F", "#3A2A20", "curly", "#4E8FD8", "#2F3442", [(470, 588), (532, 590)], face="open", kid=True)
person(574, 684, 104, "#E2A87F", "#3A2A20", "curly", "#E46A4E", "#2F3442", [(550, 576), (610, 596)], face="smile", kid=True)
# Max with drum
person(694, 684, 96, "#F5D0B4", "#E2B04A", "short", "#7BC8A4", "#4C5D78", [(668, 600), (724, 596)], face="shout", kid=True)
a('<ellipse cx="696" cy="650" rx="30" ry="9" fill="#F2F4F7"/><rect x="666" y="650" width="60" height="28" fill="#E8473B"/><ellipse cx="696" cy="678" rx="30" ry="9" fill="#C23A2F"/><ellipse cx="696" cy="650" rx="30" ry="9" fill="none" stroke="#C8CED6" stroke-width="2"/>')
a('<path d="M668 600 l14 -22 M724 596 l-12 -24" stroke="#9C6A42" stroke-width="4" stroke-linecap="round"/>')
a('<g fill="none" stroke="#3B2A22" stroke-width="3" stroke-linecap="round"><path d="M660 566 l-10 -8 M664 552 l-14 -2 M732 562 l10 -8 M736 548 l14 -2"/></g>')
a('<text x="746" y="580" font-size="26" fill="#3B2A22" font-family="Georgia,serif">♪</text><text x="636" y="584" font-size="22" fill="#3B2A22" font-family="Georgia,serif">♫</text>')
# Dad with camera
person(862, 684, 150, "#E9B48A", "#4A3428", "short", "#4C5D78", "#2F3442", [(826, 566), (836, 578)], flip=True)
a('<rect x="808" y="556" width="34" height="24" rx="4" fill="#2F3442"/><circle cx="816" cy="568" r="8" fill="#7FA4FF" stroke="#C8CED6" stroke-width="2"/><rect x="826" y="551" width="10" height="6" rx="2" fill="#2F3442"/>')
a('<path d="M796 560 l-12 -6 M796 568 h-14 M796 576 l-12 6" stroke="#F7C548" stroke-width="3" stroke-linecap="round"/>')
a('<rect x="470" y="508" width="70" height="50" rx="4" fill="#fff" stroke="#C98E5E" stroke-width="4"/><path d="M478 548 l16 -20 12 12 8 -8 18 16z" fill="#7BC8A4"/>')
a('</svg>')
open("/home/claude/work/mi_house.svg", "w").write("".join(O))
print(len("".join(O)))
