
/* ---------- pack the suitcase: read the trip plans, drag the right thing into each pocket, then say it ---------- */
RENDER.pack = (sec, s, body) => {
  const v = s.v || (s.v = {}); s.said = s.said || {}; s.ok = s.ok || {};
  const B = Board(body, v); const n = sec.plans.length;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const ico = name => `<img class="pk-ico" alt="" src="assets/emoji/${name}.png">`;

  /* items on the shelf */
  const items = sec.plans.map((p, i) => ({ id: "c" + i, item: p.item, label: p.label }))
    .concat((sec.extra || []).map((x, k) => ({ id: "x" + k, item: x.item, label: x.label })));
  shuffle(items, LESSON.id + sec.title).forEach(o => B.chip(o.id, ico(o.item) + "<span>" + o.label + "</span>", o.item));
  B.bank.classList.add("pk-shelf");

  /* trip note (plans) */
  const note = h("div", { class: "pk-note" }, h("div", { class: "pk-note-head", html: sec.noteTitle || "Trip plans" }));
  sec.plans.forEach((p, i) => note.append(h("div", { class: "pk-plan" }, h("b", { class: "pk-n" }, String(i + 1)), h("span", { class: "pk-pi", html: ico(p.icon) }), h("span", { html: p.text }))));

  /* suitcase with numbered pockets */
  const lid = h("div", { class: "pk-lid" }, h("span", { class: "pk-tag", html: sec.tag || "✈ WEEKEND TRIP" }));
  const box = h("div", { class: "pk-box" });
  const pockets = sec.plans.map((p, i) => {
    const pk = h("div", { class: "pk-pocket", role: "button", "aria-label": "pocket " + (i + 1) });
    pk.dataset.n = i + 1;
    pk.append(h("span", { class: "pk-hint", html: ico(p.icon) }));
    B.register(pk, pk, "p" + i, true); box.append(pk); return pk;
  });
  const suitcase = h("div", { class: "pk-case" }, h("div", { class: "pk-handle" }), lid, box);
  body.append(B.bank, h("div", { class: "pk-wrap" }, note, suitcase));

  /* say it */
  const say = h("div", { class: "lbl-say" });
  say.append(h("div", { class: "say-head", html: sec.sayTitle || "🎤 Now say it" }),
    h("p", { class: "say-tip", html: (sec.sayTip || "When a pocket is right, its line opens. Press 🎤 and say the full sentence.") + (SR ? " If the mic can’t hear you, say it to your teacher — she presses ✓." : " <b>This browser can’t listen — say it to your teacher and press ✓.</b>") }));
  const rows = sec.plans.map((p, i) => {
    const msg = h("div", { class: "say-msg" }), sent = h("div", { class: "say-sent" });
    const mic = h("button", { class: "btn say-mic", type: "button" }, SR ? "🎤 Say it" : "✓ Said it");
    const ok = h("button", { class: "btn btn-soft say-ok", type: "button", title: "Your teacher heard it" }, "✓ Teacher OK");
    const hear = h("button", { class: "btn say-hear", type: "button", hidden: true, title: "Listen" }, "🔊");
    const row = h("div", { class: "say-row" }, h("b", { class: "say-n" }, String(i + 1)),
      h("div", { class: "say-main" }, h("div", { class: "say-who", html: p.cue }), sent, msg), h("div", { class: "say-btns" }, mic, ok, hear));
    const done = () => { s.said[i] = true; persist(); paint(); recheck(); };
    mic.addEventListener("click", () => {
      if (!s.ok[i] || s.said[i]) return;
      if (!SR){ done(); return; }
      const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5; let got = false;
      mic.classList.add("rec"); mic.textContent = "● listening…"; msg.textContent = "";
      rec.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(r => r.transcript);
        if (alts.some(t => heard(t, p))) done(); else msg.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
      rec.onerror = e => { msg.textContent = /not-allowed/.test(e.error) ? "Allow the microphone (🔒 next to the address) — or say it to your teacher." : "I didn’t hear you — try again."; };
      rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say it"; if (!got && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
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
    const x = " " + norm(String(t).replace(/\bgonna\b/gi, "going to").replace(/['’]s\b/gi, " is").replace(/['’]re\b/gi, " are")) + " ";
    return p.must.every(m => x.includes(" " + norm(m) + " ") || x.includes(" " + norm(m) + "s "));
  }
  function speak(t){
    try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9;
      const vs = speechSynthesis.getVoices().filter(vo => /en-US/i.test(vo.lang)); if (vs.length) u.voice = vs[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {}
  }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function paintAll(){ rows.forEach(r => r.paint()); }
  B.restore(); paintAll();
  body.addEventListener("input", () => { sec.plans.forEach((p, i) => { if (!pockets[i].classList.contains("ok")) delete s.ok[i]; }); persist(); paintAll(); });
  return {
    total: n * 2,
    check(){
      const drag = pockets.map((pk, i) => {
        const c = pk.querySelector(".chip"); if (!c){ pk.classList.remove("ok", "bad"); delete s.ok[i]; return null; }
        const good = c.dataset.value === sec.plans[i].item; pk.classList.toggle("ok", good); pk.classList.toggle("bad", !good);
        if (good) s.ok[i] = true; else delete s.ok[i]; return good;
      });
      paintAll();
      return drag.concat(sec.plans.map((p, i) => s.said[i] ? true : null));
    },
    reveal(){ B.resetAll(); sec.plans.forEach((p, i) => B.place(B.chips["c" + i], "p" + i)); },
    reset(){ B.resetAll(); s.said = {}; s.ok = {}; persist(); paintAll(); }
  };
};
LABEL.pack = "suitcase game";
