
/* ---------- advice column: open a reader's letter, pick Dora's reply, then say it out loud ---------- */
RENDER.advice = (sec, s, body) => {
  s.res = s.res || {}; s.wrong = s.wrong || {}; s.said = s.said || {};
  const L = sec.items, n = L.length;
  if (s.cur == null) s.cur = 0;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const wrap = h("div", { class: "ad-wrap" });
  const inbox = h("div", { class: "ad-inbox" });
  const desk = h("div", { class: "ad-desk" });
  wrap.append(inbox, desk); body.append(wrap);
  const solved = i => s.res[i] === "first" || s.res[i] === "late";

  function heard(t, p){
    const x = " " + norm(String(t).replace(/['’]s\b/gi, " is").replace(/\bmust not\b/gi, "mustn't").replace(/\bshould not\b/gi, "shouldn't").replace(/\bdo not\b/gi, "don't")) + " ";
    return (p.keys || [p.key]).some(k => x.includes(" " + norm(k) + " "));
  }
  function speak(t){
    try {
      const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9;
      const vs = speechSynthesis.getVoices().filter(v => /en-US/i.test(v.lang)); if (vs.length) u.voice = vs[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (_) {}
  }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }

  function paintInbox(){
    inbox.innerHTML = "";
    inbox.append(h("div", { class: "ad-ih" }, "📬 Mailbag"));
    L.forEach((p, i) => {
      const st = solved(i) ? (s.said[i] ? "done" : "ok") : "";
      const b = h("button", { class: "ad-env" + (i === s.cur ? " now" : "") + (st ? " " + st : ""), type: "button" },
        h("b", {}, String(i + 1)), h("span", {}, p.from), h("i", {}, st === "done" ? "✓🎤" : st === "ok" ? "✓" : "✉"));
      b.addEventListener("click", () => { s.cur = i; persist(); paint(); });
      inbox.append(b);
    });
  }

  function paintDesk(){
    desk.innerHTML = "";
    const i = s.cur, p = L[i];
    const letter = h("div", { class: "ad-letter" },
      h("div", { class: "ad-dear" }, "Dear Dora,"),
      h("p", { html: p.letter }),
      h("div", { class: "ad-sign" }, "— " + p.from));
    desk.append(letter);
    if (!solved(i)){
      desk.append(h("div", { class: "ad-q", html: sec.ask || "Which reply should Dora print? <small>(only one is right — meaning <b>and</b> grammar)</small>" }));
      const opts = h("div", { class: "ad-opts" });
      p.options.forEach((o, k) => {
        const tried = (s.wrong[i] || []).includes(k);
        const b = h("button", { class: "ad-opt" + (tried ? " no" : ""), type: "button", disabled: tried, html: o });
        b.addEventListener("click", () => {
          if (k === p.answer){ s.res[i] = (s.wrong[i] || []).length ? "late" : "first"; persist(); paint(); recheck(); }
          else { (s.wrong[i] = s.wrong[i] || []).push(k); persist(); b.classList.add("shake"); setTimeout(paint, 420); }
        });
        opts.append(b);
      });
      desk.append(opts);
      if ((s.wrong[i] || []).length) desk.append(h("div", { class: "ad-tip", html: p.tip || "Not that one — check the meaning and the verb after should / must." }));
    } else {
      const reply = h("div", { class: "ad-reply" },
        h("div", { class: "ad-stamp" }, "PRINTED"),
        h("div", { class: "ad-rh" }, "Dora says:"),
        h("p", { html: p.options[p.answer] }));
      desk.append(reply);
      const msg = h("div", { class: "ad-msg" });
      const mic = h("button", { class: "btn ad-mic", type: "button" }, SR ? "🎤 Say Dora’s advice" : "✓ Said it");
      const ok = h("button", { class: "btn btn-soft", type: "button", hidden: !SR }, "✓ Teacher OK");
      const hear = h("button", { class: "btn btn-soft", type: "button" }, "🔊");
      function done(){ s.said[i] = true; persist(); paint(); recheck(); }
      mic.addEventListener("click", () => {
        if (s.said[i]) return;
        if (!SR){ done(); return; }
        const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5;
        mic.classList.add("rec"); mic.textContent = "● listening…"; msg.textContent = "";
        let got = false;
        rec.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(r => r.transcript); if (alts.some(t => heard(t, p))) done(); else msg.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
        rec.onerror = e => { msg.textContent = e.error === "not-allowed" || e.error === "service-not-allowed" ? "Allow the microphone (🔒 next to the address) — or say it to your teacher." : "I didn’t hear you — try again."; };
        rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say Dora’s advice"; if (!got && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
        try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
      });
      ok.addEventListener("click", done);
      hear.addEventListener("click", () => speak(p.say));
      const sayBox = h("div", { class: "ad-say" + (s.said[i] ? " said" : "") });
      if (s.said[i]) sayBox.append(h("b", {}, "✓ Said: “" + p.say + "”"), hear);
      else sayBox.append(h("div", { class: "ad-sayq", html: "🗣 Read Dora’s advice out loud: <b>“" + p.say + "”</b>" }), h("div", { class: "ad-sayb" }, mic, ok), msg);
      desk.append(sayBox);
      const next = h("button", { class: "btn ad-next", type: "button" }, i === n - 1 ? "Back to letter 1" : "Next letter →");
      next.addEventListener("click", () => { s.cur = (i + 1) % n; persist(); paint(); });
      desk.append(next);
    }
  }
  function paint(){ paintInbox(); paintDesk(); }
  paint();
  return {
    total: n * 2,
    check(){
      return L.map((p, i) => s.res[i] === "first" ? true : s.res[i] === "late" ? false : null)
        .concat(L.map((p, i) => s.said[i] ? true : null));
    },
    reveal(){ const i = s.cur; if (!solved(i)){ s.res[i] = "late"; persist(); paint(); } },
    reset(){ s.res = {}; s.wrong = {}; s.said = {}; s.cur = 0; persist(); paint(); }
  };
};
LABEL.advice = "advice column";
