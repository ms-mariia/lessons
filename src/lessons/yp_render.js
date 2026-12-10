
/* ---------- factory line: put the steps in order, stamp the passive, say the process ---------- */
RENDER.factory = (sec, s, body) => {
  const P = sec.products, n = P.length;
  s.ord = s.ord || {}; s.otry = s.otry || {}; s.st = s.st || {}; s.said = s.said || {};
  if (s.cur == null) s.cur = 0;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const tabs = h("div", { class: "fl-tabs" });
  const stage = h("div", { class: "fl-stage" });
  const tally = h("div", { class: "fl-tally" });
  body.append(tabs, stage, tally);
  function speak(t){ try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9; const vs = speechSynthesis.getVoices().filter(v => /en-US/i.test(v.lang)); if (vs.length) u.voice = vs[0]; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  const ordFor = p => (s.ord[p] = s.ord[p] || []);
  const stFor = p => (s.st[p] = s.st[p] || {});
  const shuf = (p) => shuffle(P[p].steps.map((x, i) => i), LESSON.id + "fl" + p);
  function orderDone(p){ return ordFor(p).length === P[p].steps.length; }
  function stampsDone(p){ const st = stFor(p); return P[p].steps.every((x, k) => st[k] === true || st[k] === "late"); }
  function paintTabs(){
    tabs.innerHTML = "";
    P.forEach((pr, p) => {
      const done = orderDone(p) && stampsDone(p) && s.said[p];
      const b = h("button", { class: "fl-tab" + (p === s.cur ? " on" : "") + (done ? " done" : ""), type: "button" }, h("span", { class: "ic" }, pr.icon), h("span", {}, pr.name));
      b.addEventListener("click", () => { s.cur = p; persist(); paint(); });
      tabs.append(b);
    });
  }
  function paintTally(){
    let o = 0, st = 0, sd = 0;
    P.forEach((pr, p) => { if (orderDone(p)) o++; const m = stFor(p); st += pr.steps.filter((x, k) => m[k] === true || m[k] === "late").length; if (s.said[p]) sd++; });
    const tot = P.reduce((a, pr) => a + pr.steps.length, 0);
    tally.innerHTML = `📦 <b>${o}</b>/${n} lines in order · 🏷️ <b>${st}</b>/${tot} labels stamped · 🎤 <b>${sd}</b>/${n} processes said`;
  }
  function paint(){
    paintTabs(); paintTally(); stage.innerHTML = "";
    const p = s.cur, pr = P[p], ord = ordFor(p), steps = pr.steps;
    stage.append(h("div", { class: "fl-head" }, h("span", { class: "fl-big" }, pr.icon), h("div", {}, h("b", {}, pr.title), h("small", { html: orderDone(p) ? "Step 2 · stamp each box with the right passive" : "Step 1 · tap the steps in the right order — first to last" }))));
    /* the belt */
    const belt = h("div", { class: "fl-belt" });
    steps.forEach((st, k) => {
      const filled = ord[k] != null;
      const slot = h("div", { class: "fl-slot" + (filled ? " full" : "") });
      slot.append(h("span", { class: "fl-n" }, String(k + 1)));
      if (filled){
        const step = steps[ord[k]];
        const m = stFor(p)[k];
        slot.append(h("span", { class: "fl-ic" }, step.icon), h("span", { class: "fl-txt" }, step.active));
        if (m === true || m === "late") slot.append(h("span", { class: "fl-lbl" + (m === "late" ? " late" : ""), html: step.passive }));
      }
      belt.append(slot);
    });
    stage.append(h("div", { class: "fl-line" }, belt, h("div", { class: "fl-rollers" })));
    if (!orderDone(p)){
      const pile = h("div", { class: "fl-pile" });
      shuf(p).forEach(i => {
        if (ord.includes(i)) return;
        const c = h("button", { class: "fl-card", type: "button" }, h("span", { class: "fl-ic" }, steps[i].icon), h("span", {}, steps[i].active));
        c.addEventListener("click", () => {
          if (i === ord.length){ ord.push(i); persist(); paint(); }
          else { s.otry[p] = true; persist(); c.classList.remove("shake"); void c.offsetWidth; c.classList.add("shake"); hint.textContent = "Not yet — what happens before that?"; }
        });
        pile.append(c);
      });
      const hint = h("div", { class: "fl-hint" }, "Start with the farm, end with the shop.");
      stage.append(pile, hint);
      return;
    }
    /* stamping */
    const m = stFor(p);
    const k = steps.findIndex((x, j) => !(m[j] === true || m[j] === "late"));
    if (k >= 0){
      const st = steps[k];
      const box = h("div", { class: "fl-stamp" });
      box.append(h("div", { class: "fl-q", html: `Box ${k + 1}: <i>${st.active}</i> → ${st.frame.replace("___", "<span class=gap>___</span>")}` }));
      const opts = h("div", { class: "fl-opts" });
      shuffle(st.options.slice(), LESSON.id + "st" + p + k).forEach(o => {
        const b = h("button", { class: "btn fl-opt", type: "button" }, o);
        b.addEventListener("click", () => {
          if (o === st.options[0]){ m[k] = m["t" + k] ? "late" : true; persist(); paint(); recheck(); }
          else { m["t" + k] = true; persist(); b.classList.add("no"); b.disabled = true; }
        });
        opts.append(b);
      });
      box.append(opts); stage.append(box);
      return;
    }
    /* say the process */
    const sayBox = h("div", { class: "fl-say" + (s.said[p] ? " ok" : "") });
    const model = pr.say;
    const msg = h("div", { class: "say-msg" });
    const mic = h("button", { class: "btn say-mic", type: "button", hidden: !!s.said[p] }, SR ? "🎤 Say the process" : "✓ Said it");
    const tok = h("button", { class: "btn btn-soft", type: "button", hidden: !!s.said[p] || !SR }, "✓ Teacher OK");
    const hear = h("button", { class: "btn", type: "button", hidden: !s.said[p] }, "🔊");
    const next = h("button", { class: "btn fl-next", type: "button", hidden: !s.said[p] || p === n - 1 }, "Next line →");
    const said = () => { s.said[p] = true; persist(); paint(); recheck(); };
    mic.addEventListener("click", () => {
      if (!SR){ said(); return; }
      const rec = new SR(); rec.lang = "en-US"; rec.maxAlternatives = 5; rec.interimResults = false;
      mic.classList.add("rec"); mic.textContent = "● listening…"; let got = false;
      rec.onresult = e => {
        got = true;
        const alts = Array.from(e.results[0]).map(r => " " + norm(r.transcript) + " ");
        const hits = Math.max(...alts.map(t => steps.filter(x => t.includes(" " + norm(x.key) + " ")).length));
        if (hits >= 2) said(); else msg.innerHTML = "I heard only " + hits + " passive step" + (hits === 1 ? "" : "s") + " — say at least two, e.g. <i>" + steps[0].key + "</i> 🙂";
      };
      rec.onerror = () => { msg.textContent = "The mic didn’t hear you — try again or say it to your teacher."; };
      rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say the process"; if (!got && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
      try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
    });
    tok.addEventListener("click", said);
    hear.addEventListener("click", () => speak(model));
    next.addEventListener("click", () => { s.cur = p + 1; persist(); paint(); });
    sayBox.append(h("div", { class: "fl-sayhead", html: s.said[p] ? "✓ Line finished!" : "All boxes are stamped! Now tell the whole process out loud: <i>First … Then … After that … Finally …</i>" }));
    if (s.said[p]) sayBox.append(h("div", { class: "fl-model" }, "“" + model + "”"));
    sayBox.append(msg, h("div", { class: "fl-btns" }, mic, tok, hear, next));
    if (s.said[p] && p === n - 1) sayBox.append(h("div", { class: "fl-end", html: "🏭 Factory closed for today! Press <b>Check</b>." }));
    stage.append(sayBox);
  }
  paint();
  return {
    total: P.reduce((a, pr) => a + pr.steps.length + 2, 0),
    check(){
      const out = [];
      P.forEach((pr, p) => {
        out.push(orderDone(p) ? !s.otry[p] : (s.otry[p] ? false : null));
        const m = stFor(p);
        pr.steps.forEach((x, k) => out.push(m[k] === true ? true : m[k] === "late" ? false : (m["t" + k] ? false : null)));
        out.push(s.said[p] ? true : null);
      });
      return out;
    },
    reveal(){
      const p = s.cur, pr = P[p];
      stage.querySelectorAll(".fl-hint").forEach(x => x.innerHTML = "✓ " + pr.steps.map(st => st.active).join(" → "));
      stage.querySelectorAll(".fl-q").forEach(x => { const k = pr.steps.findIndex((st, j) => !(stFor(p)[j] === true || stFor(p)[j] === "late")); if (k >= 0) x.innerHTML += " <b class=ans>" + pr.steps[k].options[0] + "</b>"; });
    },
    reset(){ s.ord = {}; s.otry = {}; s.st = {}; s.said = {}; s.cur = 0; persist(); paint(); }
  };
};
LABEL.factory = "factory game";
