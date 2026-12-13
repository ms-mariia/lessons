
/* ---------- myth or fact? swipe the animal cards, then fix the myths ---------- */
RENDER.mythfact = (sec, s, body) => {
  s.a = s.a || {}; if (s.cur == null) s.cur = 0;
  const C = sec.cards, n = C.length, myths = C.filter(c => !c.fact).length;
  const wrap = h("div", { class: "mf-wrap" });
  const tally = h("div", { class: "mf-tally" });
  const deck = h("div", { class: "mf-deck" });
  const btns = h("div", { class: "mf-btns" });
  const bMyth = h("button", { class: "btn mf-myth", type: "button" }, "← Myth");
  const bFact = h("button", { class: "btn mf-fact", type: "button" }, "Fact →");
  btns.append(bMyth, bFact);
  const panel = h("div", { class: "mf-panel" });
  const done = h("div", { class: "mf-done" });
  wrap.append(tally, deck, btns, panel, done);
  body.append(wrap);
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function paintTally(){
    const right = C.filter((c, i) => s.a[i] && s.a[i].ok).length;
    const fixed = C.filter((c, i) => !c.fact && s.a[i] && s.a[i].fix != null && s.a[i].fix === c.answer).length;
    tally.innerHTML = `card <b>${Math.min(s.cur + 1, n)}</b>/${n} · right calls <b>${right}</b> · myths fixed <b>${fixed}</b>/${myths}`;
  }
  function verdict(isFact){
    const i = s.cur, c = C[i]; if (!c || s.a[i]) return;
    s.a[i] = { v: isFact, ok: isFact === !!c.fact, fix: null };
    persist(); paint(); recheck();
  }
  function paint(){
    paintTally();
    deck.innerHTML = ""; panel.innerHTML = ""; done.innerHTML = "";
    if (s.cur >= n){
      btns.hidden = true;
      done.append(h("div", { class: "mf-end", html: "🎉 Deck finished! Press <b>Check</b> to count your points." }),
        h("ol", { class: "mf-list" }, ...C.map((c, i) => h("li", { class: (s.a[i] && s.a[i].ok) ? "ok" : "bad", html: `<b>${c.fact ? "FACT" : "MYTH"}</b> · ${c.text}${c.fact ? "" : " → <i>" + c.options[c.answer] + "</i>"}` }))));
      return;
    }
    const i = s.cur, c = C[i], a = s.a[i];
    for (let k = Math.min(n - 1, i + 2); k > i; k--) deck.append(h("div", { class: "mf-card back b" + (k - i) }));
    const card = h("div", { class: "mf-card top" + (a ? (a.v ? " gone-r" : " gone-l") : "") },
      h("div", { class: "mf-ic" }, c.icon || "🐾"),
      h("div", { class: "mf-q", html: c.text }),
      h("div", { class: "mf-hint" }, "swipe or use the buttons"));
    deck.append(card);
    btns.hidden = !!a;
    if (!a){
      let x0 = null, dx = 0;
      card.addEventListener("pointerdown", e => { x0 = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); card.classList.add("drag"); });
      card.addEventListener("pointermove", e => { if (x0 == null) return; dx = e.clientX - x0; card.style.transform = `translateX(${dx}px) rotate(${dx / 14}deg)`; card.classList.toggle("lean-r", dx > 40); card.classList.toggle("lean-l", dx < -40); });
      const end = () => { if (x0 == null) return; x0 = null; card.classList.remove("drag", "lean-r", "lean-l"); if (dx > 90) verdict(true); else if (dx < -90) verdict(false); else card.style.transform = ""; };
      card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
      return;
    }
    panel.append(h("div", { class: "mf-res " + (a.ok ? "ok" : "bad"), html: (a.ok ? "✅ Right call! " : "❌ Not quite. ") + `It's a <b>${c.fact ? "FACT" : "MYTH"}</b>. ${c.why}` }));
    const next = h("button", { class: "btn mf-next", type: "button" }, i + 1 < n ? "Next card →" : "Finish the deck");
    next.addEventListener("click", () => { s.cur++; persist(); paint(); });
    if (!c.fact){
      const fixBox = h("div", { class: "mf-fix" }, h("div", { class: "mf-fix-q", html: "🛠 Bust the myth — which sentence is <b>true</b>?" }));
      shuffle(c.options.map((o, k) => k), LESSON.id + c.text).forEach(k => {
        const o = c.options[k];
        const b = h("button", { class: "opt", type: "button", html: o });
        if (a.fix != null){ b.disabled = true; if (k === c.answer) b.classList.add("right"); else if (k === a.fix) b.classList.add("wrong"); }
        b.addEventListener("click", () => { if (a.fix != null) return; a.fix = k; persist(); paint(); recheck(); });
        fixBox.append(b);
      });
      panel.append(fixBox);
      if (a.fix == null) return;
    }
    panel.append(next);
  }
  bMyth.addEventListener("click", () => verdict(false));
  bFact.addEventListener("click", () => verdict(true));
  paint();
  return {
    total: n + myths,
    check(){
      paintTally();
      const calls = C.map((c, i) => s.a[i] ? s.a[i].ok : null);
      const fixes = C.map((c, i) => c.fact ? undefined : (s.a[i] && s.a[i].fix != null ? s.a[i].fix === c.answer : null)).filter(v => v !== undefined);
      return calls.concat(fixes);
    },
    reveal(){ C.forEach((c, i) => { s.a[i] = { v: !!c.fact, ok: s.a[i] ? s.a[i].ok : false, fix: c.fact ? null : c.answer }; }); s.cur = n; persist(); paint(); },
    reset(){ s.a = {}; s.cur = 0; persist(); paint(); }
  };
};
LABEL.mythfact = "game";
