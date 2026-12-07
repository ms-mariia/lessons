
/* ---------- board-game race: roll the die, land on a square, answer, collect coins ---------- */
RENDER.race = (sec, s, body) => {
  const N = sec.cells.length;                       // cell 0 = start, cell N-1 = finish
  const G = s.g || (s.g = { pos: 0, coins: 0, done: {}, fin: false, cur: null, rolls: 0 });
  const goal = sec.goal || 8;
  const KIND = sec.kinds;
  const bar = h("div", { class: "rc-bar" });
  const wallet = h("div", { class: "rc-wallet" });
  const die = h("button", { class: "rc-die", type: "button", title: "Roll the die" });
  const rollBtn = h("button", { class: "btn rc-roll", type: "button" }, "🎲 Roll");
  const info = h("div", { class: "rc-info" });
  bar.append(wallet, info, h("div", { class: "rc-dice" }, die, rollBtn));
  const board = h("div", { class: "rc-board" });
  const cols = sec.cols || 6;
  const cells = sec.cells.map((c, i) => {
    const row = Math.floor(i / cols), col = row % 2 ? cols - 1 - (i % cols) : i % cols;
    const k = KIND[c.k] || {};
    const el = h("div", { class: "rc-cell k-" + c.k, style: `grid-row:${Math.floor(i / cols) + 1};grid-column:${col + 1}` },
      h("b", { class: "rc-n" }, i === 0 ? "START" : i === N - 1 ? "CHECKOUT" : String(i)),
      h("span", { class: "rc-ic" }, emo(k.icon)), h("small", {}, c.label || k.name || ""));
    board.append(el); return el;
  });
  const token = h("div", { class: "rc-token" }, emo(sec.token || "cart"));
  const panel = h("div", { class: "rc-panel" });
  body.append(bar, board, panel);
  const legend = h("div", { class: "rc-legend" });
  Object.keys(KIND).forEach(k => { if (KIND[k].legend) legend.append(h("span", { class: "k-" + k }, emo(KIND[k].icon), " " + KIND[k].legend)); });
  body.append(legend);

  const FACES = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  function face(n){ die.innerHTML = ""; for (let p = 1; p <= 9; p++) die.append(h("i", { class: FACES[n].includes(p) ? "on" : "" })); die.dataset.n = n; }
  function paint(){
    wallet.innerHTML = ""; wallet.append(emo("coin"), h("b", {}, "$" + G.coins), h("small", {}, " / $" + goal));
    cells.forEach((el, i) => { el.classList.toggle("done", !!G.done[i]); el.classList.toggle("miss", G.done[i] === "no"); });
    cells[G.pos].append(token);
    const busy = G.cur != null || G.fin || moving;
    rollBtn.disabled = busy; die.disabled = busy;
    info.textContent = G.fin ? "You made it to the checkout!" : G.cur != null ? "Answer the question below." : moving ? "…" : "Roll the die!";
  }
  let moving = false;
  function recheck(){ const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function step(to, done){
    moving = true; paint();
    const dir = to > G.pos ? 1 : -1;
    const t = setInterval(() => {
      if (G.pos === to){ clearInterval(t); moving = false; persist(); done(); return; }
      G.pos += dir; cells[G.pos].append(token); token.classList.remove("hop"); void token.offsetWidth; token.classList.add("hop");
    }, 230);
  }
  function land(chain){
    const c = sec.cells[G.pos];
    if (G.pos >= N - 1){
      if (G.coins < goal && sec.cells.some((c, j) => c.task && !G.done[j])){ say(`<b>Checkout:</b> you have only <b>$${G.coins}</b> — not enough to pay! Back to START, keep shopping.`, "bad"); moving = true; paint();
        setTimeout(() => { G.pos = 0; moving = false; persist(); paint(); }, 1400); return; }
      G.fin = true; persist(); paint(); finish(); return; }
    if (c.k === "bonus" && chain){ say(`<b>${c.label}!</b> ${c.text}`, "good"); setTimeout(() => step(Math.min(N - 1, G.pos + c.move), () => land(false)), 900); return; }
    if (c.k === "trap" && chain){ say(`<b>${c.label}!</b> ${c.text}`, "bad"); setTimeout(() => step(Math.max(0, G.pos - c.move), () => land(false)), 900); return; }
    if (!c.task || G.done[G.pos]){ say(G.pos === 0 ? "Back to the start — roll again!" : "This square is done — roll again!", ""); paint(); return; }
    G.cur = G.pos; persist(); paint(); ask();
  }
  function say(html, cls){ panel.innerHTML = ""; panel.append(h("div", { class: "rc-msg " + (cls || ""), html })); }
  function ask(){
    const i = G.cur, c = sec.cells[i], t = c.task, k = KIND[c.k] || {};
    panel.innerHTML = "";
    const card = h("div", { class: "rc-task k-" + c.k }, h("div", { class: "rc-tag" }, emo(k.icon), " " + (k.name || "")), h("div", { class: "rc-q", html: t.q }));
    const foot = h("div", { class: "rc-ans" });
    const result = (ok, model) => {
      G.done[i] = ok ? "ok" : "no"; if (ok) G.coins++; G.cur = null; persist();
      foot.innerHTML = ""; foot.append(h("div", { class: "rc-res " + (ok ? "good" : "bad"), html: ok ? "✓ Right! <b>+$1</b>" : "✗ Not this time." + (model ? " Answer: <b>" + model + "</b>" : "") }));
      if (ok){ const c2 = h("span", { class: "rc-pop" }, emo("coin")); wallet.append(c2); setTimeout(() => c2.remove(), 900); }
      paint(); recheck();
    };
    if (t.say){
      foot.append(h("button", { class: "btn", type: "button", onclick: () => result(true) }, "✓ great"), h("button", { class: "btn btn-soft", type: "button", onclick: () => result(false) }, "✗ not yet"),
        h("span", { class: "rc-hint" }, "Your teacher decides."));
    } else if (t.o){
      t.o.forEach((o, j) => foot.append(h("button", { class: "opt", type: "button", onclick: () => result(j === t.a, t.o[t.a]) }, o)));
    } else {
      const inp = h("input", { type: "text", autocomplete: "off", spellcheck: "false", placeholder: "Type your answer…", "aria-label": "answer" });
      const go = () => { if (!inp.value.trim()) return; result(matches(inp.value, t.a), t.a[0]); };
      inp.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); go(); } });
      foot.append(inp, h("button", { class: "btn", type: "button", onclick: go }, "Answer"));
      setTimeout(() => inp.focus({ preventScroll: true }), 50);
    }
    card.append(foot); panel.append(card);
  }
  function finish(){
    say(`<b>Checkout!</b> You pay with <b>$${G.coins}</b>` + (G.coins >= goal ? " — you win! 🎉" : " — game over. Reset and play again?"), G.coins >= goal ? "good" : "");
    if (G.coins >= goal && typeof burst === "function") burst(token);
    recheck();
  }
  function roll(){
    if (G.cur != null || G.fin || moving) return;
    moving = true; paint(); die.classList.add("spin");
    let k = 0; const t = setInterval(() => {
      face(1 + Math.floor(Math.random() * 6));
      if (++k >= 9){ clearInterval(t); die.classList.remove("spin"); const n = 1 + Math.floor(Math.random() * 6); face(n); G.rolls++;
        say(`You rolled <b>${n}</b>.`, ""); moving = false; step(Math.min(N - 1, G.pos + n), () => land(true)); }
    }, 70);
  }
  rollBtn.addEventListener("click", roll); die.addEventListener("click", roll);
  face(+die.dataset.n || 6); paint();
  if (G.cur != null) ask(); else if (G.fin) finish();
  return {
    total: goal,
    check(){ const out = []; for (let i = 0; i < goal; i++) out.push(i < Math.min(G.coins, goal) ? true : null); return out; },
    reveal(){},
    reset(){ Object.assign(G, { pos: 0, coins: 0, done: {}, fin: false, cur: null, rolls: 0 }); persist(); panel.innerHTML = ""; paint(); }
  };
};
LABEL.race = "board game";
