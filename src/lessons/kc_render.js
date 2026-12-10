
/* ---------- case files: open a folder, read the evidence, give a verdict + a second answer (one try each) ---------- */
RENDER.cases = (sec, s, body) => {
  const v = s.v || (s.v = {});          // v["i.a"] = chosen index for step a (0 / 1)
  let open = s.open != null ? s.open : 0;
  const board = h("div", { class: "cf-board" });
  const desk = h("div", { class: "cf-desk" });
  body.append(board, desk);
  const st = i => {
    const a = v[i + ".0"], b = v[i + ".1"], it = sec.items[i];
    if (a == null) return "new";
    if (b == null) return "half";
    const ok = (a === it.answer) + (b === it.answer2);
    return ok === 2 ? "solved" : ok === 1 ? "partly" : "cold";
  };
  const STAMP = { solved: "SOLVED", partly: "HALF SOLVED", cold: "COLD CASE", half: "IN PROGRESS", new: "" };
  function drawBoard(){
    board.innerHTML = "";
    sec.items.forEach((it, i) => {
      const k = st(i);
      const f = h("button", { class: "cf-folder " + k + (i === open ? " on" : ""), type: "button", "aria-label": "case " + (i + 1) },
        h("span", { class: "cf-pin" }),
        h("small", {}, "CASE " + String(i + 1).padStart(2, "0")),
        h("span", { class: "cf-ico" }, emo(it.icon)),
        h("b", {}, it.who),
        STAMP[k] ? h("span", { class: "cf-stamp" }, STAMP[k]) : "");
      f.addEventListener("click", () => { open = i; s.open = i; persist(); drawAll(); });
      board.append(f);
    });
  }
  function opt(i, step, k, text, right){
    const key = i + "." + step, chosen = v[key];
    const b = h("button", { class: "cf-opt", type: "button", html: text });
    if (chosen != null){
      b.disabled = true;
      if (k === right) b.classList.add("right");
      if (k === chosen && k !== right) b.classList.add("wrong");
    } else b.addEventListener("click", () => { v[key] = k; persist(); fire(body); drawAll(); });
    return b;
  }
  function drawDesk(){
    desk.innerHTML = "";
    const it = sec.items[open];
    const file = h("div", { class: "cf-file" });
    file.append(h("div", { class: "cf-tab" }, "CASE " + String(open + 1).padStart(2, "0") + " · " + it.who));
    const ev = h("div", { class: "cf-ev" }, h("div", { class: "cf-photo" }, emo(it.icon)),
      h("div", {}, h("small", { class: "cf-k" }, "EVIDENCE"), h("p", { html: it.clue }), it.time ? h("p", { class: "cf-time", html: "⏱ " + it.time }) : ""));
    file.append(ev);
    file.append(h("div", { class: "cf-q", html: "<b>1</b> " + (it.q || "What’s been going on?") }));
    const o1 = h("div", { class: "cf-opts" }); it.options.forEach((t, k) => o1.append(opt(open, 0, k, t, it.answer))); file.append(o1);
    if (v[open + ".0"] != null){
      if (it.why) file.append(h("div", { class: "cf-why", html: "🔎 " + it.why }));
      file.append(h("div", { class: "cf-q", html: "<b>2</b> " + it.q2 }));
      const o2 = h("div", { class: "cf-opts" }); it.options2.forEach((t, k) => o2.append(opt(open, 1, k, t, it.answer2))); file.append(o2);
      if (v[open + ".1"] != null){
        if (it.why2) file.append(h("div", { class: "cf-why", html: "🔎 " + it.why2 }));
        const next = sec.items.findIndex((_, j) => v[j + ".1"] == null);
        file.append(next >= 0
          ? h("button", { class: "btn cf-next", type: "button", onclick: () => { open = next; s.open = next; persist(); drawAll(); } }, "Next case →")
          : h("div", { class: "cf-end" }, "🗂 All cases closed — press Check."));
      }
    }
    desk.append(file);
  }
  function drawAll(){ drawBoard(); drawDesk(); }
  drawAll();
  return {
    total: sec.items.length * 2,
    check(){ const r = []; sec.items.forEach((it, i) => { const a = v[i + ".0"], b = v[i + ".1"]; r.push(a == null ? null : a === it.answer, b == null ? null : b === it.answer2); }); return r; },
    reveal(){ sec.items.forEach((it, i) => { if (v[i + ".0"] == null) v[i + ".0"] = it.answer; if (v[i + ".1"] == null) v[i + ".1"] = it.answer2; }); persist(); drawAll(); },
    reset(){ clear(v); open = 0; s.open = 0; persist(); drawAll(); }
  };
};
LABEL.cases = "case files";
