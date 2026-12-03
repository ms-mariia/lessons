
/* ---------- vault: enter the code collected in the rooms ---------- */
RENDER.vault = (sec, s, body) => {
  const v = s.v || (s.v = {}); const n = sec.code.length;
  if (!Array.isArray(v.d)) v.d = Array(n).fill(0);
  const wrap = h("div", { class: "vault" });
  const box = h("div", { class: "vault-box" });
  const inside = h("div", { class: "vault-in" }, emo(sec.prize || "gold"), h("b", {}, sec.openTitle || "Vault open!"), h("small", { html: sec.openText || "" }));
  const door = h("div", { class: "vault-door" }); const dial = h("div", { class: "vault-dial", "aria-hidden": "true" });
  const wheels = h("div", { class: "vault-wheels" }); const cells = [];
  for (let i = 0; i < n; i++){
    const out = h("output", { tabindex: "0", "aria-label": "digit " + (i + 1) });
    const up = h("button", { type: "button", "aria-label": "up" }, "▲"), dn = h("button", { type: "button", "aria-label": "down" }, "▼");
    const cell = h("div", { class: "vw" }, up, out, dn);
    const step = d => { v.d[i] = (v.d[i] + d + 10) % 10; persist(); paint(); wrap.classList.remove("open"); cells.forEach(c => c.classList.remove("ok", "bad")); fire(body); };
    up.addEventListener("click", () => step(1)); dn.addEventListener("click", () => step(-1));
    out.addEventListener("keydown", e => {
      if (e.key === "ArrowUp"){ e.preventDefault(); step(1); }
      else if (e.key === "ArrowDown"){ e.preventDefault(); step(-1); }
      else if (/^[0-9]$/.test(e.key)){ v.d[i] = +e.key; persist(); paint(); fire(body); const nx = cells[i + 1]; if (nx) nx.querySelector("output").focus(); }
    });
    cells.push(cell); wheels.append(cell);
  }
  function paint(){ cells.forEach((c, i) => { c.querySelector("output").textContent = v.d[i]; }); }
  door.append(dial, wheels); box.append(inside, door);
  const clues = h("div", { class: "vault-clues" });
  sec.clues.forEach((c, i) => clues.append(h("div", {}, h("b", {}, "DIGIT " + (i + 1)), h("span", { html: c }))));
  wrap.append(box, clues); body.append(wrap); paint();
  return {
    total: n, revealLabel: "👀 Show the code",
    check(){
      const res = sec.code.map((d, i) => v.d[i] === d);
      cells.forEach((c, i) => { c.classList.toggle("ok", res[i]); c.classList.toggle("bad", !res[i]); });
      const all = res.every(Boolean);
      wrap.classList.toggle("open", all);
      if (!all){ wrap.classList.remove("shake"); void wrap.offsetWidth; wrap.classList.add("shake"); }
      return res;
    },
    reveal(){ v.d = sec.code.slice(); persist(); paint(); },
    reset(){ v.d = Array(n).fill(0); persist(); paint(); wrap.classList.remove("open", "shake"); cells.forEach(c => c.classList.remove("ok", "bad")); }
  };
};
LABEL.vault = "escape game";
