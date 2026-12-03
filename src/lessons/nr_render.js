
/* ---------- game-show board: categories x values, one shot per tile, teacher judges talk tiles ---------- */
RENDER.board = (sec, s, body) => {
  const v = s.v || (s.v = {});
  const tiles = []; sec.cats.forEach((c, ci) => c.tiles.forEach((t, ti) => tiles.push(Object.assign({ id: ci + "-" + ti, ci, cat: c.name }, t))));
  const wrap = h("div", { class: "bd-wrap" });
  const top = h("div", { class: "bd-top" });
  const money = h("div", { class: "bd-money" }); const left = h("div", { class: "bd-left" });
  top.append(h("div", { class: "bd-lbl" }, "bank"), money, left);
  const grid = h("div", { class: "bd-grid", style: `grid-template-columns:repeat(${sec.cats.length},1fr)` });
  sec.cats.forEach(c => grid.append(h("div", { class: "bd-cat", html: c.name })));
  const btns = {};
  const rows = Math.max(...sec.cats.map(c => c.tiles.length));
  for (let r = 0; r < rows; r++) sec.cats.forEach((c, ci) => {
    const t = tiles.find(x => x.ci === ci && x.id === ci + "-" + r); if (!t) { grid.append(h("div")); return; }
    const b = h("button", { class: "bd-tile", type: "button" }, "$" + t.v);
    b.addEventListener("click", () => open(t)); btns[t.id] = b; grid.append(b);
  });
  const panel = h("div", { class: "bd-panel", hidden: true });
  wrap.append(top, grid, panel); body.append(wrap);
  setTimeout(() => { const card = body.closest(".card"); if (card) card.classList.add("is-board"); });

  function cash(){ return tiles.reduce((a, t) => a + (v[t.id] && v[t.id].ok ? t.v * (t.dd ? 2 : 1) : 0), 0); }
  function paint(){
    tiles.forEach(t => { const b = btns[t.id], r = v[t.id];
      b.classList.toggle("done", !!r); b.classList.toggle("ok", !!(r && r.ok)); b.classList.toggle("bad", !!(r && !r.ok));
      b.disabled = !!r; b.textContent = r ? (r.ok ? "✓" : "✗") : "$" + t.v;
      if (s.revealed && !r) b.title = t.show || (t.answers || [])[0] || ""; });
    money.textContent = "$" + cash().toLocaleString("en-US");
    const n = tiles.filter(t => !v[t.id]).length; left.textContent = n ? n + " tiles left" : "board cleared! 🎉";
  }
  function finish(t, ok, given){
    v[t.id] = { ok, given: given || "" }; persist(); paint();
    const fb = h("div", { class: "bd-fb " + (ok ? "ok" : "bad"), html: (ok ? "✓ Correct! +$" + t.v * (t.dd ? 2 : 1) : "✗ Not this time.") + (t.show || t.answers ? "<br><small>Answer: " + (t.show || t.answers[0]) + "</small>" : "") });
    const back = h("button", { class: "btn btn-check", type: "button" }, "Back to the board");
    back.addEventListener("click", close);
    panel.querySelector(".bd-act").replaceWith(h("div", { class: "bd-act" }, fb, back));
    if (ok){ try { burst(back); } catch (_) {} }
    if (body._check) body._check(false);
  }
  function close(){ panel.hidden = true; grid.hidden = false; top.hidden = false; panel.innerHTML = ""; }
  function open(t){
    if (v[t.id]) return;
    grid.hidden = true; panel.hidden = false; panel.innerHTML = "";
    const head = h("div", { class: "bd-qhead" }, h("span", { html: t.cat }), h("b", {}, "$" + t.v));
    const q = h("div", { class: "bd-q", html: t.q });
    const act = h("div", { class: "bd-act" });
    if (t.kind === "mcq"){
      const o = h("div", { class: "opts" });
      t.options.forEach((op, j) => { const b = h("button", { class: "opt", type: "button", html: op }); b.addEventListener("click", () => finish(t, j === t.answer, op)); o.append(b); });
      if (!t.show) t.show = t.options[t.answer];
      act.append(o);
    } else if (t.kind === "type"){
      const inp = h("input", { class: "bd-in", type: "text", autocomplete: "off", spellcheck: "false", placeholder: "Type and press Enter" });
      const go = h("button", { class: "btn btn-check", type: "button" }, "Final answer");
      const send = () => { if (!inp.value.trim()) return; finish(t, matches(inp.value, t.answers), inp.value); };
      inp.addEventListener("keydown", e => { if (e.key === "Enter") send(); }); go.addEventListener("click", send);
      act.append(h("div", { class: "bd-row" }, inp, go)); setTimeout(() => inp.focus(), 50);
    } else {
      const yes = h("button", { class: "btn btn-check", type: "button" }, "✓ Teacher: great");
      const no = h("button", { class: "btn", type: "button" }, "✗ Teacher: not yet");
      yes.addEventListener("click", () => finish(t, true)); no.addEventListener("click", () => finish(t, false));
      act.append(h("p", { class: "bd-tip" }, "🎤 Talk for 30–60 seconds. Your teacher decides."), h("div", { class: "bd-row" }, yes, no));
    }
    const cancel = h("button", { class: "bd-x", type: "button", title: "Back" }, "×"); cancel.addEventListener("click", close);
    if (t.dd){
      panel.append(h("div", { class: "bd-dd" }, h("b", {}, "DAILY DOUBLE"), h("span", {}, "This tile pays ×2!")));
      setTimeout(() => { const d = panel.querySelector(".bd-dd"); if (d) d.remove(); panel.append(cancel, head, q, act); }, 1600);
    } else panel.append(cancel, head, q, act);
  }
  paint();
  return {
    total: tiles.length, noShow: true,
    check(){ paint(); return tiles.map(t => v[t.id] ? v[t.id].ok : null); },
    reveal(){ paint(); },
    reset(){ clear(v); close(); paint(); persist(); }
  };
};
LABEL.board = "game board";
