
/* ---------- board-game race: roll the die, move the frog, answer the card on your square ---------- */
RENDER.race = (sec, s, body) => {
  const v = s.v || (s.v = {}); v.cards = v.cards || {}; v.talk = v.talk || {};
  if (v.pos == null) v.pos = 0; if (v.next == null) v.next = 0;
  const T = sec.squares, N = T.length, COLS = sec.cols || 6, cards = sec.cards;
  const ICON = { start: "flag", finish: "trophy", q: "question", talk: "mic", ladder: "shooting-star", slide: "snake", star: "star" };
  const TXT = { start: "START", finish: "FINISH", q: "card", talk: "talk", ladder: "+3", slide: "−3", star: "again" };
  const wrap = h("div", { class: "rc-wrap" });
  const grid = h("div", { class: "rc-board", style: `grid-template-columns:repeat(${COLS},1fr)` });
  const cells = T.map((t, i) => {
    const row = Math.floor(i / COLS), k = i % COLS, col = row % 2 ? COLS - k : k + 1;
    const c = h("div", { class: "rc-sq rc-" + t, style: `grid-row:${row + 1};grid-column:${col}` },
      h("span", { class: "rc-n" }, String(i)), emo(ICON[t]), h("small", {}, TXT[t]));
    grid.append(c); return c;
  });
  const token = h("div", { class: "rc-token" }, emo(sec.token || "frog"));
  const die = h("div", { class: "rc-die", "aria-label": "die" });
  const roll = h("button", { class: "btn btn-check rc-roll", type: "button" }, "🎲 Roll the die");
  const status = h("div", { class: "rc-status" });
  const tally = h("div", { class: "rc-tally" });
  const side = h("div", { class: "rc-side" }, die, roll, status, tally);
  const panel = h("div", { class: "rc-panel", hidden: true });
  wrap.append(h("div", { class: "rc-main" }, grid, side), panel); body.append(wrap);
  const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  function face(n){ die.innerHTML = ""; for (let p = 1; p <= 9; p++) die.append(h("i", { class: PIPS[n].includes(p) ? "on" : "" })); }
  let busy = false, pend = false;
  function place(){ cells[v.pos].append(token); cells.forEach((c, i) => c.classList.toggle("here", i === v.pos)); }
  function paint(){
    const done = Object.keys(v.cards).length, ok = Object.values(v.cards).filter(r => r.ok).length;
    tally.innerHTML = `<b>${ok}</b> / ${cards.length} cards right · ${cards.length - done} left`;
    roll.disabled = busy || !panel.hidden || v.pos >= N - 1;
    if (v.pos >= N - 1){
      if (v.next < cards.length){ status.innerHTML = "🏁 Finish! Now the <b>final round</b>: answer the cards that are left."; roll.hidden = true; if (panel.hidden && !pend){ pend = true; setTimeout(() => { pend = false; if (panel.hidden) ask(); }, 300); } }
      else { status.innerHTML = "🏆 You did it! Game over."; roll.hidden = true; }
    } else { roll.hidden = false; if (!busy && panel.hidden) status.textContent = v.pos ? "Roll again!" : "Roll the die to start."; }
  }
  function step(n, done){
    if (n <= 0 || v.pos >= N - 1){ done(); return; }
    v.pos++; place(); setTimeout(() => step(n - 1, done), 190);
  }
  function jump(to, done){ setTimeout(() => { v.pos = Math.max(0, Math.min(N - 1, to)); place(); persist(); done(); }, 450); }
  function land(chain){
    const t = T[v.pos]; persist();
    if (t === "q"){ if (v.next < cards.length) ask(); else { status.textContent = "No cards left here — roll on!"; end(); } }
    else if (t === "talk"){ talk(); }
    else if (t === "ladder" && !chain){ status.innerHTML = "🌠 Shortcut! <b>+3</b>"; jump(v.pos + 3, () => land(true)); }
    else if (t === "slide" && !chain){ status.innerHTML = "🐍 Oops! Slide back <b>3</b>"; jump(v.pos - 3, () => land(true)); }
    else if (t === "star"){ status.innerHTML = "⭐ Lucky square — roll again!"; end(); }
    else end();
  }
  function end(){ busy = false; paint(); }
  roll.addEventListener("click", () => {
    if (busy || v.pos >= N - 1) return; busy = true; roll.disabled = true;
    let k = 0; const spin = setInterval(() => { face(1 + Math.floor(Math.random() * 6)); if (++k > 8){ clearInterval(spin);
      const n = 1 + Math.floor(Math.random() * 6); face(n); status.innerHTML = "You rolled <b>" + n + "</b>!";
      step(n, () => land(false)); } }, 70);
  });
  function open(head, cls){ panel.hidden = false; panel.className = "rc-panel " + (cls || ""); panel.innerHTML = ""; panel.append(h("div", { class: "rc-phead", html: head })); roll.disabled = true; return panel; }
  function close(){ panel.hidden = true; panel.innerHTML = ""; busy = false; paint(); }
  function ask(){
    const i = v.next, c = cards[i]; if (!c) { end(); return; }
    open("Card " + (i + 1) + " of " + cards.length, "card");
    panel.append(h("div", { class: "rc-q", html: c.q }));
    const act = h("div", { class: "rc-act" }); panel.append(act);
    const finish = (ok, given) => {
      v.cards[i] = { ok, given: given || "" }; v.next = i + 1;
      const back = ok ? 0 : (sec.wrongBack || 2);
      act.replaceWith(h("div", { class: "rc-fb " + (ok ? "ok" : "bad"), html: (ok ? "✓ Right! Stay on your square." : "✗ Not quite. Back " + back + " squares.") + "<br><small>Answer: " + (c.show || (c.options ? c.options[c.answer] : c.answers[0])) + "</small>" }));
      const go = h("button", { class: "btn btn-check", type: "button" }, "Continue"); panel.append(go);
      if (ok){ try { burst(go); } catch (_) {} }
      go.addEventListener("click", () => { if (!ok && v.pos < N - 1) v.pos = Math.max(0, v.pos - back); place(); persist(); close(); });
      persist(); if (body._check) body._check(false); paint();
    };
    if (c.options){
      const o = h("div", { class: "opts" });
      c.options.forEach((op, j) => { const b = h("button", { class: "opt", type: "button", html: op }); b.addEventListener("click", () => finish(j === c.answer, op)); o.append(b); });
      act.append(o);
    } else {
      const inp = h("input", { class: "rc-in", type: "text", autocomplete: "off", spellcheck: "false", placeholder: "Type and press Enter" });
      const go = h("button", { class: "btn btn-check", type: "button" }, "Answer");
      const send = () => { if (inp.value.trim()) finish(matches(inp.value, c.answers), inp.value); };
      inp.addEventListener("keydown", e => { if (e.key === "Enter") send(); }); go.addEventListener("click", send);
      act.append(h("div", { class: "rc-row" }, inp, go)); setTimeout(() => inp.focus(), 60);
    }
  }
  function talk(){
    const k = Object.keys(v.talk).length, p = sec.talk[k % sec.talk.length];
    open("🎤 Talk square", "talk");
    panel.append(h("div", { class: "rc-q", html: p }), h("p", { class: "rc-tip" }, "Talk for 30 seconds. Then your teacher presses the button."));
    const ok = h("button", { class: "btn btn-check", type: "button" }, "✓ Teacher: good — go on");
    ok.addEventListener("click", () => { v.talk[k] = 1; persist(); close(); });
    panel.append(ok);
  }
  face(6); place(); paint();
  return {
    total: cards.length, noShow: true, noFootCheck: true,
    check(){ paint(); return cards.map((c, i) => v.cards[i] ? v.cards[i].ok : null); },
    reveal(){ paint(); },
    reset(){ clear(v); v.cards = {}; v.talk = {}; v.pos = 0; v.next = 0; busy = false; panel.hidden = true; panel.innerHTML = ""; place(); paint(); persist(); }
  };
};
LABEL.race = "board game";
