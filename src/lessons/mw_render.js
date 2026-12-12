
/* ---------- fortune cookies: crack a cookie, choose the right words (first try counts), then say the sentence ---------- */
RENDER.fortune = (sec, s, body) => {
  s.pick = s.pick || {}; s.open = s.open || {}; s.said = s.said || {};
  const n = sec.cookies.length;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const COOKIE = `<svg class="fc-svg" viewBox="0 0 120 84" aria-hidden="true">
      <path class="fc-l" d="M60 14 C34 10 10 24 8 46 C7 60 20 70 36 66 C46 63 54 52 60 40 Z"/>
      <path class="fc-r" d="M60 14 C86 10 110 24 112 46 C113 60 100 70 84 66 C74 63 66 52 60 40 Z"/>
      <path class="fc-fold" d="M30 40 Q60 30 90 40" />
      <rect class="fc-paper" x="38" y="34" width="44" height="12" rx="2"/>
    </svg>`;
  const grid = h("div", { class: "fc-grid" });
  const tally = h("div", { class: "fc-tally" });
  body.append(tally, grid);

  const say = h("div", { class: "lbl-say fc-say" });
  say.append(h("div", { class: "say-head", html: sec.sayTitle || "🎤 Now say it" }),
    h("p", { class: "say-tip", html: (sec.sayTip || "When you open a cookie, its line opens. Press 🎤 and say the whole sentence.") + (SR ? " If the mic can’t hear you, say it to your teacher — she presses ✓." : " <b>This browser can’t listen — say it to your teacher and press ✓.</b>") }));

  const cards = sec.cookies.map((c, i) => {
    const cookie = h("button", { class: "fc-cookie", type: "button", "aria-label": "Fortune cookie " + (i + 1), html: COOKIE + `<b class="fc-n">${i + 1}</b>` });
    const opts = h("div", { class: "fc-opts" });
    const slip = h("div", { class: "fc-slip" },
      h("div", { class: "fc-ctx", html: "🥠 " + c.ctx }),
      h("div", { class: "fc-text", html: c.text.replace("___", '<span class="fc-gap">___</span>') }),
      opts);
    c.options.forEach((o, k) => {
      const b = h("button", { class: "opt fc-opt", type: "button" }, o);
      b.addEventListener("click", () => {
        if (s.pick[i] != null) return;
        s.pick[i] = k; persist(); paint(); recheck();
      });
      opts.append(b);
    });
    const card = h("div", { class: "fc-card" }, cookie, slip);
    cookie.addEventListener("click", () => { if (s.open[i]) return; s.open[i] = true; card.classList.add("crack"); persist(); setTimeout(paint, 380); });
    grid.append(card);

    /* say row */
    const msg = h("div", { class: "say-msg" }), sent = h("div", { class: "say-sent" });
    const mic = h("button", { class: "btn say-mic", type: "button" }, SR ? "🎤 Say it" : "✓ Said it");
    const ok = h("button", { class: "btn btn-soft say-ok", type: "button", title: "Your teacher heard it" }, "✓ Teacher OK");
    const hear = h("button", { class: "btn say-hear", type: "button", hidden: true, title: "Listen" }, "🔊");
    const row = h("div", { class: "say-row" }, h("b", { class: "say-n" }, String(i + 1)),
      h("div", { class: "say-main" }, h("div", { class: "say-who", html: c.text.replace("___", "<i>…</i>") }), sent, msg), h("div", { class: "say-btns" }, mic, ok, hear));
    const done = () => { s.said[i] = true; persist(); paint(); recheck(); };
    mic.addEventListener("click", () => {
      if (s.pick[i] == null || s.said[i]) return;
      if (!SR){ done(); return; }
      const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5; let got = false;
      mic.classList.add("rec"); mic.textContent = "● listening…"; msg.textContent = "";
      rec.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(r => r.transcript);
        if (alts.some(t => heard(t, c))) done(); else msg.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
      rec.onerror = e => { msg.textContent = /not-allowed/.test(e.error) ? "Allow the microphone (🔒 next to the address) — or say it to your teacher." : "I didn’t hear you — try again."; };
      rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say it"; if (!got && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
      try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
    });
    ok.addEventListener("click", () => { if (s.pick[i] != null) done(); });
    hear.addEventListener("click", () => speak(c.say));
    say.append(row);

    function paint(){
      const open = !!s.open[i], picked = s.pick[i] != null, right = picked && s.pick[i] === c.answer;
      card.classList.toggle("open", open); card.classList.toggle("crack", open);
      card.classList.toggle("ok", right); card.classList.toggle("bad", picked && !right);
      Array.from(opts.children).forEach((b, k) => {
        b.disabled = picked;
        b.classList.toggle("sel", picked && k === s.pick[i]);
        b.classList.toggle("fc-right", picked && k === c.answer);
        b.classList.toggle("fc-wrong", picked && k === s.pick[i] && !right);
      });
      const gap = slip.querySelector(".fc-gap"); if (gap) gap.textContent = picked ? c.options[c.answer] : "___";
      row.classList.toggle("locked", !picked); row.classList.toggle("said", !!s.said[i]);
      mic.disabled = !picked || !!s.said[i]; mic.hidden = !!s.said[i];
      ok.hidden = !picked || !!s.said[i] || !SR;
      if (s.said[i]){ hear.hidden = false; sent.innerHTML = "“" + c.say + "”"; msg.textContent = ""; }
      else { hear.hidden = true; sent.textContent = ""; if (!picked) msg.textContent = ""; }
    }
    return { paint };
  });
  body.append(say);

  function heard(t, c){
    const x = " " + norm(String(t)) + " ";
    return c.must.every(m => x.includes(" " + norm(m) + " "));
  }
  function speak(t){
    try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9;
      const vs = speechSynthesis.getVoices().filter(vo => /en-US/i.test(vo.lang)); if (vs.length) u.voice = vs[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {}
  }
  function recheck(){ const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (s.checked && b) b.click(); paintTally(); }
  function paintTally(){
    const opened = Object.keys(s.open).length, picked = Object.keys(s.pick).length;
    const right = sec.cookies.filter((c, i) => s.pick[i] === c.answer).length, said = Object.keys(s.said).length;
    tally.innerHTML = `🥠 opened <b>${opened}/${n}</b> · ✓ right <b>${right}/${picked}</b> · 🎤 said <b>${said}/${n}</b>`;
  }
  function paintAll(){ cards.forEach(c => c.paint()); paintTally(); }
  paintAll();
  return {
    total: n * 2,
    check(){
      paintAll();
      return sec.cookies.map((c, i) => s.pick[i] == null ? null : s.pick[i] === c.answer)
        .concat(sec.cookies.map((c, i) => s.said[i] ? true : null));
    },
    reveal(){ sec.cookies.forEach((c, i) => { s.open[i] = true; if (s.pick[i] == null) s.pick[i] = c.answer; }); persist(); paintAll(); },
    reset(){ s.pick = {}; s.open = {}; s.said = {}; persist(); grid.querySelectorAll(".fc-card").forEach(el => el.classList.remove("crack", "open", "ok", "bad")); paintAll(); }
  };
};
LABEL.fortune = "fortune cookies";
