
/* ---------- mystery photo: a zoomed, blurred photo gets clearer; guess what it might be ---------- */
RENDER.mystery = (sec, s, body) => {
  s.res = s.res || {}; s.wrong = s.wrong || {}; s.step = s.step || {};
  const P = sec.items, n = P.length;
  if (s.cur == null) s.cur = 0;
  const STEPS = sec.steps || [[1, 16], [.62, 9], [.34, 3.5]];   // [zoom factor of item.zoom, blur px]
  const wrap = h("div", { class: "mb-wrap" });
  const frame = h("div", { class: "mb-frame" });
  const view = h("div", { class: "mb-view", role: "img" });
  const glass = h("div", { class: "mb-glass", "aria-hidden": "true" }); glass.append(emo("search"));
  frame.append(view, glass, h("div", { class: "mb-plate" }));
  const side = h("div", { class: "mb-side" });
  const dots = h("div", { class: "mb-dots" });
  wrap.append(h("div", { class: "mb-left" }, frame, dots), side);
  body.append(wrap);
  const solved = i => s.res[i] === "first" || s.res[i] === "late";

  function paintView(){
    const i = Math.min(s.cur, n - 1), p = P[i];
    view.style.backgroundImage = `url("assets/img/${p.img}")`;
    const done = solved(i) || s.res[i] === "out";
    let z = 1, b = 0;
    if (!done){ const st = STEPS[Math.min(s.step[i] || 0, STEPS.length - 1)]; z = Math.max(1, p.zoom * st[0]); b = st[1]; }
    view.style.backgroundSize = (z * 100) + "% auto";
    view.style.backgroundPosition = done ? "50% 50%" : `${p.fx}% ${p.fy}%`;
    view.style.filter = b ? `blur(${b}px) saturate(1.1)` : "none";
    view.setAttribute("aria-label", done ? p.alt : "A mystery photo, very close up");
    frame.querySelector(".mb-plate").innerHTML = done ? `<b>${p.label}</b><small>${p.credit}</small>` : `<b>Mystery #${i + 1}</b><small>Clue ${Math.min((s.step[i] || 0) + 1, STEPS.length)} of ${STEPS.length}</small>`;
    frame.classList.toggle("open", done);
  }
  function paintDots(){
    dots.innerHTML = "";
    P.forEach((p, i) => dots.append(h("span", { class: "mb-dot" + (i === s.cur ? " now" : "") + (s.res[i] === "first" ? " gold" : solved(i) ? " ok" : s.res[i] === "out" ? " out" : ""), title: "Mystery " + (i + 1) }, String(i + 1))));
  }
  function paint(){
    paintDots(); side.innerHTML = "";
    if (s.cur >= n){
      paintView(); frame.classList.add("open");
      side.append(h("div", { class: "mb-end" }, h("b", {}, "Case closed! 🔎"), h("span", { html: "Press <b>Check</b> to see your score." })));
      return;
    }
    paintView();
    const i = s.cur, p = P[i], done = solved(i) || s.res[i] === "out";
    const card = h("div", { class: "mb-card" });
    if (!done){
      card.append(h("div", { class: "mb-say", html: sec.sayFirst || "🗣 <b>Say it first:</b> “It <b>might</b> be a… It <b>might not</b> be a… Maybe it’s a…”" }));
      const hint = h("div", { class: "mb-hint" }, (s.wrong[i] || []).length ? "Look again — it’s a bit clearer now." : "What is it? Choose your answer.");
      const opts = h("div", { class: "mb-opts" });
      p.options.forEach((o, k) => {
        const tried = (s.wrong[i] || []).includes(k);
        const b = h("button", { class: "mb-opt" + (tried ? " no" : ""), type: "button", disabled: tried }, o);
        b.addEventListener("click", () => {
          if (k === p.answer){ s.res[i] = (s.wrong[i] || []).length ? "late" : "first"; persist(); paint(); recheck(); }
          else {
            (s.wrong[i] = s.wrong[i] || []).push(k);
            s.step[i] = Math.min((s.step[i] || 0) + 1, STEPS.length - 1);
            if (s.wrong[i].length >= 3) s.res[i] = "out";
            persist(); paint();
          }
        });
        opts.append(b);
      });
      const clearer = h("button", { class: "btn btn-soft mb-clear", type: "button", disabled: (s.step[i] || 0) >= STEPS.length - 1 }, "🔍 Make it clearer");
      clearer.addEventListener("click", () => { s.step[i] = Math.min((s.step[i] || 0) + 1, STEPS.length - 1); persist(); paint(); });
      card.append(hint, opts, h("div", { class: "mb-row" }, clearer, h("small", { class: "mb-note" }, "First guess right = 2 points · later = 1")));
    } else {
      const first = s.res[i] === "first";
      card.append(h("div", { class: "mb-good" + (s.res[i] === "out" ? " miss" : "") }, s.res[i] === "out" ? "It was…" : first ? "✓ Brilliant — first guess!" : "✓ You got it!"),
        h("div", { class: "mb-answer" }, p.options[p.answer]),
        h("div", { class: "mb-model", html: "🗣 Now say: “" + p.say + "”" }));
      const next = h("button", { class: "btn mb-next", type: "button" }, i === n - 1 ? "Finish ✓" : "Next mystery →");
      next.addEventListener("click", () => { s.cur = i + 1; persist(); paint(); });
      card.append(next);
    }
    side.append(card);
  }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  paint();
  return {
    total: n * 2,
    check(){
      return P.map((p, i) => s.res[i] === "first" ? true : (s.res[i] === "late" || s.res[i] === "out") ? false : null)
        .concat(P.map((p, i) => solved(i) ? true : s.res[i] === "out" ? false : null));
    },
    reveal(){ if (s.cur < n){ const i = s.cur; if (!solved(i)){ s.res[i] = "out"; persist(); paint(); } } },
    reset(){ s.res = {}; s.wrong = {}; s.step = {}; s.cur = 0; persist(); paint(); }
  };
};
LABEL.mystery = "mystery photo";
