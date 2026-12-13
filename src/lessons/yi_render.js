
/* ---------- what if…? chain reaction: each if-clause topples the next domino (first try counts), then say the chain ---------- */
RENDER.chain = (sec, s, body) => {
  s.pick = s.pick || {}; s.said = s.said || {};
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const steps = []; sec.chains.forEach((c, ci) => c.links.forEach((l, li) => steps.push({ ci, li, l })));
  const nSteps = steps.length, nChains = sec.chains.length;
  const tally = h("div", { class: "dm-tally" });
  body.append(tally);
  const views = sec.chains.map((c, ci) => {
    const box = h("div", { class: "dm-chain dm-" + (c.kind || "real") });
    box.append(h("div", { class: "dm-title", html: c.title }));
    const track = h("div", { class: "dm-track" });
    box.append(track);
    const tiles = c.links.map((l, li) => {
      const key = ci + "-" + li;
      const opts = h("div", { class: "dm-opts" });
      const res = h("div", { class: "dm-res" });
      const tile = h("div", { class: "dm-tile" },
        h("div", { class: "dm-top", html: "<b>" + (li + 1) + "</b>" + l.if }),
        h("div", { class: "dm-mid", "aria-hidden": "true" }),
        h("div", { class: "dm-bot" }, opts, res));
      l.options.forEach((o, k) => {
        const b = h("button", { class: "opt dm-opt", type: "button" }, o);
        b.addEventListener("click", () => {
          if (s.pick[key] != null || !unlocked(ci, li)) return;
          s.pick[key] = k; persist(); paintAll(); recheck();
        });
        opts.append(b);
      });
      track.append(tile);
      return { tile, opts, res, key, l };
    });
    /* say the chain */
    const msg = h("div", { class: "say-msg" }), sent = h("div", { class: "say-sent" });
    const mic = h("button", { class: "btn say-mic", type: "button" }, SR ? "🎤 Say the chain" : "✓ Said it");
    const ok = h("button", { class: "btn btn-soft say-ok", type: "button", title: "Your teacher heard it" }, "✓ Teacher OK");
    const hear = h("button", { class: "btn say-hear", type: "button", hidden: true, title: "Listen" }, "🔊");
    const row = h("div", { class: "say-row dm-sayrow" }, h("b", { class: "say-n" }, "🎤"),
      h("div", { class: "say-main" }, h("div", { class: "say-who", html: c.sayPrompt || "Say the whole chain — from the first “if” to the end." }), sent, msg), h("div", { class: "say-btns" }, mic, ok, hear));
    box.append(row);
    const done = () => { s.said[ci] = true; persist(); paintAll(); recheck(); };
    mic.addEventListener("click", () => {
      if (!chainDone(ci) || s.said[ci]) return;
      if (!SR){ done(); return; }
      const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5; let got = false;
      mic.classList.add("rec"); mic.textContent = "● listening…"; msg.textContent = "";
      rec.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(r => r.transcript);
        if (alts.some(t => heard(t, c))) done(); else msg.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
      rec.onerror = e => { msg.textContent = /not-allowed/.test(e.error) ? "Allow the microphone (🔒 next to the address) — or say it to your teacher." : "I didn’t hear you — try again."; };
      rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say the chain"; if (!got && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
      try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
    });
    ok.addEventListener("click", () => { if (chainDone(ci)) done(); });
    hear.addEventListener("click", () => speak(c.say));
    body.append(box);
    return { tiles, row, mic, ok, hear, sent, msg, c, ci };
  });
  body.append(h("p", { class: "dm-tip", html: sec.tip || "💡 Only your <b>first</b> choice counts. A wrong domino still falls — the right ending is shown so the chain can go on." }));

  function unlocked(ci, li){ return li === 0 || s.pick[ci + "-" + (li - 1)] != null; }
  function chainDone(ci){ return sec.chains[ci].links.every((l, li) => s.pick[ci + "-" + li] != null); }
  function heard(t, c){ const x = " " + norm(String(t), "would") + " "; return c.must.every(m => x.includes(" " + norm(m) + " ")); }
  function speak(t){
    try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9;
      const vs = speechSynthesis.getVoices().filter(vo => /en-US/i.test(vo.lang)); if (vs.length) u.voice = vs[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {}
  }
  function recheck(){ const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (s.checked && b) b.click(); }
  function paintAll(){
    views.forEach(v => {
      v.tiles.forEach((t, li) => {
        const p = s.pick[t.key], picked = p != null, right = picked && p === t.l.answer, open = unlocked(v.ci, li);
        t.tile.classList.toggle("locked", !open); t.tile.classList.toggle("fallen", picked);
        t.tile.classList.toggle("ok", right); t.tile.classList.toggle("bad", picked && !right);
        Array.from(t.opts.children).forEach((b, k) => { b.disabled = picked || !open; b.classList.toggle("sel", picked && k === p); });
        t.opts.hidden = picked;
        t.res.innerHTML = picked ? (right ? "✓ " : "✗ <s>" + t.l.options[p] + "</s><br>✓ ") + t.l.options[t.l.answer] : "";
      });
      const cd = chainDone(v.ci), said = !!s.said[v.ci];
      v.row.classList.toggle("locked", !cd); v.row.classList.toggle("said", said);
      v.mic.disabled = !cd || said; v.mic.hidden = said; v.ok.hidden = !cd || said || !SR;
      if (said){ v.hear.hidden = false; v.sent.innerHTML = "“" + v.c.say + "”"; v.msg.textContent = ""; }
      else { v.hear.hidden = true; v.sent.textContent = ""; }
    });
    const picked = steps.filter(st => s.pick[st.ci + "-" + st.li] != null).length;
    const right = steps.filter(st => s.pick[st.ci + "-" + st.li] === st.l.answer).length;
    tally.innerHTML = `🁢 fallen <b>${picked}/${nSteps}</b> · ✓ right <b>${right}/${picked}</b> · 🎤 chains said <b>${Object.keys(s.said).length}/${nChains}</b>`;
  }
  paintAll();
  return {
    total: nSteps + nChains,
    check(){
      paintAll();
      return steps.map(st => { const p = s.pick[st.ci + "-" + st.li]; return p == null ? null : p === st.l.answer; })
        .concat(sec.chains.map((c, ci) => s.said[ci] ? true : null));
    },
    reveal(){ steps.forEach(st => { const k = st.ci + "-" + st.li; if (s.pick[k] == null) s.pick[k] = st.l.answer; }); persist(); paintAll(); },
    reset(){ s.pick = {}; s.said = {}; persist(); paintAll(); }
  };
};
LABEL.chain = "chain reaction";
