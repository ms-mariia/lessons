
/* ---------- survival story: pick the right tense to move on, then make the safe choice ---------- */
RENDER.story = (sec, s, body) => {
  s.g = s.g || {}; s.gt = s.gt || {}; s.d = s.d || {}; s.dt = s.dt || {}; s.pick = s.pick || {};
  if (s.cur == null) s.cur = 0; if (!s.phase) s.phase = "g";
  const S = sec.steps, n = S.length, decIdx = S.map((st, i) => st.choice ? i : -1).filter(i => i >= 0);
  const top = h("div", { class: "sv-top" });
  const prog = h("div", { class: "sv-prog" }, h("i"));
  const tally = h("span");
  top.append(h("span", {}, "🧭"), prog, tally);
  const log = h("div", { class: "sv-log" });
  const now = h("div", { class: "sv-now" });
  body.append(h("div", { class: "sv-wrap" }, top, log, now));
  const fill = (st, cls) => st.text.replace("___", `<b class="v ${cls || ""}">${st.options[st.answer]}</b>`);
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function paint(){
    const done = Math.min(s.cur, n);
    prog.firstChild.style.width = (done / n * 100) + "%";
    const gOk = S.filter((x, i) => s.g[i] === true).length, dOk = decIdx.filter(i => s.d[i] === true).length;
    tally.innerHTML = `step <b>${Math.min(s.cur + 1, n)}</b>/${n} · grammar ✓ <b>${gOk}</b> · safe choices ✓ <b>${dOk}</b>`;
    log.innerHTML = "";
    const upto = s.revealed ? n : s.cur;
    for (let i = 0; i < upto; i++){
      const st = S[i], row = h("div", { class: "sv-done" });
      row.append(emo(st.icon || "compass"));
      const t = h("div", { html: fill(st, s.g[i] === false ? "miss" : "") + (st.after ? " " + st.after : "") });
      if (st.choice){
        const ok = st.choice.options.find(o => o.ok);
        t.append(h("span", { class: "dec", html: "✅ " + ok.t }));
      }
      row.append(t); log.append(row);
    }
    now.innerHTML = "";
    if (s.cur >= n || s.revealed){
      const end = h("div", { class: "sv-end" }, h("b", { class: "ttl" }, sec.endTitle || "You survived!"), h("div", { html: sec.ending || "" }));
      if (sec.retell) end.append(h("div", { class: "sv-retell", html: sec.retell }));
      now.append(end); now.style.boxShadow = "none"; now.style.border = "0"; now.style.padding = "0"; return;
    }
    now.removeAttribute("style");
    const st = S[s.cur];
    now.append(h("div", { class: "sv-ic" }, emo(st.icon || "compass"), h("span", {}, st.place || ("Scene " + (s.cur + 1)))));
    if (s.phase === "g"){
      now.append(h("div", { class: "sv-txt", html: st.text.replace("___", '<span class="gap">?</span>') }));
      const opts = h("div", { class: "sv-opts" });
      shuffle(st.options.map((o, k) => ({ o, k })), LESSON.id + sec.title + s.cur).forEach(({ o, k }) => {
        const b = h("button", { type: "button" }, o);
        b.addEventListener("click", () => {
          if (k === st.answer){
            if (s.g[s.cur] == null) s.g[s.cur] = !s.gt[s.cur];
            s.phase = st.choice ? "d" : "g"; if (!st.choice) s.cur++;
            persist(); paint(); recheck();
          } else { s.gt[s.cur] = true; if (s.g[s.cur] == null) s.g[s.cur] = false; persist(); b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); }
        });
        opts.append(b);
      });
      now.append(opts);
    } else {
      now.append(h("div", { class: "sv-txt", html: fill(st) + (st.after ? " " + st.after : "") }));
      now.append(h("div", { class: "sv-q" }, "⚠️ " + st.choice.q));
      const opts = h("div", { class: "sv-opts dec" }), warn = h("div", { class: "sv-warn", hidden: true });
      st.choice.options.forEach(o => {
        const b = h("button", { type: "button" }, o.t);
        b.addEventListener("click", () => {
          if (o.ok){
            if (s.d[s.cur] == null) s.d[s.cur] = !s.dt[s.cur];
            warn.hidden = false; warn.className = "sv-warn ok"; warn.innerHTML = "✅ " + o.msg;
            opts.querySelectorAll("button").forEach(x => x.disabled = true);
            const next = h("button", { class: "btn", type: "button", style: "margin-top:8px" }, s.cur + 1 < n ? "Next →" : "Finish");
            next.addEventListener("click", () => { s.cur++; s.phase = "g"; persist(); paint(); recheck(); });
            now.append(next); persist(); recheck();
          } else { s.dt[s.cur] = true; if (s.d[s.cur] == null) s.d[s.cur] = false; persist(); warn.hidden = false; warn.className = "sv-warn"; warn.innerHTML = o.msg; b.classList.add("no"); b.disabled = true; }
        });
        opts.append(b);
      });
      now.append(opts, warn);
    }
  }
  paint();
  return {
    total: n + decIdx.length,
    check(){ return S.map((x, i) => s.g[i] == null ? null : s.g[i]).concat(decIdx.map(i => s.d[i] == null ? null : s.d[i])); },
    reveal(){ s.revealed = true; persist(); paint(); },
    reset(){ s.g = {}; s.gt = {}; s.d = {}; s.dt = {}; s.cur = 0; s.phase = "g"; s.revealed = false; persist(); paint(); }
  };
};
LABEL.story = "story game";
