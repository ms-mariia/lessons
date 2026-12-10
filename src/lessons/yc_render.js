
/* ---------- city rules: traffic-light answers on a street, then say the rule ---------- */
RENDER.cityrules = (sec, s, body) => {
  s.res = s.res || {}; s.ok = s.ok || {}; s.said = s.said || {}; if (s.cur == null) s.cur = 0;
  const n = sec.spots.length, VW = sec.vw || 1000, VH = sec.vh || 620;
  const KINDS = { must: { cls: "go", label: "must / have to" }, mustnt: { cls: "stop", label: "mustn’t" }, dont: { cls: "maybe", label: "don’t have to" } };
  const stage = h("div", { class: "cr-stage" }); stage.innerHTML = sec.art;
  const pins = sec.spots.map((p, i) => {
    const b = h("button", { class: "cr-pin", type: "button", style: `left:${p.x / VW * 100}%;top:${p.y / VH * 100}%`, "aria-label": "stop " + (i + 1) + " " + p.place }, String(i + 1));
    b.addEventListener("click", () => { s.cur = i; persist(); paint(); });
    stage.append(b); return b;
  });
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const head = h("div", { class: "cr-head" }), q = h("div", { class: "cr-q" }), fb = h("div", { class: "cr-fb" });
  const lights = h("div", { class: "cr-lights" });
  const btns = Object.keys(KINDS).map(k => {
    const b = h("button", { class: "cr-light " + KINDS[k].cls, type: "button" }, h("i"), h("span", {}, KINDS[k].label));
    b.addEventListener("click", () => answer(k, b)); lights.append(b); return b;
  });
  const sayBox = h("div", { class: "cr-say" });
  const sayTxt = h("div", { class: "cr-saytxt" }), msg = h("div", { class: "cr-msg" });
  const mic = h("button", { class: "btn cr-mic", type: "button" }, SR ? "🎤 Say the rule" : "✓ Said it");
  const tok = h("button", { class: "btn btn-soft cr-ok", type: "button" }, "✓ Teacher OK");
  const hear = h("button", { class: "btn cr-hear", type: "button", title: "Listen" }, "🔊");
  const next = h("button", { class: "btn cr-next", type: "button" }, "Next stop →");
  sayBox.append(sayTxt, h("div", { class: "cr-btns" }, mic, tok, hear, next), msg);
  const tally = h("div", { class: "cr-tally" });
  const panel = h("div", { class: "cr-panel" }, head, q, lights, fb, sayBox, tally);
  body.append(h("div", { class: "cr-wrap" }, stage, panel));

  function answer(k, b){
    const i = s.cur, p = sec.spots[i]; if (s.ok[i]) return;
    const good = k === p.answer;
    if (s.res[i] == null) s.res[i] = good;
    if (good){ s.ok[i] = true; fb.innerHTML = "✓ Right! Now say the rule out loud."; fb.className = "cr-fb good"; }
    else { fb.innerHTML = "Not quite — look at the picture again."; fb.className = "cr-fb bad"; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); }
    persist(); paint(); recheck();
  }
  function done(){ s.said[s.cur] = true; persist(); paint(); recheck(); }
  mic.addEventListener("click", () => {
    const i = s.cur, p = sec.spots[i]; if (!s.ok[i] || s.said[i]) return;
    if (!SR){ done(); return; }
    const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5;
    mic.classList.add("rec"); mic.textContent = "● listening…"; msg.textContent = ""; let got = false;
    rec.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(r => r.transcript);
      if (alts.some(t => heard(t, p))) done(); else msg.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
    rec.onerror = e => { msg.textContent = /not-allowed/.test(e.error) ? "Allow the microphone (🔒 next to the address) — or say it to your teacher." : "I didn’t hear you — try again."; };
    rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say the rule"; if (!got && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
    try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
  });
  tok.addEventListener("click", () => { if (s.ok[s.cur]) done(); });
  hear.addEventListener("click", () => speak(sec.spots[s.cur].say));
  next.addEventListener("click", () => {
    for (let k = 1; k <= n; k++){ const j = (s.cur + k) % n; if (!s.ok[j] || !s.said[j]){ s.cur = j; break; } }
    fb.textContent = ""; fb.className = "cr-fb"; persist(); paint();
  });
  function heard(t, p){
    const x = " " + norm(String(t).replace(/['’]s\b/gi, " is")) + " ";
    return p.keys.some(k => x.includes(" " + norm(k) + " "));
  }
  function speak(t){
    try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9;
      const vs = speechSynthesis.getVoices().filter(v => /en-US/i.test(v.lang)); if (vs.length) u.voice = vs[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {}
  }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function paint(){
    const i = s.cur, p = sec.spots[i];
    pins.forEach((b, j) => {
      b.classList.toggle("cur", j === i);
      Object.values(KINDS).forEach(K => b.classList.remove(K.cls));
      if (s.ok[j]) b.classList.add(KINDS[sec.spots[j].answer].cls);
      b.classList.toggle("said", !!s.said[j]);
    });
    head.innerHTML = `<b>Stop ${i + 1}</b> · ${p.place}`;
    q.innerHTML = p.q;
    btns.forEach(b => { b.disabled = !!s.ok[i]; b.classList.toggle("picked", !!s.ok[i] && b.classList.contains(KINDS[p.answer].cls)); });
    if (!s.ok[i] && fb.classList.contains("good")){ fb.textContent = ""; fb.className = "cr-fb"; }
    sayBox.hidden = !s.ok[i];
    mic.hidden = !!s.said[i]; tok.hidden = !!s.said[i] || !SR; hear.hidden = !s.said[i];
    sayTxt.innerHTML = s.said[i] ? "“" + p.say + "”" : "Say the full rule: <i>You … " + p.hint + ".</i>";
    sayTxt.classList.toggle("done", !!s.said[i]);
    const nOk = Object.keys(s.ok).length, nSaid = Object.keys(s.said).length;
    tally.innerHTML = `🚦 ${nOk}/${n} signs · 🎤 ${nSaid}/${n} rules said`;
  }
  paint();
  return {
    total: n * 2,
    check(){ paint(); return sec.spots.map((p, i) => s.res[i] == null ? null : s.res[i]).concat(sec.spots.map((p, i) => s.said[i] ? true : null)); },
    reveal(){ sec.spots.forEach((p, i) => { s.ok[i] = true; }); persist(); paint(); },
    reset(){ s.res = {}; s.ok = {}; s.said = {}; s.cur = 0; fb.textContent = ""; fb.className = "cr-fb"; persist(); paint(); }
  };
};
LABEL.cityrules = "street game";
