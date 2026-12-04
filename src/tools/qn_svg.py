# Base-camp supply tent for the quantifiers label game (original drawing).
O = []
a = O.append
W, H = 1000, 700
a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" class="lbl-art" role="img" aria-label="Shelves in a base-camp supply tent">')
a('<defs><pattern id="qcan" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#E9B872"/><path d="M0 40L40 0" stroke="#DDA75C" stroke-width="10"/></pattern>'
  '<pattern id="qwood" width="80" height="16" patternUnits="userSpaceOnUse"><rect width="80" height="16" fill="#A86B3C"/><path d="M0 15.5H80M52 0V16" stroke="#8E5730" stroke-width="2"/></pattern>'
  '<linearGradient id="qsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8EC5F0"/><stop offset="1" stop-color="#DDEEFB"/></linearGradient></defs>')
# tent interior
a(f'<rect width="{W}" height="{H}" rx="24" fill="#F2C98A"/>')
a(f'<rect width="{W}" height="{H}" rx="24" fill="url(#qcan)" opacity=".55"/>')
a('<path d="M0 0 L500 -40 L1000 0" fill="none"/>')
a('<path d="M24 0 Q500 110 976 0" fill="#D99A4E" opacity=".55"/><path d="M500 0 V80" stroke="#B9783A" stroke-width="10"/>')
# window flap with mountains
a('<path d="M800 40 h150 v150 h-150z" fill="url(#qsky)" stroke="#9C5F2E" stroke-width="8"/><path d="M800 190 l45 -80 30 40 28 -60 47 100z" fill="#fff"/><path d="M845 110 l12 22 -22 -4z M903 90 l14 26 -24 -6z" fill="#9FB8D0"/>')
a('<path d="M800 40 q30 50 0 150" fill="#E0A55E" stroke="#9C5F2E" stroke-width="4"/>')
# poster: "CAMP 2 · 4 climbers"
a('<rect x="40" y="40" width="150" height="96" rx="8" fill="#FFF8EC" stroke="#9C5F2E" stroke-width="4"/><text x="115" y="76" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="22" fill="#5B3A20">CAMP 2</text><text x="115" y="110" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" fill="#5B3A20">4 climbers</text>')
# shelves
def shelf(y):
    a(f'<rect x="50" y="{y}" width="900" height="18" rx="4" fill="url(#qwood)"/><rect x="70" y="{y+18}" width="12" height="24" fill="#7A4A26"/><rect x="918" y="{y+18}" width="12" height="24" fill="#7A4A26"/>')
shelf(330); shelf(580)
a(f'<rect x="0" y="640" width="{W}" height="60" fill="#8C6A48"/><rect x="0" y="640" width="{W}" height="8" fill="#6E5034"/>')
# ---- TOP SHELF (surface y=330) ----
# 1 eggs: carton with 3 eggs
a('<path d="M80 300 h200 l-12 30 h-176z" fill="#D8C7A8" stroke="#A8916B" stroke-width="3"/>')
for k in range(6):
    x = 100 + k * 32
    a(f'<ellipse cx="{x}" cy="302" rx="13" ry="6" fill="#B9A582"/>')
for x in (100, 164, 228):
    a(f'<ellipse cx="{x}" cy="286" rx="13" ry="18" fill="#FFF6E6" stroke="#E3D2B5" stroke-width="2"/>')
# 2 milk: carton, window shows a little milk
a('<path d="M330 330 v-110 l20 -26 h50 l20 26 v110z" fill="#F4F8FC" stroke="#9DB5CC" stroke-width="4"/><path d="M350 194 l10 -14 h30 l10 14" fill="#DDE8F2" stroke="#9DB5CC" stroke-width="3"/>')
a('<rect x="346" y="236" width="58" height="80" rx="6" fill="#C3D2E0" stroke="#9DB5CC" stroke-width="2"/><rect x="348" y="298" width="54" height="16" rx="4" fill="#FFFFFF"/><path d="M348 300 h54" stroke="#7FA6C9" stroke-width="2"/>')
a('<text x="375" y="268" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="17" fill="#3E78B2">MILK</text>')
# 3 bread: empty basket with crumbs
a('<path d="M470 290 h150 l-16 40 h-118z" fill="#C98B4B" stroke="#9C6634" stroke-width="3"/><path d="M478 300 h134 M486 314 h118" stroke="#A8703C" stroke-width="3"/>')
a('<path d="M470 290 q75 -40 150 0" fill="none" stroke="#9C6634" stroke-width="5"/>')
for (x, y) in [(512, 286), (540, 290), (575, 285), (592, 291)]:
    a(f'<circle cx="{x}" cy="{y}" r="3" fill="#D9A85E"/>')
a('<text x="545" y="258" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="16" fill="#9C6634">BREAD</text>')
# 4 chocolate: two bars
for k, x in enumerate((690, 770)):
    a(f'<rect x="{x}" y="{286 + k*0}" width="66" height="40" rx="5" fill="#6B3B22" transform="rotate({-6 if k==0 else 5} {x+33} 306)"/>')
    a(f'<g transform="rotate({-6 if k==0 else 5} {x+33} 306)"><rect x="{x+6}" y="292" width="54" height="28" rx="3" fill="#C8553D"/><text x="{x+33}" y="311" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="11" fill="#fff">CHOCO</text></g>')
# ---- BOTTOM SHELF (surface y=580) ----
# 5 apples: crate full
a('<rect x="80" y="520" width="200" height="60" rx="6" fill="#C98B4B" stroke="#9C6634" stroke-width="3"/><path d="M80 540 h200 M80 560 h200" stroke="#A8703C" stroke-width="3"/>')
import random
random.seed(3)
for row in range(3):
    for k in range(7 - row):
        x = 98 + k * 28 + row * 14 + random.uniform(-2, 2); y = 516 - row * 22
        a(f'<circle cx="{x}" cy="{y}" r="14" fill="{random.choice(["#E8473B", "#D93A30", "#F0604B"])}"/><path d="M{x} {y-14} l2 -6" stroke="#5B3A20" stroke-width="2"/>')
# 6 cans: too many, tower
cx0 = 340
rows = [7, 6, 5, 4, 3]
for r, n in enumerate(rows):
    for k in range(n):
        x = cx0 + k * 30 + r * 15; y = 580 - (r + 1) * 34
        a(f'<rect x="{x}" y="{y}" width="28" height="34" rx="3" fill="#B8C4CF" stroke="#7E8C99" stroke-width="2"/><rect x="{x}" y="{y+10}" width="28" height="14" fill="{["#3E78B2", "#2E9E5B", "#E46A4E"][(k + r) % 3]}"/>')
for (x, y, rot) in [(560, 560, 70), (586, 566, -20)]:
    a(f'<rect x="{x}" y="{y}" width="28" height="34" rx="3" fill="#B8C4CF" stroke="#7E8C99" stroke-width="2" transform="rotate({rot} {x+14} {y+17})"/>')
# 7 rice: big sack
a('<path d="M640 580 q-14 -70 10 -110 q40 -20 80 0 q24 40 10 110z" fill="#EADDC2" stroke="#B59E73" stroke-width="3"/><path d="M652 474 q38 14 76 0" stroke="#B59E73" stroke-width="5" fill="none"/>')
a('<text x="690" y="540" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="20" fill="#8A7247">RICE</text><text x="690" y="562" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#8A7247">50 lb</text>')
# 8 water: one small bottle, four empty mugs
a('<rect x="800" y="528" width="22" height="52" rx="7" fill="#BFE3FA" stroke="#6FA8D6" stroke-width="3"/><rect x="805" y="518" width="12" height="12" rx="2" fill="#3E78B2"/>')
for k in range(4):
    x = 836 + k * 26
    a(f'<rect x="{x}" y="556" width="20" height="24" rx="3" fill="{["#E46A4E", "#2E9E5B", "#F2B544", "#7A5AF8"][k]}"/><path d="M{x+20} 562 q8 2 0 12" stroke="{["#E46A4E", "#2E9E5B", "#F2B544", "#7A5AF8"][k]}" stroke-width="3" fill="none"/>')
# floor: backpacks
a('<path d="M120 690 v-36 q0 -18 18 -18 h40 q18 0 18 18 v36z" fill="#2E6F7E"/><path d="M800 690 v-36 q0 -18 18 -18 h40 q18 0 18 18 v36z" fill="#C8553D"/>')
a('</svg>')
open('/home/claude/work/qn_tent.svg', 'w').write(''.join(O))
print(len(''.join(O)))
