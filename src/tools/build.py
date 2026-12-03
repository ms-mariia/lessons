import sys, os, argparse
ap = argparse.ArgumentParser(description="Build one lesson page")
ap.add_argument("lesson"); ap.add_argument("theme"); ap.add_argument("out"); ap.add_argument("title"); ap.add_argument("fonts")
ap.add_argument("--aux", default="have / has"); ap.add_argument("--verb", default="Verb (V3)")
A = ap.parse_args()
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "engine")
e = open(S + "/engine.js").read()
e = e.replace('const ROLES = [\n  ["who", "Who?"]', 'const ROLES = [\n  ["qw", "Question word"], ["aux", "'+A.aux+'"], ["who", "Who?"]', 1)
e = e.replace('["does", "Does what?"]', '["does", "'+A.verb+'"]', 1)
e = e.replace('const list = h("ol", { class: "lines" });', 'const list = h("ol", { class: "lines" }); if (sec.text) body.append(h("div", { class: "story", html: sec.text }));', 1)

def rep(old, new):
    global e
    assert old in e, old[:60]
    e = e.replace(old, new, 1)
rep("/* ---------- build page ---------- */", open(S + "/dd_render.js").read() + open(S + "/sort_render.js").read() + open(S + "/bd_render.js").read() + open(S + "/tm_render.js").read() + open(S + "/vid_render.js").read() + open(S + "/lbl_render.js").read() + "\n/* ---------- build page ---------- */")
rep('const LABEL = { rule: "theory",', 'const LABEL = { mcq: "multiple choice", match: "match", dragwords: "drag & drop", correct: "correct the mistakes", rephrase: "rewrite", write: "writing", drill: "speed drill", rule: "theory",')
rep("  const api = RENDER[sec.type] ? RENDER[sec.type](sec, s, body) : null;\n  if (!api) return;",
    "  const api = RENDER[sec.type] ? RENDER[sec.type](sec, s, body) : null;\n  if (!api || api.noFoot) return;")
rep('const btnShow = h("button", { class: "btn btn-soft", type: "button", hidden: true }',
    'const btnShow = h("button", { class: "btn btn-soft", type: "button", hidden: !api.alwaysShow }')
rep("btnShow.hidden = !((s.tries || 0) >= 2 && sc < api.total);", "btnShow.hidden = !api.alwaysShow && !((s.tries || 0) >= 2 && sc < api.total);")
rep("if (s.score == null){ score.textContent", "if (s.score == null || !api.total){ score.textContent")
rep("if (!silent && sc === api.total){", "if (!silent && api.total && sc === api.total){")
rep("btnShow.hidden = true; showScore(); updateAll();", "btnShow.hidden = !api.alwaysShow; showScore(); updateAll();")
# drill/write label use "Check" for write -> fine
bh = open(S + "/body_head.html").read()
bubbles = '<div class="bubbles" aria-hidden="true">' + "".join(
    f'<i style="left:{x}%;width:2px;height:{w*2+8}px;animation-duration:{d}s;animation-delay:-{dl}s;--dx:{dx}px"></i>'
    for x, w, d, dl, dx in [(6,10,14,3,30),(14,6,11,8,-20),(27,14,18,2,40),(41,8,13,10,-30),(55,5,9,4,20),(66,12,16,12,-40),(78,7,12,6,25),(88,16,20,1,-25),(94,6,10,9,15),(35,9,15,14,35)]) + '</div>'
bh = bh.replace('<div class="rgb" aria-hidden="true"><i></i><i></i><i></i></div>', bubbles)
bh = bh.replace('<span class="lbl">progress</span>', '<span class="lbl">score</span>')
bh = bh.replace('<small>Emoji: Microsoft Fluent Emoji (MIT license)</small>', '<small>Emoji: Microsoft Fluent Emoji (MIT license). Photos: Wikimedia Commons — credits under each photo.</small>')
assert 'class="bubbles"' in bh
head = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>'''+A.title+'''</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?'''+A.fonts+'''&display=swap" rel="stylesheet">
<!-- LESSON TEMPLATE: edit only the LESSON object. Emoji names → assets/emoji/<name>.png -->
<style>
'''
t = head + open(S + "/base.css").read() + open(A.theme).read() + "</style>\n</head>\n" + bh + open(A.lesson).read() + "</script>\n" + e
open(A.out, "w").write(t)
print("ok", len(t))
