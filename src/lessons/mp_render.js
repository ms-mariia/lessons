
/* ---------- blackout: flashlight over a dark building, build the sentence for each window, then say it ---------- */
RENDER.torch = (sec, s, body) => {
  s.v = s.v || {}; s.res = s.res || {}; s.said = s.said || {}; if (s.sel == null) s.sel = 0;
  const n = sec.windows.length, VW = sec.vw || 800, VH = sec.vh || 660;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const tilesOf = sec.windows.map((w, i) => shuffle(w.tiles.concat(w.extra || []), LESSON.id + sec.title + i));
  const answerOf = w => w.tiles.join(" ");

  /* stage */
  const stage = h("div", { class: "tr-stage" }); stage.innerHTML = sec.art;
  const dark = h("div", { class: "tr-dark", "aria-hidden": "true" });
  const lights = h("button", { class: "btn btn-soft tr-lights", type: "button", title: "Teacher: lights on / off" }, "💡 Lights on");
  stage.append(dark);
  const hots = sec.windows.map((w, i) => {
    const b = h("button", { class: "tr-win", type: "button", "aria-label": "Window " + (i + 1) + ": " + w.who,
      style: `left:${w.x / VW * 100}%;top:${w.y / VH * 100}%;width:${w.w / VW * 100}%;height:${w.h / VH * 100}%` });
    b.append(h("b", { class: "tr-num" }, String(i + 1)));
    b.addEventListener("click", () => select(i)); stage.append(b); return b;
  });
  const setTorch = (x, y) => { stage.style.setProperty("--x", x + "px"); stage.style.setProperty("--y", y + "px"); };
  setTorch(-300, -300);
  stage.addEventListener("pointermove", e => { const r = stage.getBoundingClientRect(); setTorch(e.clientX - r.left, e.clientY - r.top); });
  stage.addEventListener("pointerdown", e => { const r = stage.getBoundingClientRect(); setTorch(e.clientX - r.left, e.clientY - r.top); });
  stage.addEventListener("pointerleave", () => setTorch(-300, -300));
  lights.addEventListener("click", () => { s.lights = !stage.classList.contains("lights"); if (!s.lights && sec.windows.every((w, i) => solved(i))) s.lights = false; persist(); paintStage(); });

  /* case list + panel */
  const chipsRow = h("div", { class: "tr-cases" });
  const caseBtns = sec.windows.map((w, i) => { const b = h("button", { class: "tr-case", type: "button" }, h("b", {}, String(i + 1)), h("span", {}, w.who)); b.addEventListener("click", () => select(i)); chipsRow.append(b); return b; });
  const prog = h("div", { class: "tr-prog" });
  const panel = h("div", { class: "tr-panel" });
  body.append(h("div", { class: "tr-top" }, h("p", { class: "tr-tip", html: sec.tip || "Move the mouse over the building — it’s your flashlight. Click a window to open the case." }), lights), stage, prog, chipsRow, panel);

  function select(i){ s.sel = i; persist(); paintStage(); paintPanel(); }
  function solved(i){ return s.res[i] === true; }
  function paintStage(){
    const lit = !!s.lights || sec.windows.every((w, i) => solved(i));
    stage.classList.toggle("lights", lit);
    lights.textContent = lit ? "🔦 Lights off" : "💡 Lights on";
    hots.forEach((b, i) => { b.classList.toggle("sel", s.sel === i); b.classList.toggle("done", solved(i)); });
    caseBtns.forEach((b, i) => { b.classList.toggle("sel", s.sel === i); b.classList.toggle("done", solved(i)); b.classList.toggle("said", !!s.said[i]); b.classList.toggle("bad", s.res[i] === false); });
    const ok = sec.windows.filter((w, i) => solved(i)).length, sd = sec.windows.filter((w, i) => s.said[i]).length;
    prog.innerHTML = `🔎 Cases solved: <b>${ok}/${n}</b> · 🎤 said: <b>${sd}/${n}</b>`;
  }
  function paintPanel(){
    const i = s.sel, w = sec.windows[i]; panel.innerHTML = "";
    const placed = s.v[i] || (s.v[i] = []);
    const line = h("div", { class: "tr-line" + (solved(i) ? " ok" : s.res[i] === false && !placed.length ? "" : "") });
    const tray = h("div", { class: "tr-tray" });
    tilesOf[i].forEach((t, k) => {
      const used = placed.includes(k);
      const b = h("button", { class: "tr-tile" + (used ? " used" : ""), type: "button", disabled: used || solved(i) }, t);
      b.addEventListener("click", () => { placed.push(k); delete s.msg; persist(); paintPanel(); });
      tray.append(b);
    });
    placed.forEach((k, pos) => {
      const b = h("button", { class: "tr-tile in", type: "button", disabled: solved(i) }, tilesOf[i][k]);
      b.addEventListener("click", () => { placed.splice(pos, 1); persist(); paintPanel(); });
      line.append(b);
    });
    if (!placed.length) line.append(h("span", { class: "tr-ph" }, "Tap the words in the right order…"));
    const msg = h("div", { class: "tr-msg" });
    const chk = h("button", { class: "btn tr-chk", type: "button", disabled: solved(i) || !placed.length }, "✓ Check");
    const clr = h("button", { class: "btn btn-soft", type: "button", disabled: solved(i) || !placed.length }, "↺ Clear");
    chk.addEventListener("click", () => {
      const got = placed.map(k => tilesOf[i][k]).join(" ");
      if (norm(got) === norm(answerOf(w))){ s.res[i] = true; }
      else { if (s.res[i] !== true) s.res[i] = false; s.v[i] = []; s.msg = "Not quite — look again with your flashlight 🔦"; }
      persist(); paintStage(); paintPanel(); recheck();
    });
    clr.addEventListener("click", () => { s.v[i] = []; persist(); paintPanel(); });
    if (s.msg && !solved(i)){ msg.textContent = s.msg; delete s.msg; }
    const head = h("div", { class: "tr-head" }, h("b", { class: "tr-n" }, String(i + 1)), h("div", {}, h("div", { class: "tr-who" }, w.who), h("div", { class: "tr-q", html: w.q || sec.question })));
    panel.append(head);
    if (solved(i)){
      panel.append(h("div", { class: "tr-line ok" }, h("span", { class: "tr-done" }, "✓ " + answerOf(w) + ".")));
      /* say it */
      const sent = h("div", { class: "say-sent" }), msgEl = h("div", { class: "say-msg" });
      const mic = h("button", { class: "btn say-mic", type: "button" }, SR ? "🎤 Say it" : "✓ Said it");
      const ok = h("button", { class: "btn btn-soft say-ok", type: "button" }, "✓ Teacher OK");
      const hear = h("button", { class: "btn say-hear", type: "button", title: "Listen" }, "🔊");
      const done = () => { s.said[i] = true; persist(); paintStage(); paintPanel(); recheck(); };
      mic.addEventListener("click", () => {
        if (s.said[i]) return; if (!SR){ done(); return; }
        const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5; let got = false;
        mic.classList.add("rec"); mic.textContent = "● listening…"; msgEl.textContent = "";
        rec.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(r => r.transcript);
          if (alts.some(t => heard(t, w))) done(); else msgEl.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
        rec.onerror = e => { msgEl.textContent = /not-allowed/.test(e.error) ? "Allow the microphone (🔒 next to the address) — or say it to your teacher." : "I didn’t hear you — try again."; };
        rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say it"; if (!got && !msgEl.textContent) msgEl.textContent = "I didn’t hear you — try again."; };
        try { rec.start(); } catch (_) { msgEl.textContent = "The mic doesn’t work here — say it to your teacher."; }
      });
      ok.addEventListener("click", done);
      hear.addEventListener("click", () => speak(w.say || answerOf(w) + "."));
      if (s.said[i]){ mic.hidden = true; ok.hidden = true; sent.innerHTML = "“" + (w.say || answerOf(w)) + "” 🎉"; }
      else if (!SR) ok.hidden = true;
      panel.append(h("div", { class: "say-row tr-say" + (s.said[i] ? " said" : "") }, h("b", { class: "say-n" }, "🎤"),
        h("div", { class: "say-main" }, h("div", { class: "say-who", html: sec.sayPrompt || "Now say it with <b>when the lights went out</b>." }), sent, msgEl), h("div", { class: "say-btns" }, mic, ok, hear)));
      const next = sec.windows.findIndex((x, j) => !solved(j));
      if (next >= 0){ const nb = h("button", { class: "btn btn-soft tr-next", type: "button" }, "Next case → " + (next + 1)); nb.addEventListener("click", () => select(next)); panel.append(nb); }
    } else {
      panel.append(line, tray, h("div", { class: "tr-btns" }, chk, clr), msg);
    }
  }
  function heard(t, w){ const x = " " + norm(String(t).replace(/['’]s\b/gi, " is")) + " "; return (w.keys || [w.key]).some(k => x.includes(" " + norm(k) + " ")); }
  function speak(t){ try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  paintStage(); paintPanel();
  return {
    total: n * 2,
    check(){
      paintStage();
      return sec.windows.map((w, i) => s.res[i] === true ? true : s.res[i] === false ? false : null)
        .concat(sec.windows.map((w, i) => s.said[i] ? true : null));
    },
    reveal(){ sec.windows.forEach((w, i) => { s.v[i] = w.tiles.map(t => tilesOf[i].indexOf(t)); }); s.lights = true; persist(); paintStage(); paintPanel(); },
    reset(){ s.v = {}; s.res = {}; s.said = {}; s.sel = 0; s.lights = false; persist(); paintStage(); paintPanel(); }
  };
};
LABEL.torch = "flashlight game";
