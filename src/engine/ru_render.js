/* ---------- RU / UK renderers: tf, short, openans, passport ---------- */
function fold(s){
  s = String(s || "").toLowerCase().replace(/ё/g, "е").replace(/[’ʼ`´‘']/g, "");
  s = s.replace(/і/g, "и").replace(/ї/g, "и").replace(/є/g, "е").replace(/ґ/g, "г").replace(/ы/g, "и").replace(/э/g, "е").replace(/ъ/g, "");
  s = s.replace(/(\d)[,.](\d)/g, "$1#$2").replace(/[^\p{L}\p{N}#]+/gu, " ").replace(/#/g, ".").trim();
  return s;
}
function hitStem(tokens, st){
  const exact = st.charAt(0) === "=";
  const f = fold(exact ? st.slice(1) : st);
  if (!f) return false;
  if (f.indexOf(" ") > -1) return (" " + tokens.join(" ")).indexOf(" " + f) > -1;
  const num = /^\d/.test(f);
  return tokens.some(t => exact ? t === f : num ? (t === f || t.indexOf(f + ".") === 0) : t.indexOf(f) === 0);
}
function judgeShort(it, val){
  const f = fold(val); if (!f) return null;
  if ((it.a || []).some(a => fold(a) === f)) return true;
  const t = f.split(" ");
  return it.k && it.k.length ? it.k.every(g => g.some(st => hitStem(t, st))) : false;
}

/* true / false with an explanation shown after Check */
RENDER.tf = (sec, s, body) => {
  const v = s.v || (s.v = {}); const qs = [];
  body.classList.add("tf2");
  sec.items.forEach((it, i) => {
    const q = h("div", { class: "q tfq" });
    const bT = h("button", { class: "opt", type: "button" }, "Верно");
    const bF = h("button", { class: "opt", type: "button" }, "Неверно");
    const tfo = h("div", { class: "opts tfo" }, bT, bF);
    q.append(h("div", { class: "q-top" }, h("div", { class: "q-text" }, h("span", { class: "q-num" }, pad(i)), h("span", { html: it.q })), tfo));
    const paint = () => {
      [bT, bF].forEach(b => b.classList.remove("ok", "bad", "answer"));
      bT.classList.toggle("sel", v[i] === true); bF.classList.toggle("sel", v[i] === false);
    };
    bT.addEventListener("click", () => { v[i] = true; persist(); paint(); fire(body); });
    bF.addEventListener("click", () => { v[i] = false; persist(); paint(); fire(body); });
    paint(); body.append(q); qs.push({ it, i, q, bT, bF, paint });
  });
  const clearWhy = q => q.querySelectorAll(".why").forEach(x => x.remove());
  return {
    total: qs.length,
    check(){ return qs.map(({ it, i, q, bT, bF, paint }) => {
      paint(); clearWhy(q); if (v[i] === undefined) return null;
      const ok = v[i] === it.a; (v[i] ? bT : bF).classList.add(ok ? "ok" : "bad");
      if (it.w) q.append(h("div", { class: "why " + (ok ? "ok" : "bad") }, (ok ? "✓ " : "✗ ") + it.w));
      return ok;
    }); },
    reveal(){ qs.forEach(({ it, i, q, bT, bF }) => {
      if (v[i] !== it.a) (it.a ? bT : bF).classList.add("answer");
      if (!q.querySelector(".why") && it.w) q.append(h("div", { class: "why ok" }, "✓ " + it.w));
    }); },
    reset(){ clear(v); qs.forEach(({ q, paint }) => { paint(); clearWhy(q); }); }
  };
};

/* short typed answer: accepts several wordings (keyword groups), always shows the model answer after Check */
RENDER.short = (sec, s, body) => {
  const v = s.v || (s.v = {}); const ov = s.ov || (s.ov = {}); const rows = [];
  sec.items.forEach((it, i) => {
    const input = h("input", { class: "full", type: "text", autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false", placeholder: it.ph || "Твой ответ…", "aria-label": "ответ " + (i + 1) });
    input.value = v[i] || "";
    const prompt = h("div", { class: "prompt" }, h("span", { class: "num" }, pad(i)), h("span", { html: it.q }));
    const row = h("div", { class: "row" }, prompt, input);
    input.addEventListener("input", () => { v[i] = input.value; delete ov[i]; persist(); input.classList.remove("ok", "bad"); const m = row.querySelector(".model"); if (m) m.remove(); });
    input.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); input.blur(); } });
    body.append(row); rows.push({ it, input, row, i });
  });
  function showModel(r, state){
    const old = r.row.querySelector(".model"); if (old) old.remove();
    const m = h("div", { class: "model" + (state === "bad" ? " warn" : "") });
    m.append(h("div", { html: (state === "ok" ? "✓ Верно. " : state === "bad" ? "✗ Не хватает ключевых слов. " : "") + "<b>Эталон:</b> " + r.it.m }));
    if (state === "bad"){
      const b = h("button", { class: "btn btn-soft sm", type: "button" }, "Я ответила верно, другими словами");
      b.addEventListener("click", () => { ov[r.i] = true; persist(); const c = body.closest(".card"); const bc = c && c.querySelector(".btn-check"); if (bc) bc.click(); });
      m.append(b);
    }
    r.row.append(m);
  }
  return {
    total: rows.length,
    check(){ return rows.map(r => {
      const val = r.input.value;
      if (!val.trim()){ r.input.classList.remove("ok", "bad"); const old = r.row.querySelector(".model"); if (old) old.remove(); return null; }
      const ok = !!(ov[r.i] || judgeShort(r.it, val));
      r.input.classList.toggle("ok", ok); r.input.classList.toggle("bad", !ok);
      showModel(r, ok ? "ok" : "bad");
      return ok;
    }); },
    reveal(){ rows.forEach(r => { if (!r.row.querySelector(".model")) showModel(r, "show"); }); },
    reset(){ clear(v); clear(ov); rows.forEach(r => { r.input.value = ""; r.input.classList.remove("ok", "bad"); }); }
  };
};

/* long answer: not graded. Check just shows the model answer; she compares herself */
RENDER.openans = (sec, s, body) => {
  const v = s.v || (s.v = {}); const sc = s.self || (s.self = {}); const rows = [];
  sec.items.forEach((it, i) => {
    const ta = h("textarea", { class: "full", rows: 4, spellcheck: "false", placeholder: "Ответь своими словами (лучше по-украински, как на защите)…", "aria-label": "ответ " + (i + 1) });
    ta.value = v[i] || "";
    ta.addEventListener("input", () => { v[i] = ta.value; persist(); });
    const prompt = h("div", { class: "prompt" }, h("span", { class: "num" }, pad(i)), h("span", { html: it.q }));
    const row = h("div", { class: "row" }, prompt, ta);
    body.append(row); rows.push({ it, ta, row, i });
  });
  function show(r){
    const old = r.row.querySelector(".model"); if (old) old.remove();
    const m = h("div", { class: "model open" }, h("div", { html: "<b>Эталон:</b> " + r.it.m }));
    const bar = h("div", { class: "selfmark" }, h("span", {}, "Мой ответ:"));
    [["y", "совпал по смыслу"], ["p", "частично"], ["n", "не совпал"]].forEach(([k, t]) => {
      const b = h("button", { class: "chipbtn" + (sc[r.i] === k ? " on " + k : ""), type: "button" }, t);
      b.addEventListener("click", () => { sc[r.i] = sc[r.i] === k ? undefined : k; if (sc[r.i] === undefined) delete sc[r.i]; persist(); bar.querySelectorAll("button").forEach(x => x.className = "chipbtn"); if (sc[r.i]) b.className = "chipbtn on " + k; });
      bar.append(b);
    });
    m.append(bar); r.row.append(m);
  }
  return {
    total: 0,
    check(){ rows.forEach(show); return []; },
    reveal(){ rows.forEach(show); },
    reset(){ clear(v); clear(sc); rows.forEach(r => { r.ta.value = ""; }); }
  };
};

/* table of selects: one row per term, several columns to fill */
RENDER.passport = (sec, s, body) => {
  const v = s.v || (s.v = {}); const rows = [];
  sec.items.forEach((it, i) => {
    const head = h("div", { class: "pp-t" }, h("span", { class: "num" }, pad(i)), h("span", { html: it.t }));
    if (it.d) head.append(h("span", { class: "pp-d", html: it.d }));
    const grid = h("div", { class: "pp-g" }); const sels = [];
    sec.cols.forEach(col => {
      const key = i + "-" + col.k;
      const sel = h("select", { "aria-label": col.name + ": " + it.t.replace(/<[^>]+>/g, "") });
      sel.append(h("option", { value: "" }, "—"));
      col.opts.forEach(o => sel.append(h("option", { value: o }, o)));
      sel.value = v[key] || "";
      sel.addEventListener("change", () => { v[key] = sel.value; persist(); sel.classList.remove("ok", "bad"); fire(body); });
      grid.append(h("label", { class: "pp-c" }, h("span", {}, col.name), sel)); sels.push({ sel, col });
    });
    body.append(h("div", { class: "pp-row" }, head, grid)); rows.push({ it, sels });
  });
  return {
    total: rows.length,
    check(){ return rows.map(({ it, sels }) => {
      if (sels.every(x => !x.sel.value)){ sels.forEach(x => x.sel.classList.remove("ok", "bad")); return null; }
      let ok = true;
      sels.forEach(({ sel, col }) => { const good = sel.value === it.a[col.k]; sel.classList.toggle("ok", good); sel.classList.toggle("bad", !good); if (!good) ok = false; });
      return ok;
    }); },
    reveal(){ rows.forEach(({ it, sels }, ri) => sels.forEach(({ sel, col }) => { if (sel.value !== it.a[col.k]){ sel.value = it.a[col.k]; v[ri + "-" + col.k] = sel.value; } sel.classList.remove("bad"); sel.classList.add("ok"); })); persist(); },
    reset(){ clear(v); rows.forEach(({ sels }) => sels.forEach(({ sel }) => { sel.value = ""; sel.classList.remove("ok", "bad"); })); }
  };
};
LABEL.tf = "верно / неверно"; LABEL.short = "короткий ответ"; LABEL.openans = "развёрнутый ответ"; LABEL.passport = "разбор термина";
