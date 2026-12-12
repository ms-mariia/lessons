
/* ---------- time capsule: drag each prediction to its moment on the timeline, then say it ---------- */
RENDER.capsule = (sec, s, body) => {
  const v = s.v || (s.v = {}); s.said = s.said || {}; s.ok = s.ok || {};
  const B = Board(body, v); const n = sec.items.length;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const line = h("ol", { class: "cap-line" });
  const stops = sec.items.map((it, i) => {
    const slot = h("div", { class: "cap-slot", role: "button", "aria-label": "capsule " + (i + 1) });
    B.register(slot, slot, "p" + i, true);
    const sent = h("div", { class: "cap-sent" }), msg = h("div", { class: "cap-msg" });
    const mic = h("button", { class: "btn cap-mic", type: "button" }, SR ? "🎤 Say it" : "✓ Said it");
    const ok = h("button", { class: "btn btn-soft cap-ok", type: "button", title: "Your teacher heard it" }, "✓ Teacher OK");
    const hear = h("button", { class: "btn cap-hear", type: "button", title: "Listen" }, "🔊");
    const say = h("div", { class: "cap-say" }, mic, ok, hear);
    const li = h("li", { class: "cap-stop" },
      h("div", { class: "cap-dot" }, h("span", {}, String(i + 1))),
      h("div", { class: "cap-box" },
        h("div", { class: "cap-when" }, h("b", {}, it.when), h("span", { html: it.note })),
        slot, say, sent, msg));
    line.append(li);
    function done(){ s.said[i] = true; persist(); paint(); recheck(); }
    mic.addEventListener("click", () => {
      if (!s.ok[i] || s.said[i]) return;
      if (!SR){ done(); return; }
      const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5;
      mic.classList.add("rec"); mic.textContent = "● listening…"; msg.textContent = "";
      rec.onresult = e => { const alts = Array.from(e.results[0]).map(r => r.transcript); if (alts.some(t => heard(t, it))) done(); else msg.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
      rec.onerror = () => { msg.textContent = "I didn’t hear you — try again, or say it to your teacher."; };
      rec.onend = () => { mic.classList.remove("rec"); mic.textContent = SR ? "🎤 Say it" : "✓ Said it"; };
      try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
    });
    ok.addEventListener("click", () => { if (s.ok[i]) done(); });
    hear.addEventListener("click", () => speak(it.say));
    function paint(){
      const open = !!s.ok[i] || !!s.said[i];
      li.classList.toggle("open", open); li.classList.toggle("said", !!s.said[i]);
      say.hidden = !open; mic.hidden = !!s.said[i]; ok.hidden = !!s.said[i] || !SR; hear.hidden = !s.said[i];
      sent.innerHTML = s.said[i] ? "📜 “" + it.say + "”" : "";
      if (!open) msg.textContent = "";
    }
    return { slot, paint };
  });
  const words = sec.items.map((it, i) => ({ id: "c" + i, w: it.answer }));
  (sec.extra || []).forEach((w, k) => words.push({ id: "x" + k, w }));
  shuffle(words, LESSON.id + sec.title).forEach(o => B.chip(o.id, o.w, o.w));
  const tally = h("div", { class: "cap-tally" });
  body.append(h("div", { class: "cap-bankhead" }, "🗂 Predictions — drag them to the timeline"), B.bank, line, tally);
  function heard(t, it){
    const x = " " + norm(String(t).replace(/['’]ll\b/gi, " will").replace(/['’]s\b/gi, " is").replace(/['’]ve\b/gi, " have")) + " ";
    return (it.keys || [it.key]).some(k => x.includes(" " + norm(k) + " "));
  }
  function speak(t){
    try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9;
      const vs = speechSynthesis.getVoices().filter(vo => /en-US/i.test(vo.lang)); if (vs.length) u.voice = vs[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {}
  }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function paintAll(){ stops.forEach(st => st.paint()); tally.textContent = "⏳ " + Object.keys(s.ok).length + "/" + n + " capsules sealed · 🎤 " + Object.keys(s.said).length + "/" + n + " said"; }
  B.restore(); paintAll();
  body.addEventListener("input", () => { stops.forEach((st, i) => { if (!st.slot.classList.contains("ok")) delete s.ok[i]; }); persist(); paintAll(); });
  return {
    total: n * 2,
    check(){
      const drag = stops.map((st, i) => {
        const c = st.slot.querySelector(".chip"); if (!c){ st.slot.classList.remove("ok", "bad"); delete s.ok[i]; return null; }
        const good = matches(c.dataset.value, [sec.items[i].answer]); st.slot.classList.toggle("ok", good); st.slot.classList.toggle("bad", !good);
        if (good) s.ok[i] = true; else delete s.ok[i]; return good;
      });
      paintAll();
      return drag.concat(sec.items.map((it, i) => s.said[i] ? true : null));
    },
    reveal(){ B.resetAll(); sec.items.forEach((it, i) => B.place(B.chips["c" + i], "p" + i)); },
    reset(){ B.resetAll(); s.said = {}; s.ok = {}; persist(); paintAll(); }
  };
};
LABEL.capsule = "time capsule";
