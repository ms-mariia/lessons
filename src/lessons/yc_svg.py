# Rule street: original SVG city scene for the "Green light, red light" game (yc lesson).
O = []
def a(s): O.append(s)
W, H = 1000, 620
a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" class="city-art" role="img" aria-label="A city street with a library, a museum, a movie theater, a pool, a crosswalk, a bus, a park and a parking lot">')
a('<defs><pattern id="ycbrick" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#C9775B"/><path d="M0 11.5H24M12 0V6M0 6H24M6 6V12M18 6V12" stroke="#B4634A" stroke-width="1.2"/></pattern>'
  '<pattern id="ycgrass" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#8CC084"/><path d="M3 12l2-5 2 5M10 8l2-5 2 5" stroke="#76AD6E" stroke-width="1.4" fill="none"/></pattern></defs>')
a(f'<rect width="{W}" height="{H}" rx="22" fill="#DCEBF6"/>')
for (x, y, s) in [(140, 55, 1), (600, 40, .8), (880, 70, 1.1)]:
    a(f'<g fill="#fff" opacity=".9" transform="translate({x} {y}) scale({s})"><ellipse rx="40" ry="14"/><ellipse cx="-20" cy="-8" rx="20" ry="14"/><ellipse cx="16" cy="-11" rx="24" ry="18"/></g>')
# skyline far
a('<g fill="#B9CCDD">' + "".join(f'<rect x="{x}" y="{y}" width="{w}" height="{340-y}"/>' for x, y, w in [(20,120,60),(300,95,50),(470,110,70),(640,85,40),(860,105,80),(940,130,50)]) + '</g>')
# sidewalk + road
a('<rect x="0" y="330" width="1000" height="22" fill="#CFCAC0"/>')
a('<rect x="0" y="352" width="1000" height="118" fill="#3A3D45"/>')
a('<g fill="#F2D249">' + "".join(f'<rect x="{x}" y="408" width="38" height="6" rx="3"/>' for x in range(20, 1000, 80) if not 360 < x < 520) + '</g>')
a('<g fill="#F4F4F2">' + "".join(f'<rect x="{x}" y="356" width="14" height="110" rx="2"/>' for x in range(388, 500, 24)) + '</g>')
a('<rect x="0" y="470" width="1000" height="16" fill="#CFCAC0"/>')

# 1 LIBRARY
a('<rect x="30" y="170" width="200" height="160" fill="#E9E1CF"/><polygon points="22,172 130,118 238,172" fill="#D8CDB4"/><rect x="30" y="172" width="200" height="16" fill="#CDBF9F"/>')
a('<g fill="#F6F1E4">' + "".join(f'<rect x="{x}" y="192" width="14" height="118" rx="3"/>' for x in (48, 88, 158, 198)) + '</g>')
a('<rect x="112" y="238" width="36" height="92" rx="16" fill="#6B4E3D"/><rect x="70" y="140" width="120" height="0"/>')
a('<text x="130" y="166" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="700" fill="#5A4632" letter-spacing="2">LIBRARY</text>')
a('<rect x="22" y="318" width="216" height="12" fill="#CDBF9F"/>')
# 2 MUSEUM
a('<rect x="250" y="150" width="200" height="180" fill="url(#ycbrick)"/><rect x="250" y="150" width="200" height="24" fill="#8E4B37"/>')
a('<text x="350" y="168" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#FBE9D9" letter-spacing="3">MUSEUM</text>')
a('<rect x="276" y="190" width="56" height="78" fill="#F7E3A8" stroke="#6B4E3D" stroke-width="3"/><path d="M286 250 q10 -34 26 -34 q8 0 10 8 l8 -4 -2 10 q-6 4 -12 2 l-4 18" stroke="#6B4E3D" stroke-width="5" fill="none" stroke-linecap="round"/><text x="304" y="262" text-anchor="middle" font-family="Arial" font-size="9" font-weight="700" fill="#6B4E3D">DINOSAURS</text>')
a('<rect x="362" y="248" width="40" height="82" fill="#5E4033"/><rect x="408" y="190" width="30" height="40" fill="#BFE0F5" stroke="#6B4E3D" stroke-width="3"/>')
a('<rect x="346" y="196" width="52" height="34" rx="4" fill="#FFF" stroke="#0B6E4F" stroke-width="3"/><text x="372" y="210" text-anchor="middle" font-family="Arial" font-size="9" font-weight="700" fill="#0B6E4F">SUNDAY</text><text x="372" y="224" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800" fill="#0B6E4F">FREE</text>')
# 3 MOVIES
a('<rect x="470" y="140" width="180" height="190" fill="#3B3F6E"/><rect x="460" y="196" width="200" height="40" rx="6" fill="#F2D249"/>')
a('<g fill="#fff">' + "".join(f'<circle cx="{x}" cy="200" r="3"/><circle cx="{x}" cy="232" r="3"/>' for x in range(472, 652, 14)) + '</g>')
a('<text x="560" y="224" text-anchor="middle" font-family="Arial Black,Arial" font-size="20" font-weight="900" fill="#C8102E" letter-spacing="2">MOVIES</text>')
a('<rect x="506" y="160" width="108" height="28" rx="4" fill="#C8102E"/><text x="560" y="179" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700" fill="#fff">TICKETS AT DOOR</text>')
a('<rect x="530" y="262" width="60" height="68" fill="#22254A"/><rect x="484" y="250" width="36" height="50" rx="3" fill="#E8E2F7"/><rect x="600" y="250" width="36" height="50" rx="3" fill="#E8E2F7"/>')
# 4 POOL
a('<rect x="680" y="180" width="290" height="150" fill="#E7F3F7"/><rect x="680" y="180" width="290" height="26" fill="#3A8FB7"/>')
a('<text x="825" y="199" text-anchor="middle" font-family="Arial" font-size="15" font-weight="800" fill="#fff" letter-spacing="3">CITY POOL</text>')
a('<rect x="700" y="230" width="150" height="70" rx="6" fill="#7EC8E3"/><path d="M706 254 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 M706 276 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="#fff" stroke-width="3" fill="none"/>')
a('<rect x="870" y="222" width="80" height="58" rx="4" fill="#fff" stroke="#C8102E" stroke-width="3"/><text x="910" y="246" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800" fill="#C8102E">NO</text><text x="910" y="264" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800" fill="#C8102E">RUNNING</text>')
# traffic light at crosswalk (near sidewalk)
a('<rect x="440" y="486" width="120" height="134" fill="#CFCAC0"/>')
a('<rect x="512" y="470" width="6" height="150" fill="#55585F"/><rect x="500" y="490" width="30" height="62" rx="6" fill="#2B2D33"/><circle cx="515" cy="504" r="7" fill="#5A1E22"/><circle cx="515" cy="521" r="7" fill="#5C4E1C"/><circle cx="515" cy="538" r="7" fill="#3CD070"/>')
a('<g transform="translate(470 540)"><circle r="9" fill="#F1C3A0"/><rect x="-8" y="10" width="16" height="24" rx="5" fill="#0B6E4F"/><rect x="-7" y="33" width="5" height="16" fill="#2F3442"/><rect x="2" y="33" width="5" height="16" fill="#2F3442"/></g>')
# bus + bus stop
a('<rect x="600" y="362" width="250" height="92" rx="14" fill="#F2B544"/><rect x="600" y="430" width="250" height="10" fill="#E0962E"/>')
a('<g fill="#BFE0F5">' + "".join(f'<rect x="{x}" y="374" width="40" height="30" rx="4"/>' for x in (616, 664, 712, 760)) + '</g><rect x="806" y="374" width="34" height="56" rx="4" fill="#BFE0F5"/>')
a('<circle cx="650" cy="456" r="16" fill="#2B2D33"/><circle cx="650" cy="456" r="6" fill="#9AA3AD"/><circle cx="800" cy="456" r="16" fill="#2B2D33"/><circle cx="800" cy="456" r="6" fill="#9AA3AD"/>')
a('<text x="640" y="424" font-family="Arial" font-size="12" font-weight="800" fill="#7A4A10">CITY BUS · $2</text>')
a('<rect x="663" y="268" width="5" height="64" fill="#55585F"/><rect x="649" y="248" width="34" height="26" rx="4" fill="#0B6E4F"/><text x="666" y="266" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800" fill="#fff">BUS</text>')
# PARK
a('<rect x="0" y="486" width="440" height="134" fill="url(#ycgrass)"/><path d="M0 586 Q220 560 440 600 V620 H0Z" fill="#D9C7A0"/>')
for (x, y, s) in [(60, 520, 1), (170, 506, 1.2), (390, 516, .9)]:
    a(f'<g transform="translate({x} {y}) scale({s})"><rect x="-5" y="10" width="10" height="40" fill="#7A5236"/><circle cy="0" r="30" fill="#4E9A5B"/><circle cx="-16" cy="10" r="18" fill="#5FAE6A"/><circle cx="16" cy="8" r="20" fill="#5FAE6A"/></g>')
a('<rect x="236" y="500" width="70" height="38" rx="4" fill="#fff" stroke="#0B6E4F" stroke-width="3"/><text x="271" y="516" text-anchor="middle" font-family="Arial" font-size="10" font-weight="800" fill="#0B6E4F">DOGS ON</text><text x="271" y="530" text-anchor="middle" font-family="Arial" font-size="10" font-weight="800" fill="#0B6E4F">A LEASH</text><rect x="268" y="538" width="6" height="30" fill="#55585F"/>')
a('<g transform="translate(300 560)"><circle r="9" fill="#E9B48A"/><rect x="-9" y="10" width="18" height="26" rx="6" fill="#C8553D"/><rect x="-7" y="35" width="5" height="18" fill="#2F3442"/><rect x="2" y="35" width="5" height="18" fill="#2F3442"/></g>')
a('<path d="M309 580 Q330 590 344 586" stroke="#C8102E" stroke-width="2.5" fill="none"/><g transform="translate(356 586)"><ellipse rx="16" ry="9" fill="#B07A4F"/><circle cx="14" cy="-8" r="8" fill="#B07A4F"/><path d="M18 -14 l5 -6 1 9z" fill="#7A5236"/><rect x="-12" y="6" width="4" height="10" fill="#7A5236"/><rect x="8" y="6" width="4" height="10" fill="#7A5236"/></g>')
# PARKING
a('<rect x="560" y="486" width="440" height="134" fill="#4A4D55"/>')
a('<g stroke="#F4F4F2" stroke-width="4">' + "".join(f'<path d="M{x} 500 V600"/>' for x in range(590, 1000, 80)) + '</g>')
a('<rect x="600" y="516" width="54" height="76" rx="10" fill="#4E8FD8"/><rect x="608" y="528" width="38" height="20" rx="4" fill="#BFE0F5"/><rect x="760" y="516" width="54" height="76" rx="10" fill="#E46A4E"/><rect x="768" y="528" width="38" height="20" rx="4" fill="#BFE0F5"/>')
a('<path d="M840 506 h72 v86 h-72 z" fill="none" stroke="#F2D249" stroke-width="4" stroke-dasharray="10 8"/><g stroke="#F2D249" stroke-width="4"><path d="M846 512 l60 74 M906 512 l-60 74"/></g>')
a('<circle cx="954" cy="526" r="22" fill="#fff" stroke="#C8102E" stroke-width="6"/><text x="954" y="534" text-anchor="middle" font-family="Arial" font-size="22" font-weight="900" fill="#0B3C8C">P</text><path d="M938 510 l32 32" stroke="#C8102E" stroke-width="6"/>')
a('</svg>')
open("/home/claude/work/yc_city.svg", "w").write("".join(O))
print(len("".join(O)))
