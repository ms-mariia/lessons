
/* ---------- label the picture + say it (drag labels onto a drawing, then speak) ---------- */
RENDER.label = (sec, s, body) => {
  const v = s.v || (s.v = {}); s.said = s.said || {}; s.ok = s.ok || {};
  const B = Board(body, v); const n = sec.pins.length;
  const VW = sec.vw || 1000, VH = sec.vh || 760;
  const stage = h("div", { class: "lbl-stage" }); stage.innerHTML = sec.art;
  const svg = stage.querySelector("svg"); const NS = "http://www.w3.org/2000/svg";
  const slots = sec.pins.map((p, i) => {
    if (svg && p.tx != null){
      const ln = document.createElementNS(NS, "line");
      [["x1", p.x], ["y1", p.y], ["x2", p.tx], ["y2", p.ty]].forEach(([k, val]) => ln.setAttribute(k, val));
      ln.setAttribute("class", "lbl-lead"); svg.append(ln);
      const dot = document.createElementNS(NS, "circle");
      dot.setAttribute("cx", p.tx); dot.setAttribute("cy", p.ty); dot.setAttribute("r", 4.5); dot.setAttribute("class", "lbl-dot"); svg.append(dot);
    }
    const slot = h("div", { class: "lbl-slot", role: "button", "aria-label": "label " + (i + 1), style: `left:${p.x / VW * 100}%;top:${p.y / VH * 100}%` });
    slot.dataset.n = i + 1;
    B.register(slot, slot, "p" + i, true); stage.append(slot); return slot;
  });
  const words = sec.pins.map((p, i) => ({ id: "c" + i, w: p.answer }));
  (sec.extra || []).forEach((w, k) => words.push({ id: "x" + k, w }));
  shuffle(words, LESSON.id + sec.title).forEach(o => B.chip(o.id, o.w, o.w));
  body.append(B.bank, stage);

  /* ---- say it ---- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const say = h("div", { class: "lbl-say" });
  say.append(h("div", { class: "say-head", html: sec.sayTitle || "🎤 Now say it" }),
    h("p", { class: "say-tip", html: (sec.sayTip || "When a label is right, its line opens. Press the mic and say the full sentence.") + (SR ? " If the mic can’t hear you, say it to your teacher — she presses ✓." : " <b>This browser can’t listen — say it to your teacher and press ✓.</b>") }));
  const rows = sec.pins.map((p, i) => {
    const msg = h("div", { class: "say-msg" });
    const sent = h("div", { class: "say-sent" });
    const mic = h("button", { class: "btn say-mic", type: "button", title: "Press and speak" }, SR ? "🎤 Say it" : "✓ Said it");
    const ok = h("button", { class: "btn btn-soft say-ok", type: "button", title: "Your teacher heard it" }, "✓ Teacher OK");
    const hear = h("button", { class: "btn say-hear", type: "button", hidden: true, title: "Listen" }, "🔊");
    const row = h("div", { class: "say-row" }, h("b", { class: "say-n" }, String(i + 1)),
      h("div", { class: "say-main" }, h("div", { class: "say-who", html: p.who + " <i>…</i>" }), sent, msg), h("div", { class: "say-btns" }, mic, ok, hear));
    function done(){ s.said[i] = true; persist(); paint(); recheck(); }
    mic.addEventListener("click", () => {
      if (!s.ok[i] || s.said[i]) return;
      if (!SR){ done(); return; }
      const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5;
      mic.classList.add("rec"); mic.textContent = "● listening…"; msg.textContent = "";
      let got = false;
      rec.onresult = e => {
        got = true;
        const alts = Array.from(e.results[0]).map(r => r.transcript);
        if (alts.some(t => heard(t, p))) done();
        else msg.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂";
      };
      rec.onerror = e => { msg.textContent = e.error === "not-allowed" || e.error === "service-not-allowed" ? "Allow the microphone (🔒 next to the address) — or say it to your teacher." : "I didn’t hear you — try again."; };
      rec.onend = () => { mic.classList.remove("rec"); mic.textContent = SR ? "🎤 Say it" : "✓ Said it"; if (!got && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
      try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
    });
    ok.addEventListener("click", () => { if (s.ok[i]) done(); });
    hear.addEventListener("click", () => speak(p.say));
    say.append(row);
    function paint(){
      const open = !!s.ok[i] || !!s.said[i];
      row.classList.toggle("locked", !open); row.classList.toggle("said", !!s.said[i]);
      mic.disabled = !open || !!s.said[i]; mic.hidden = !!s.said[i];
      ok.hidden = !open || !!s.said[i] || !SR;
      if (s.said[i]){ hear.hidden = false; sent.innerHTML = "“" + p.say + "”"; msg.textContent = ""; }
      else { hear.hidden = true; sent.textContent = ""; if (!open) msg.textContent = ""; }
    }
    return { paint };
  });
  body.append(say);
  function heard(t, p){
    const x = " " + norm(String(t).replace(/['’]s\b/gi, " is")) + " ";
    return (p.keys || [p.key]).some(k => x.includes(" " + norm(k) + " "));
  }
  function speak(t){
    try {
      const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9;
      const vs = speechSynthesis.getVoices().filter(vo => /en-US/i.test(vo.lang)); if (vs.length) u.voice = vs[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (_) {}
  }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function paintAll(){ rows.forEach(r => r.paint()); }
  B.restore(); paintAll();
  body.addEventListener("input", () => { sec.pins.forEach((p, i) => { if (!slots[i].classList.contains("ok")) delete s.ok[i]; }); persist(); paintAll(); });
  return {
    total: n * 2,
    check(){
      const drag = slots.map((slot, i) => {
        const c = slot.querySelector(".chip"); if (!c){ slot.classList.remove("ok", "bad"); delete s.ok[i]; return null; }
        const good = matches(c.dataset.value, [sec.pins[i].answer]); slot.classList.toggle("ok", good); slot.classList.toggle("bad", !good);
        if (good) s.ok[i] = true; else delete s.ok[i]; return good;
      });
      paintAll();
      return drag.concat(sec.pins.map((p, i) => s.said[i] ? true : null));
    },
    reveal(){ B.resetAll(); sec.pins.forEach((p, i) => B.place(B.chips["c" + i], "p" + i)); },
    reset(){ B.resetAll(); s.said = {}; s.ok = {}; persist(); paintAll(); }
  };
};
LABEL.label = "picture game";
