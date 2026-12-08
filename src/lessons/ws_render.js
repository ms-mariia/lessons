
/* ---------- helper bot: fly a robot to each neighbor, pick the right offer, then say it ---------- */
RENDER.helper = (sec, s, body) => {
  s.res = s.res || {}; s.said = s.said || {}; s.tried = s.tried || {};
  const P = sec.people, n = P.length;
  if (s.cur == null) s.cur = 0;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const bld = h("div", { class: "hb-bld" });
  const roof = h("div", { class: "hb-roof" }, h("span", {}, sec.building || "Maple Street 12"));
  const grid = h("div", { class: "hb-grid" });
  const bot = h("div", { class: "hb-bot", "aria-hidden": "true" }); bot.append(emo("robot"));
  bld.append(roof, grid, bot, h("div", { class: "hb-door" }));
  const panel = h("div", { class: "hb-panel" });
  const meter = h("div", { class: "hb-meter" }, h("span", { class: "hb-lbl" }, "Battery"), h("div", { class: "hb-bar" }, h("i")), h("b", { class: "hb-pct" }));
  body.append(h("div", { class: "hb-wrap" }, bld, h("div", { class: "hb-side" }, meter, panel)));

  const face = (p, mood) => { const a = h("div", { class: "hb-face " + (mood || "") }); a.style.setProperty("--c", p.color || "#2EC4B6"); a.append(h("i", { class: "e l" }), h("i", { class: "e r" }), h("i", { class: "m" })); return a; };
  const wins = P.map((p, i) => { const w = h("div", { class: "hb-win" }); grid.append(w); return w; });
  const ok = i => s.res[i] === true || s.res[i] === "late";
  function nrm(t){ return " " + norm(String(t).replace(/['’]s\b/gi, " is")) + " "; }
  function speak(t){ try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9; const vs = speechSynthesis.getVoices().filter(v => /en-US/i.test(v.lang)); if (vs.length) u.voice = vs[0]; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function moveBot(){
    const i = Math.min(s.cur, n - 1); const w = wins[i];
    if (s.cur >= n){ bot.style.transform = `translate(${bld.clientWidth / 2 - 26}px, ${bld.clientHeight - 64}px)`; return; }
    const x = w.offsetLeft + w.offsetWidth - 34, y = w.offsetTop + w.offsetHeight - 40;
    bot.style.transform = `translate(${x}px, ${y}px)`;
  }
  function paintWins(){
    P.forEach((p, i) => {
      const w = wins[i]; w.innerHTML = "";
      w.className = "hb-win" + (i === s.cur ? " now" : "") + (ok(i) ? " done" : "") + (i > s.cur ? " later" : "");
      w.append(face(p, ok(i) ? "happy" : "sad"), h("small", {}, p.name));
      if (ok(i)) w.append(h("span", { class: "hb-heart" }, s.said[i] ? "💛" : "✓"));
    });
  }
  function paintMeter(){
    const pts = P.filter((p, i) => ok(i)).length + P.filter((p, i) => s.said[i]).length, pct = Math.round(pts / (n * 2) * 100);
    meter.querySelector("i").style.width = pct + "%"; meter.querySelector(".hb-pct").textContent = pct + "%";
  }
  function paint(){
    paintWins(); paintMeter(); panel.innerHTML = "";
    requestAnimationFrame(moveBot);
    if (s.cur >= n){
      panel.append(h("div", { class: "hb-end" }, h("b", {}, "Everyone’s happy! 🎉"), h("span", { html: "Press <b>Check</b> to see your score." }))); return;
    }
    const i = s.cur, p = P[i];
    const card = h("div", { class: "hb-card" + (ok(i) ? " ok" : "") });
    card.append(h("div", { class: "hb-who" }, face(p, ok(i) ? "happy" : "sad"), h("div", {}, h("b", {}, p.name), h("small", {}, `Neighbor ${i + 1} of ${n}`))),
      h("div", { class: "hb-bub", html: "“" + p.problem + "”" }));
    if (!ok(i)){
      const hint = h("div", { class: "hb-hint" }, sec.ask || "What does the robot say? Pick the best offer.");
      const opts = h("div", { class: "hb-opts" });
      shuffle(p.options.map((o, k) => ({ o, k })), LESSON.id + p.name).forEach(({ o, k }) => {
        const b = h("button", { class: "hb-opt", type: "button" }, o);
        b.addEventListener("click", () => {
          if (k === p.answer){ s.res[i] = s.tried[i] ? "late" : true; persist(); paint(); }
          else { s.tried[i] = true; persist(); b.classList.add("no"); b.disabled = true; hint.textContent = p.no || "Hmm… not quite. Try another one."; bot.classList.remove("buzz"); void bot.offsetWidth; bot.classList.add("buzz"); }
        });
        opts.append(b);
      });
      card.append(hint, opts);
    } else {
      const msg = h("div", { class: "say-msg" });
      const mic = h("button", { class: "btn say-mic", type: "button" }, SR ? "🎤 Say it" : "✓ Said it");
      const tok = h("button", { class: "btn btn-soft", type: "button", hidden: !SR }, "✓ Teacher OK");
      const hear = h("button", { class: "btn", type: "button", hidden: !s.said[i] }, "🔊");
      const next = h("button", { class: "btn hb-next", type: "button", disabled: !s.said[i] }, i === n - 1 ? "Finish ✓" : "Next neighbor →");
      const model = h("div", { class: "hb-model" }, "“" + p.say + "”");
      const said = () => { s.said[i] = true; persist(); hear.hidden = false; mic.hidden = true; tok.hidden = true; next.disabled = false; msg.textContent = ""; paintWins(); paintMeter(); recheck(); };
      if (s.said[i]){ mic.hidden = true; tok.hidden = true; }
      mic.addEventListener("click", () => {
        if (!SR){ said(); return; }
        const rec = new SR(); rec.lang = "en-US"; rec.maxAlternatives = 5; rec.interimResults = false;
        mic.classList.add("rec"); mic.textContent = "● listening…"; let got = false;
        rec.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(r => r.transcript); if (alts.some(t => (p.keys || []).some(k => nrm(t).includes(" " + norm(k) + " ")))) said(); else msg.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
        rec.onerror = () => { msg.textContent = "The mic didn’t hear you — try again or say it to your teacher."; };
        rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say it"; if (!got && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
        try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
      });
      tok.addEventListener("click", said);
      hear.addEventListener("click", () => speak(p.say));
      next.addEventListener("click", () => { s.cur = i + 1; persist(); paint(); });
      card.append(h("div", { class: "hb-good" }, (s.res[i] === true ? "✓ Perfect! " : "✓ Got it! ") + "Now say it out loud to " + p.name + ":"), model, msg, h("div", { class: "hb-btns" }, mic, tok, hear, next));
    }
    panel.append(card);
  }
  window.addEventListener("resize", () => requestAnimationFrame(moveBot));
  paint();
  return {
    total: n * 2,
    check(){ return P.map((p, i) => s.res[i] === true ? true : s.res[i] === "late" ? false : s.tried[i] ? false : null).concat(P.map((p, i) => s.said[i] ? true : null)); },
    reveal(){ const p = P[s.cur]; if (!p) return; panel.querySelectorAll(".hb-opt").forEach(b => { if (b.textContent === p.options[p.answer]) b.classList.add("show"); }); },
    reset(){ s.res = {}; s.said = {}; s.tried = {}; s.cur = 0; persist(); paint(); }
  };
};
LABEL.helper = "helper bot";
