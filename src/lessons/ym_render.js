
/* ---------- clinic shift: treat patients one by one, then say the advice ---------- */
RENDER.clinic = (sec, s, body) => {
  s.res = s.res || {}; s.said = s.said || {}; s.tried = s.tried || {};
  const P = sec.patients, n = P.length;
  if (s.cur == null) s.cur = 0;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const queue = h("div", { class: "cl-queue" });
  const room = h("div", { class: "cl-room" });
  const cab = h("div", { class: "cl-cab" });
  const tally = h("div", { class: "cl-tally" });
  body.append(h("div", { class: "cl-wrap" }, h("div", { class: "cl-left" }, h("div", { class: "cl-lbl" }, "Waiting room"), queue, room), h("div", { class: "cl-right" }, h("div", { class: "cl-lbl" }, "Medicine cabinet"), cab, tally)));
  const avatar = (p, mood) => {
    const a = h("div", { class: "cl-av " + (mood || "") }); a.style.setProperty("--c", p.color || "#13A08A");
    a.append(h("i", { class: "e l" }), h("i", { class: "e r" }), h("i", { class: "m" })); return a;
  };
  function norm2(t){ return " " + norm(String(t).replace(/['’]s\b/gi, " is")) + " "; }
  function speak(t){ try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9; const vs = speechSynthesis.getVoices().filter(v => /en-US/i.test(v.lang)); if (vs.length) u.voice = vs[0]; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  const tiles = sec.cabinet.map(c => {
    const t = h("button", { class: "cl-tile", type: "button" }, h("span", { class: "ic" }, c.icon || "💊"), h("span", {}, c.label));
    t.addEventListener("click", () => give(c.id, t)); cab.append(t); return t;
  });
  function give(id, tile){
    const i = s.cur; if (i >= n) return;
    const p = P[i];
    if (s.res[i] === true || s.res[i] === "late") return;
    if (id === p.cure){ s.res[i] = s.tried[i] ? "late" : true; persist(); paint(); }
    else { s.tried[i] = true; persist(); tile.classList.add("no"); setTimeout(() => tile.classList.remove("no"), 600); const b = room.querySelector(".cl-bub"); if (b){ b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); } const hint = room.querySelector(".cl-hint"); if (hint) hint.textContent = p.no || "Hmm… that won’t help. Try something else."; }
  }
  function paint(){
    queue.innerHTML = "";
    P.forEach((p, i) => { const cured = s.res[i] === true || s.res[i] === "late"; const a = avatar(p, (i < s.cur ? "done " : i === s.cur ? "now " : "") + (cured ? "happy" : "sad")); a.title = p.name; queue.append(a); });
    room.innerHTML = "";
    const done = P.filter((p, i) => s.said[i]).length, cured = P.filter((p, i) => s.res[i] === true || s.res[i] === "late").length;
    tally.innerHTML = `<b>${cured}</b>/${n} treated · <b>${done}</b>/${n} advice said`;
    if (s.cur >= n){
      room.append(h("div", { class: "cl-end" }, h("b", {}, "Shift over! 🎉"), h("span", { html: "Press <b>Check</b> to see your score." })));
      tiles.forEach(t => t.disabled = true); return;
    }
    tiles.forEach(t => t.disabled = false);
    const i = s.cur, p = P[i], ok = s.res[i] === true || s.res[i] === "late";
    const card = h("div", { class: "cl-card" + (ok ? " ok" : "") });
    card.append(h("div", { class: "cl-who" }, avatar(p, ok ? "happy" : "sad"), h("div", {}, h("b", {}, p.name), h("small", {}, `Patient ${i + 1} of ${n}`))),
      h("div", { class: "cl-bub", html: "“" + p.problem + "”" }));
    if (!ok){ card.append(h("div", { class: "cl-hint" }, "What should " + p.name + " do? Pick from the cabinet.")); }
    else {
      const msg = h("div", { class: "say-msg" });
      const mic = h("button", { class: "btn say-mic", type: "button" }, SR ? "🎤 Say your advice" : "✓ Said it");
      const tok = h("button", { class: "btn btn-soft", type: "button", hidden: !SR }, "✓ Teacher OK");
      const hear = h("button", { class: "btn", type: "button", hidden: !s.said[i] }, "🔊");
      const next = h("button", { class: "btn cl-next", type: "button", disabled: !s.said[i] }, i === n - 1 ? "Finish shift ✓" : "Next patient →");
      const model = h("div", { class: "cl-model" }, s.said[i] ? "“" + p.say + "”" : "");
      const said = () => { s.said[i] = true; persist(); model.textContent = "“" + p.say + "”"; hear.hidden = false; mic.hidden = true; tok.hidden = true; next.disabled = false; msg.textContent = ""; paintTally(); recheck(); };
      if (s.said[i]){ mic.hidden = true; tok.hidden = true; }
      mic.addEventListener("click", () => {
        if (!SR){ said(); return; }
        const rec = new SR(); rec.lang = "en-US"; rec.maxAlternatives = 5; rec.interimResults = false;
        mic.classList.add("rec"); mic.textContent = "● listening…"; let got = false;
        rec.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(r => r.transcript); if (alts.some(t => (p.keys || []).some(k => norm2(t).includes(" " + norm(k) + " ")))) said(); else msg.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
        rec.onerror = () => { msg.textContent = "The mic didn’t hear you — try again or say it to your teacher."; };
        rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say your advice"; if (!got && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
        try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
      });
      tok.addEventListener("click", said);
      hear.addEventListener("click", () => speak(p.say));
      next.addEventListener("click", () => { s.cur = i + 1; persist(); paint(); });
      card.append(h("div", { class: "cl-good" }, "✓ Good choice! Now give the advice out loud: ", h("i", {}, sec.frame || "You should …")), model, msg, h("div", { class: "cl-btns" }, mic, tok, hear, next));
    }
    room.append(card);
  }
  function paintTally(){ const done = P.filter((p, i) => s.said[i]).length, cured = P.filter((p, i) => s.res[i] === true || s.res[i] === "late").length; tally.innerHTML = `<b>${cured}</b>/${n} treated · <b>${done}</b>/${n} advice said`; }
  paint();
  return {
    total: n * 2,
    check(){ return P.map((p, i) => s.res[i] === true ? true : s.res[i] === "late" ? false : s.tried[i] ? false : null).concat(P.map((p, i) => s.said[i] ? true : null)); },
    reveal(){ room.querySelectorAll(".cl-hint").forEach(x => { const p = P[s.cur]; if (p) x.innerHTML = "✓ " + sec.cabinet.find(c => c.id === p.cure).label; }); },
    reset(){ s.res = {}; s.said = {}; s.tried = {}; s.cur = 0; persist(); paint(); }
  };
};
LABEL.clinic = "clinic game";
