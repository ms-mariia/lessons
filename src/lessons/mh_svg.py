# Living room (mid-century) for the "there is / there are" label game — original drawing.
O = []
def a(s): O.append(s)
W, H = 1000, 680
a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" class="lbl-art" role="img" aria-label="A living room with furniture">')
a('<defs>'
  '<pattern id="wp" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#F4E9D2"/>'
  '<path d="M30 14 l5 16 -5 16 -5 -16z" fill="#E9D8B4"/><circle cx="0" cy="0" r="3" fill="#E3C995"/><circle cx="60" cy="60" r="3" fill="#E3C995"/><circle cx="60" cy="0" r="3" fill="#E3C995"/><circle cx="0" cy="60" r="3" fill="#E3C995"/></pattern>'
  '<pattern id="fl" width="120" height="24" patternUnits="userSpaceOnUse"><rect width="120" height="24" fill="#C08B57"/><path d="M0 23.5H120M70 0V24" stroke="#A7743F" stroke-width="2"/></pattern>'
  '<pattern id="rugp" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#2A7C76"/><path d="M0 20 L20 0 L40 20 L20 40Z" fill="none" stroke="#5FB3A7" stroke-width="3"/></pattern>'
  '</defs>')
a(f'<rect width="{W}" height="{H}" rx="24" fill="url(#wp)"/>')
a(f'<path d="M0 480 H{W} V{H-24} Q{W} {H} {W-24} {H} H24 Q0 {H} 0 {H-24}Z" fill="url(#fl)"/>')
a(f'<rect x="0" y="470" width="{W}" height="12" fill="#8A5A32"/>')
# bookshelves (two)
cols = ["#E2725B", "#2A7C76", "#E3A72F", "#5B6C8F", "#B85C8A", "#7FA36B", "#D98E3A", "#3E4E6A"]
for bx in (36, 156):
    a(f'<rect x="{bx}" y="150" width="108" height="320" rx="4" fill="#7A4E2D"/><rect x="{bx+8}" y="158" width="92" height="304" fill="#5E3A1F"/>')
    for k, sy in enumerate((230, 310, 390, 462)):
        a(f'<rect x="{bx+4}" y="{sy}" width="100" height="8" fill="#7A4E2D"/>')
        x = bx + 12
        for j in range(7):
            w = 9 + (j * 7 + k * 3 + bx) % 6
            hh = 52 + (j * 5 + k * 11) % 18
            if x + w > bx + 98: break
            a(f'<rect x="{x}" y="{sy-hh}" width="{w}" height="{hh}" rx="1.5" fill="{cols[(j+k+bx//10)%8]}"/>')
            x += w + 2
# window + curtains
a('<rect x="382" y="74" width="220" height="226" rx="6" fill="#BFE0F0" stroke="#7A4E2D" stroke-width="10"/><path d="M492 74V300M382 186H602" stroke="#7A4E2D" stroke-width="6"/>')
a('<circle cx="560" cy="120" r="22" fill="#FFF3B0" opacity=".9"/>')
a('<rect x="340" y="54" width="304" height="10" rx="5" fill="#3B2A22"/>')
for (x0, flip) in ((346, 1), (594, -1)):
    d = f'M{x0} 60 h{44*flip} q{-6*flip} 140 {10*flip} 280 h{-48*flip} q{-8*flip} -140 {-6*flip} -280z'
    a(f'<path d="{d}" fill="#E2725B"/>')
    for i in range(1, 4):
        xx = x0 + flip * i * 11
        a(f'<path d="M{xx} 64 q{-3*flip} 140 {4*flip} 274" stroke="#C25A44" stroke-width="2.5" fill="none"/>')
# light switch (decor) + picture above sofa
a('<rect x="668" y="140" width="164" height="112" rx="4" fill="#FFFDF7" stroke="#E3A72F" stroke-width="8"/>'
  '<path d="M684 236 l38 -48 26 30 18 -18 50 36z" fill="#2A7C76"/><circle cx="800" cy="172" r="12" fill="#E2725B"/>')
# sofa
a('<rect x="604" y="356" width="300" height="88" rx="26" fill="#E3A72F"/>'
  '<rect x="590" y="400" width="328" height="70" rx="20" fill="#D4951F"/>'
  '<rect x="584" y="376" width="44" height="94" rx="18" fill="#E3A72F"/><rect x="880" y="376" width="44" height="94" rx="18" fill="#E3A72F"/>'
  '<path d="M626 412 h120 M762 412 h120" stroke="#B97E14" stroke-width="3"/>'
  '<rect x="606" y="470" width="10" height="22" fill="#3B2A22"/><rect x="892" y="470" width="10" height="22" fill="#3B2A22"/>'
  '<rect x="646" y="372" width="54" height="40" rx="10" fill="#2A7C76" transform="rotate(-8 673 392)"/>')
# floor lamp
a('<path d="M940 498 V236" stroke="#3B2A22" stroke-width="6"/><ellipse cx="940" cy="500" rx="30" ry="8" fill="#3B2A22"/>'
  '<path d="M906 236 h68 l-16 -56 h-36z" fill="#F2D27A" stroke="#C99A2E" stroke-width="3"/>'
  '<path d="M906 236 l-30 90 h128 l-30 -90z" fill="#FFF3B0" opacity=".35"/>')
# rug
a('<ellipse cx="590" cy="610" rx="240" ry="58" fill="url(#rugp)" stroke="#1E5E59" stroke-width="6"/>')
# coffee table + remote control + mug
a('<rect x="478" y="548" width="196" height="16" rx="8" fill="#7A4E2D"/>'
  '<path d="M498 564 l-12 52 M654 564 l12 52 M530 564 l-6 40 M622 564 l6 40" stroke="#5E3A1F" stroke-width="7" stroke-linecap="round"/>'
  '<rect x="590" y="534" width="44" height="13" rx="5" fill="#2B2622"/><circle cx="600" cy="540" r="2.6" fill="#E2725B"/><circle cx="612" cy="540" r="2" fill="#9BA4B0"/><circle cx="622" cy="540" r="2" fill="#9BA4B0"/>'
  '<rect x="512" y="520" width="26" height="28" rx="5" fill="#FFFDF7" stroke="#2A7C76" stroke-width="3"/><path d="M538 528 q12 4 0 14" stroke="#2A7C76" stroke-width="3" fill="none"/>')
# two armchairs
def chair(x, y, c, c2):
    a(f'<g><rect x="{x+14}" y="{y}" width="112" height="78" rx="24" fill="{c}"/>'
      f'<rect x="{x}" y="{y+44}" width="140" height="62" rx="20" fill="{c2}"/>'
      f'<rect x="{x-6}" y="{y+30}" width="34" height="76" rx="14" fill="{c}"/><rect x="{x+112}" y="{y+30}" width="34" height="76" rx="14" fill="{c}"/>'
      f'<path d="M{x+16} {y+106} l-6 26 M{x+124} {y+106} l6 26" stroke="#3B2A22" stroke-width="6" stroke-linecap="round"/></g>')
chair(256, 488, "#2A7C76", "#22665F")
chair(800, 524, "#2A7C76", "#22665F")
# plant (decor)
a('<path d="M330 470 h44 l-6 -40 h-32z" fill="#E2725B"/><path d="M352 430 q-30 -50 -8 -86 M352 430 q20 -60 40 -70 M352 430 q-4 -70 6 -100" stroke="#4F8A4B" stroke-width="7" fill="none" stroke-linecap="round"/>')
# light switch on wall (decor, by the shelves)
a('<rect x="282" y="300" width="22" height="34" rx="4" fill="#FFFDF7" stroke="#9BA4B0" stroke-width="2"/><rect x="290" y="308" width="6" height="12" rx="2" fill="#9BA4B0"/>')
a('</svg>')
open("/home/claude/work/mh_house.svg", "w").write("".join(O))
print(len("".join(O)))
