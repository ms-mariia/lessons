
/* ---------- word lab: drag a prefix "element" onto a root — the word fuses ---------- */
RENDER.lab = (sec, s, body) => {
  const v = s.v || (s.v = {}); let sel = null;
  const pal = h("div", { class: "lab-pal" });
  const tiles = sec.elements.map((el, k) => {
    const t = h("button", { class: "lab-el", type: "button", "aria-label": "prefix " + el.p },
      h("i", {}, String(el.n || k + 1)), h("b", {}, el.sym), h("small", {}, el.name));
    t.dataset.p = el.p; t.style.setProperty("--c", el.c || "#3BB7A6");
    let d = null;
    t.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button !== 0) return; d = { x: e.clientX, y: e.clientY, moved: false }; try { t.setPointerCapture(e.pointerId); } catch (_) {} });
    t.addEventListener("pointermove", e => {
      if (!d) return;
      if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6){
        d.moved = true; d.g = t.cloneNode(true); d.g.classList.add("lab-ghost"); document.body.append(d.g);
      }
      if (d.moved){ e.preventDefault(); d.g.style.left = (e.clientX - 32) + "px"; d.g.style.top = (e.clientY - 32) + "px"; over(tubeAt(e.clientX, e.clientY)); }
    });
    const end = e => {
      if (!d) return; const was = d; d = null; if (!was.moved) return;
      was.g.remove(); over(null); t._sup = true;
      if (e.type === "pointerup"){ const z = tubeAt(e.clientX, e.clientY); if (z) set(+z.dataset.i, el.p); }
    };
    t.addEventListener("pointerup", end); t.addEventListener("pointercancel", end);
    t.addEventListener("click", () => { if (t._sup){ t._sup = false; return; } sel = sel === el.p ? null : el.p; tiles.forEach(x => x.classList.toggle("selected", x.dataset.p === sel)); });
    pal.append(t); return t;
  });
  const rack = h("div", { class: "lab-rack" });
  const tubes = sec.items.map((it, i) => {
    const slot = h("span", { class: "lab-slot" });
    const res = h("div", { class: "lab-res" });
    const tube = h("div", { class: "lab-tube", role: "button", "aria-label": "root " + it.root },
      h("span", { class: "lab-n" }, String(i + 1).padStart(2, "0")),
      h("div", { class: "lab-eq" }, it.pre ? h("span", { class: "lab-pre" }, it.pre + " ") : "", slot, h("span", { class: "lab-root" }, it.root)),
      res);
    tube.dataset.i = i;
    tube.addEventListener("click", () => { if (sel) set(i, sel); else if (v[i]) set(i, null); });
    rack.append(tube); return { tube, slot, res, it };
  });
  let ov = null;
  function over(z){ if (ov === z) return; if (ov) ov.classList.remove("over"); ov = z; if (z) z.classList.add("over"); }
  function tubeAt(x, y){ const el = document.elementFromPoint(x, y); const z = el && el.closest(".lab-tube"); return z && rack.contains(z) ? z : null; }
  function paint(i){
    const o = tubes[i]; const p = v[i];
    o.slot.textContent = p ? p : "?"; o.slot.classList.toggle("filled", !!p);
    o.tube.classList.remove("ok", "bad", "fused"); o.res.textContent = "";
  }
  function set(i, p){ if (p) v[i] = p; else delete v[i]; persist(); paint(i); fire(body); }
  body.append(pal, h("p", { class: "lab-tip", html: sec.tip || "Drag an element onto a word — or tap the element, then tap the word. Tap a word again to empty it." }), rack);
  tubes.forEach((o, i) => paint(i));
  return {
    total: tubes.length,
    check(){
      return tubes.map((o, i) => {
        paint(i); if (!v[i]) return null;
        const ok = v[i] === o.it.answer;
        o.tube.classList.add(ok ? "ok" : "bad");
        if (ok){ o.tube.classList.add("fused"); o.res.innerHTML = "<b>" + (o.it.pre ? o.it.pre + " " : "") + o.it.answer + o.it.root + "</b>" + (o.it.mean ? " · " + o.it.mean : ""); }
        return ok;
      });
    },
    reveal(){ tubes.forEach((o, i) => { if (v[i] !== o.it.answer){ v[i] = o.it.answer; } }); persist(); this.check(); },
    reset(){ clear(v); persist(); sel = null; tiles.forEach(x => x.classList.remove("selected")); tubes.forEach((o, i) => paint(i)); }
  };
};
LABEL.lab = "word lab";
