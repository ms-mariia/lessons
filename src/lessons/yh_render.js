
/* ---------- memory pairs (life stages) + say-it round ---------- */
RENDER.memory = (sec, s, body) => {
  const P = sec.pairs, n = P.length, SAY = sec.say || [];
  s.found = s.found || {}; s.said = s.said || {}; s.moves = s.moves || 0;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const cards = [];
  P.forEach((p, i) => { cards.push({ id: "a" + i, pair: i, txt: p.a, kind: "a" }); cards.push({ id: "b" + i, pair: i, txt: p.b, kind: "b" }); });
  const order = shuffle(cards.map((c, i) => i), LESSON.id + sec.title);
  const tally = h("div", { class: "mm-tally" });
  const grid = h("div", { class: "mm-grid" });
  const sayBox = h("div", { class: "mm-say" });
  body.append(tally, grid, sayBox);
  let open = [], busy = false;
  const els = {};
  order.forEach(ix => {
    const c = cards[ix];
    const el = h("button", { class: "mm-card mm-" + c.kind, type: "button", "aria-label": "card" },
      h("span", { class: "mm-in" }, h("span", { class: "mm-back" }, h("b", {}, "?")), h("span", { class: "mm-face" }, c.txt)));
    el.addEventListener("click", () => flip(c, el));
    els[c.id] = el; grid.append(el);
  });
  function paintCards(){
    cards.forEach(c => { const el = els[c.id]; const f = !!s.found[c.pair]; el.classList.toggle("found", f); if (f) el.classList.add("up"); });
  }
  function paintTally(){
    const f = Object.keys(s.found).length, sd = Object.keys(s.said).length;
    tally.innerHTML = `🃏 pairs <b>${f}</b>/${n} · moves <b>${s.moves}</b>` + (SAY.length ? ` · 🎤 said <b>${sd}</b>/${SAY.length}` : "");
  }
  function flip(c, el){
    if (busy || s.found[c.pair] || el.classList.contains("up")) return;
    el.classList.add("up"); open.push({ c, el });
    if (open.length < 2) return;
    s.moves++; const [x, y] = open; open = [];
    if (x.c.pair === y.c.pair){
      s.found[x.c.pair] = true; persist();
      [x.el, y.el].forEach(e => { e.classList.add("found", "pop"); });
      paintTally(); paintSay(); recheck();
    } else {
      busy = true; persist(); paintTally();
      [x.el, y.el].forEach(e => e.classList.add("miss"));
      setTimeout(() => { [x.el, y.el].forEach(e => e.classList.remove("up", "miss")); busy = false; }, 1000);
    }
  }
  function speak(t){ try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9; const vs = speechSynthesis.getVoices().filter(v => /en-US/i.test(v.lang)); if (vs.length) u.voice = vs[0]; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function heard(t, it){ const x = " " + norm(String(t).replace(/['’]s\b/gi, " is")) + " "; return it.keys.some(k => x.includes(" " + norm(k) + " ")); }
  function paintSay(){
    sayBox.innerHTML = "";
    if (!SAY.length) return;
    const all = Object.keys(s.found).length === n;
    sayBox.append(h("div", { class: "say-head", html: sec.sayTitle || "🎤 Now say it" }),
      h("p", { class: "say-tip", html: all ? (sec.sayTip || "Look at then → now and say the full sentence with <b>used to</b>.") + (SR ? " If the mic can’t hear you, say it to your teacher — she presses ✓." : " <b>This browser can’t listen — say it to your teacher and press ✓.</b>") : "🔒 Find all the pairs first — then this round opens." }));
    SAY.forEach((it, i) => {
      const done = !!s.said[i];
      const msg = h("div", { class: "say-msg" });
      const mic = h("button", { class: "btn say-mic", type: "button", hidden: done }, SR ? "🎤 Say it" : "✓ Said it");
      const ok = h("button", { class: "btn btn-soft say-ok", type: "button", hidden: done || !SR }, "✓ Teacher OK");
      const hear = h("button", { class: "btn say-hear", type: "button", hidden: !done }, "🔊");
      mic.disabled = !all;
      ok.disabled = !all;
      const row = h("div", { class: "say-row mm-row" + (all ? "" : " locked") + (done ? " said" : "") },
        h("b", { class: "say-n" }, String(i + 1)),
        h("div", { class: "say-main" },
          h("div", { class: "mm-tn", html: `<span class="mm-ic">${it.icon}</span> <b>${it.who}</b> · <span class="mm-then">then: ${it.then}</span> → <span class="mm-now">now: ${it.now}</span>` }),
          done ? h("div", { class: "say-sent" }, "“" + it.model + "”") : "", msg),
        h("div", { class: "say-btns" }, mic, ok, hear));
      const said = () => { s.said[i] = true; persist(); paintTally(); paintSay(); recheck(); };
      mic.addEventListener("click", () => {
        if (!all || done) return;
        if (!SR){ said(); return; }
        const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5;
        mic.classList.add("rec"); mic.textContent = "● listening…"; msg.textContent = ""; let got = false;
        rec.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(r => r.transcript); if (alts.some(t => heard(t, it))) said(); else msg.innerHTML = "I heard: “" + alts[0] + "” — try again with <b>used to</b> 🙂"; };
        rec.onerror = e => { msg.textContent = e.error === "not-allowed" || e.error === "service-not-allowed" ? "Allow the microphone (🔒 next to the address) — or say it to your teacher." : "I didn’t hear you — try again."; };
        rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say it"; if (!got && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
        try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
      });
      ok.addEventListener("click", () => { if (all) said(); });
      hear.addEventListener("click", () => speak(it.model));
      sayBox.append(row);
    });
  }
  paintCards(); paintTally(); paintSay();
  return {
    total: n + SAY.length,
    check(){ return P.map((p, i) => s.found[i] ? true : null).concat(SAY.map((x, i) => s.said[i] ? true : null)); },
    reveal(){ cards.forEach(c => els[c.id].classList.add("up", "shown")); },
    reset(){ s.found = {}; s.said = {}; s.moves = 0; open = []; busy = false; persist(); cards.forEach(c => els[c.id].classList.remove("up", "found", "shown", "pop", "miss")); paintTally(); paintSay(); }
  };
};
LABEL.memory = "memory game";
