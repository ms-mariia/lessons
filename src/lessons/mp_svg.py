# Blackout building: original SVG for the flashlight game (Masha, past continuous)
import json, math, random
random.seed(7)
O = []
a = O.append
W, H = 800, 660
E = lambda name, x, y, s: f'<image href="assets/emoji/{name}.png" x="{x}" y="{y}" width="{s}" height="{s}"/>'
a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" class="tr-art" role="img" aria-label="An apartment building at night with eight windows">')
a('<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1230"/><stop offset="1" stop-color="#23305E"/></linearGradient>'
  '<pattern id="brick" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#8A4F3A"/><path d="M0 19.5H40M0 9.5H40M20 0V10M0 10V20M40 10V20" stroke="#6F3D2D" stroke-width="1.5"/></pattern>'
  '<pattern id="tile" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#CFE3EE"/><path d="M0 15.5H16M15.5 0V16" stroke="#A9C6D6" stroke-width="1"/></pattern>'
  '<pattern id="wall2" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#E9DCC4"/><circle cx="12" cy="12" r="2" fill="#D8C5A3"/></pattern></defs>')
a(f'<rect width="{W}" height="{H}" rx="22" fill="url(#sky)"/>')
for _ in range(40):
    x, y, r = random.randint(10, W - 10), random.randint(8, 300), random.choice([1, 1.2, 1.6, 2])
    a(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFFFFF" opacity="{random.choice([.5,.7,.9])}"/>')
a('<circle cx="700" cy="70" r="34" fill="#F6EFD2"/><circle cx="688" cy="62" r="6" fill="#E2D9B6"/><circle cx="710" cy="84" r="4" fill="#E2D9B6"/>')
# ground
a(f'<rect x="0" y="612" width="{W}" height="48" fill="#3A3F52"/><rect x="0" y="606" width="{W}" height="10" fill="#565C73"/>')
a('<path d="M0 640 H800" stroke="#C9B458" stroke-width="3" stroke-dasharray="26 18" opacity=".6"/>')
# building
a('<rect x="130" y="58" width="540" height="552" fill="url(#brick)" stroke="#4B2A1F" stroke-width="5"/>')
a('<rect x="118" y="44" width="564" height="20" rx="4" fill="#5A3326"/>')
a('<rect x="364" y="530" width="72" height="80" rx="6" fill="#3B2620" stroke="#2A1A15" stroke-width="4"/><circle cx="424" cy="572" r="4" fill="#C9A24A"/>')
a('<rect x="350" y="516" width="100" height="14" rx="3" fill="#5A3326"/><text x="400" y="527" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="700" fill="#F2E6C9">22 MAPLE STREET</text>')
# street lamp (off) + cat on the wall
a('<path d="M720 606 V420 q0 -14 -14 -14 h-18" stroke="#2E3242" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M676 404 h26 l-6 14 h-14z" fill="#2E3242"/><circle cx="689" cy="420" r="6" fill="#5B6075"/>')
a('<rect x="40" y="560" width="70" height="46" rx="4" fill="#4B4F63"/><text x="75" y="588" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="700" fill="#C9CEDF">8:15 p.m.</text>')

wins = []
rows = [74, 184, 294, 404]
cols = [160, 420]
WW, WH = 220, 92
i = 0
for ry in rows:
    for cx in cols:
        if ry == 426 and False: pass
        wins.append((cx, ry)); i += 1

def frame(x, y, inner):
    a(f'<rect x="{x-6}" y="{y-6}" width="{WW+12}" height="{WH+12}" rx="6" fill="#E8D9C0"/>')
    a(f'<g><rect x="{x}" y="{y}" width="{WW}" height="{WH}" fill="url(#wall2)"/>{inner}</g>')
    a(f'<path d="M{x} {y} q30 46 6 {WH} H{x}z M{x+WW} {y} q-30 46 -6 {WH} H{x+WW}z" fill="#B5574B" opacity=".9"/>')
    a(f'<rect x="{x-10}" y="{y+WH+4}" width="{WW+20}" height="8" rx="3" fill="#D9C7A6"/>')

S = []
# 1 shower
x, y = wins[0]
frame(x, y, f'<rect x="{x}" y="{y}" width="{WW}" height="{WH}" fill="url(#tile)"/><path d="M{x+110} {y+4} v14 h-18" stroke="#8A94A6" stroke-width="5" fill="none"/><path d="M{x+80} {y+16} h26 l-4 8 h-18z" fill="#8A94A6"/>'
         + E("droplet", x + 84, y + 28, 26) + E("bubbles", x + 120, y + 38, 44) + E("droplet", x + 60, y + 50, 20))
# 2 TV
x, y = wins[1]
frame(x, y, f'<rect x="{x+30}" y="{y+58}" width="110" height="30" rx="10" fill="#7C6FB0"/><rect x="{x+24}" y="{y+50}" width="20" height="38" rx="8" fill="#6A5E9C"/><rect x="{x+128}" y="{y+50}" width="20" height="38" rx="8" fill="#6A5E9C"/>'
         + E("tv", x + 150, y + 22, 56))
# 3 video game
x, y = wins[2]
frame(x, y, E("tv", x + 22, y + 14, 58) + E("joystick", x + 100, y + 44, 40) + E("joystick", x + 148, y + 40, 40))
# 4 cooking
x, y = wins[3]
frame(x, y, f'<rect x="{x+20}" y="{y+64}" width="180" height="28" fill="#9AA3AE"/><rect x="{x+20}" y="{y+60}" width="180" height="6" fill="#6B737E"/>'
         + E("cooking", x + 70, y + 16, 50) + f'<path d="M{x+86} {y+14} q-6 -8 0 -14 M{x+100} {y+14} q-6 -8 0 -14" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>' + E("bread", x + 140, y + 30, 34))
# 5 homework
x, y = wins[4]
frame(x, y, f'<rect x="{x+40}" y="{y+62}" width="150" height="10" rx="3" fill="#9C6A42"/><rect x="{x+50}" y="{y+72}" width="8" height="20" fill="#7E5434"/><rect x="{x+172}" y="{y+72}" width="8" height="20" fill="#7E5434"/>'
         + E("notebook", x + 70, y + 22, 42) + E("pencil", x + 116, y + 26, 36) + E("books", x + 156, y + 24, 38))
# 6 dinner
x, y = wins[5]
frame(x, y, f'<rect x="{x+30}" y="{y+60}" width="160" height="10" rx="3" fill="#C98E5E"/><rect x="{x+40}" y="{y+70}" width="8" height="22" fill="#9C6A42"/><rect x="{x+172}" y="{y+70}" width="8" height="22" fill="#9C6A42"/>'
         + f'<ellipse cx="{x+70}" cy="{y+58}" rx="20" ry="5" fill="#fff"/><ellipse cx="{x+150}" cy="{y+58}" rx="20" ry="5" fill="#fff"/>' + E("pizza", x + 88, y + 18, 44))
# 7 reading
x, y = wins[6]
frame(x, y, f'<rect x="{x+40}" y="{y+58}" width="120" height="30" rx="12" fill="#5E8C6A"/><path d="M{x+180} {y+92} V{y+30} M{x+166} {y+30} h28 l-6 -14 h-16z" stroke="#4A4F5C" stroke-width="4" fill="#E7C66B"/>'
         + E("openbook", x + 74, y + 22, 50))
# 8 cat sleeping
x, y = wins[7]
frame(x, y, f'<ellipse cx="{x+110}" cy="{y+80}" rx="70" ry="10" fill="#C98E5E"/>' + E("cat", x + 86, y + 34, 50)
         + f'<text x="{x+150}" y="{y+40}" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#5B6B8C">z z z</text>')
a('</svg>')
svg = "".join(O)
open("/home/claude/work/mp_building.svg", "w").write(svg)
print(json.dumps([[x, y, WW, WH] for x, y in wins]))
