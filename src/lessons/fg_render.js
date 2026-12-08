
/* ---------- planner: listen to a voice message, drag plans into days, then say them ---------- */
RENDER.planner = (sec, s, body) => {
  const v = s.v || (s.v = {}); s.said = s.said || {}; s.ok = s.ok || {};
  const B = Board(body, v);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const notes = sec.notes; const planned = notes.filter(n => n.day != null).sort((a, b) => a.day - b.day);

  /* voice message */
  const txt = h("div", { class: "pl-text", hidden: true, html: sec.audioHTML || sec.audio });
  const play = h("button", { class: "pl-play", type: "button", "aria-label": "Play the voice message" }, "▶");
  const wave = h("div", { class: "pl-wave", "aria-hidden": "true" }); for (let i = 0; i < 26; i++) wave.append(h("i", { style: `height:${6 + Math.round(Math.abs(Math.sin(i * 1.7)) * 20)}px` }));
  const show = h("button", { class: "btn btn-soft pl-show", type: "button" }, "📝 Show the text");
  const who = h("div", { class: "pl-who" }); who.append(emo(sec.avatar || "speech"), h("b", {}, sec.from || "Voice message"), h("small", {}, sec.time || "0:35"));
  const msg = h("div", { class: "pl-msg" }, who, h("div", { class: "pl-bubble" }, play, wave), show, txt);
  let speaking = false;
  play.addEventListener("click", () => {
    try {
      if (speaking){ speechSynthesis.cancel(); return; }
      const u = new SpeechSynthesisUtterance(sec.audio); u.lang = "en-US"; u.rate = .92;
      const vs = speechSynthesis.getVoices().filter(vo => /en-US/i.test(vo.lang)); if (vs.length) u.voice = vs.find(vo => /female|samantha|zira|aria|jenny/i.test(vo.name)) || vs[0];
      u.onstart = () => { speaking = true; play.textContent = "■"; msg.classList.add("playing"); };
      u.onend = u.onerror = () => { speaking = false; play.textContent = "▶"; msg.classList.remove("playing"); };
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (_) { txt.hidden = false; }
  });
  show.addEventListener("click", () => { txt.hidden = !txt.hidden; show.textContent = txt.hidden ? "📝 Show the text" : "🙈 Hide the text"; });

  /* week grid */
  const week = h("div", { class: "pl-week" });
  const slots = sec.days.map((d, i) => {
    const drop = h("div", { class: "pl-drop" });
    const col = h("div", { class: "pl-day" + (i >= 5 ? " wknd" : "") }, h("div", { class: "pl-dname" }, h("b", {}, d.slice(0, 3)), h("small", {}, d)), drop);
    B.register(col, drop, "d" + i, true); week.append(col); return col;
  });
  shuffle(notes.map((n, k) => ({ n, k })), LESSON.id + sec.title).forEach(({ n, k }) =>
    B.chip("n" + k, `<span class="pl-ico"><img src="assets/emoji/${n.icon}.png" alt=""></span><span class="pl-lab">${n.label}</span>`, n.label));
  B.bank.classList.add("pl-bank");
  body.append(msg, h("p", { class: "pl-tip", html: sec.bankTip || "Drag each sticky note to the right day. <b>Two notes are not in the message</b> — leave them here." }), B.bank, week);

  /* say it */
  const say = h("div", { class: "lbl-say" });
  say.append(h("div", { class: "say-head", html: sec.sayTitle || "🎤 Now say it" }),
    h("p", { class: "say-tip", html: (sec.sayTip || "A line opens when its day is right. Press 🎤 and say the whole sentence.") + (SR ? " If the mic can’t hear you, your teacher presses ✓." : " <b>This browser can’t listen — say it to your teacher and press ✓.</b>") }));
  const rows = planned.map(n => {
    const k = notes.indexOf(n);
    const msgEl = h("div", { class: "say-msg" }), sent = h("div", { class: "say-sent" });
    const mic = h("button", { class: "btn say-mic", type: "button" }, SR ? "🎤 Say it" : "✓ Said it");
    const ok = h("button", { class: "btn btn-soft say-ok", type: "button" }, "✓ Teacher OK");
    const hear = h("button", { class: "btn say-hear", type: "button", hidden: true, title: "Listen" }, "🔊");
    const row = h("div", { class: "say-row" }, h("b", { class: "say-n" }, sec.days[n.day].slice(0, 2)),
      h("div", { class: "say-main" }, h("div", { class: "say-who", html: (n.prompt || ("On " + sec.days[n.day] + ", she…")) }), sent, msgEl), h("div", { class: "say-btns" }, mic, ok, hear));
    const done = () => { s.said[k] = true; persist(); paint(); recheck(); };
    mic.addEventListener("click", () => {
      if (!s.ok[k] || s.said[k]) return;
      if (!SR){ done(); return; }
      const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5;
      mic.classList.add("rec"); mic.textContent = "● listening…"; msgEl.textContent = ""; let got = false;
      rec.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(r => r.transcript);
        if (alts.some(t => heard(t, n))) done(); else msgEl.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
      rec.onerror = e => { msgEl.textContent = /not-allowed/.test(e.error) ? "Allow the microphone (🔒 next to the address) — or say it to your teacher." : "I didn’t hear you — try again."; };
      rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say it"; if (!got && !msgEl.textContent) msgEl.textContent = "I didn’t hear you — try again."; };
      try { rec.start(); } catch (_) { msgEl.textContent = "The mic doesn’t work here — say it to your teacher."; }
    });
    ok.addEventListener("click", () => { if (s.ok[k]) done(); });
    hear.addEventListener("click", () => speak(n.say));
    say.append(row);
    function paint(){
      const open = !!s.ok[k] || !!s.said[k];
      row.classList.toggle("locked", !open); row.classList.toggle("said", !!s.said[k]);
      mic.disabled = !open || !!s.said[k]; mic.hidden = !!s.said[k]; ok.hidden = !open || !!s.said[k] || !SR;
      if (s.said[k]){ hear.hidden = false; sent.innerHTML = "“" + n.say + "”"; msgEl.textContent = ""; }
      else { hear.hidden = true; sent.textContent = ""; if (!open) msgEl.textContent = ""; }
    }
    return { paint };
  });
  body.append(say);

  function heard(t, n){ const x = " " + norm(String(t).replace(/['’]s\b/gi, " is")) + " "; return (n.keys || [n.key]).some(kk => x.includes(" " + norm(kk) + " ")); }
  function speak(t){ try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function paintAll(){ rows.forEach(r => r.paint()); }
  B.restore(); paintAll();
  body.addEventListener("input", () => { planned.forEach(n => { const k = notes.indexOf(n); if (!slots[n.day].classList.contains("ok")) delete s.ok[k]; }); persist(); paintAll(); });

  return {
    total: planned.length * 2,
    check(){
      const res = [];
      sec.days.forEach((d, i) => {
        const col = slots[i]; const c = col.querySelector(".chip"); const want = notes.findIndex(n => n.day === i);
        col.classList.remove("ok", "bad");
        if (want < 0){ if (c) col.classList.add("bad"); return; }
        if (!c){ delete s.ok[want]; res.push(null); return; }
        const good = c.dataset.id === "n" + want; col.classList.add(good ? "ok" : "bad");
        if (good) s.ok[want] = true; else delete s.ok[want]; res.push(good);
      });
      paintAll();
      return res.concat(planned.map(n => s.said[notes.indexOf(n)] ? true : null));
    },
    reveal(){ B.resetAll(); notes.forEach((n, k) => { if (n.day != null) B.place(B.chips["n" + k], "d" + n.day); }); },
    reset(){ B.resetAll(); s.said = {}; s.ok = {}; try { speechSynthesis.cancel(); } catch (_) {} persist(); paintAll(); }
  };
};
LABEL.planner = "planner game";
