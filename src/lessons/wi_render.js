
/* ---------- question-tag ping-pong: return the right tag before the timer runs out ---------- */
RENDER.pingpong = (sec, s, body) => {
  s.r = s.r || {}; if (s.cur == null) s.cur = 0; if (s.relaxed == null) s.relaxed = false;
  const B = sec.balls, n = B.length, SEC = sec.seconds || 12;
  let timer = null, left = SEC, answered = false, live = false;
  const wrap = h("div", { class: "pp-wrap" });
  const score = h("div", { class: "pp-score" });
  const mode = h("label", { class: "pp-mode" });
  const cb = h("input", { type: "checkbox" }); cb.checked = s.relaxed;
  mode.append(cb, document.createTextNode(" no timer"));
  cb.addEventListener("change", () => { s.relaxed = cb.checked; persist(); if (!answered) paint(); });
  const head = h("div", { class: "pp-head" }, score, mode);
  const table = h("div", { class: "pp-table" });
  const ball = h("i", { class: "pp-ball" });
  table.append(h("span", { class: "pp-side l" }, "🤖 Bot"), h("span", { class: "pp-net" }), h("span", { class: "pp-side r" }, "You 🏓"), ball);
  const bar = h("div", { class: "pp-time" }, h("i"));
  const card = h("div", { class: "pp-card" });
  wrap.append(head, table, bar, card);
  body.append(wrap);
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function stop(){ if (timer){ clearInterval(timer); timer = null; } }
  function tally(){
    const you = Object.values(s.r).filter(v => v === true).length, bot = Object.values(s.r).filter(v => v === false).length;
    score.innerHTML = `rally <b>${Math.min(s.cur + 1, n)}</b>/${n} · You <b>${you}</b> : <b>${bot}</b> Bot`;
  }
  function full(b){ return b.s.replace("___", `<b class="tag">${b.options[b.answer]}</b>`); }
  function paint(){
    stop(); tally(); card.innerHTML = ""; answered = false;
    ball.className = "pp-ball";
    if (s.cur >= n || s.revealed){
      bar.style.visibility = "hidden";
      const end = h("div", { class: "pp-end" }, h("b", {}, s.revealed ? "All the right tags" : "Game over!"));
      const ol = h("ol", { class: "pp-list" });
      B.forEach((b, i) => ol.append(h("li", { class: s.r[i] === false ? "miss" : "", html: full(b) })));
      end.append(ol, h("p", { class: "pp-say", html: sec.after || "🎤 Now read each line aloud: <b>falling ↘</b> tone = you’re sure, <b>rising ↗</b> = it’s a real question." }));
      card.append(end); return;
    }
    const b = B[s.cur];
    if (!live){
      bar.style.visibility = "hidden";
      const go = h("button", { class: "btn pp-go", type: "button" }, s.cur ? "🏓 Serve the next ball" : "🏓 Serve!");
      go.addEventListener("click", () => { live = true; paint(); });
      card.append(h("p", { class: "pp-ready", html: sec.ready || "Ready? The bot serves a sentence — you hit back the right <b>question tag</b>." }), go);
      return;
    }
    bar.style.visibility = s.relaxed ? "hidden" : "visible";
    void ball.offsetWidth; ball.classList.add("serve");
    card.append(h("div", { class: "pp-serve" }, h("span", { class: "who" }, "🤖 serves:"), h("div", { class: "pp-s", html: b.s.replace("___", '<span class="gap">?</span>') })));
    const opts = h("div", { class: "pp-opts" }), fb = h("div", { class: "pp-fb" });
    shuffle(b.options.map((o, k) => ({ o, k })), LESSON.id + sec.title + s.cur).forEach(({ o, k }) => {
      const btn = h("button", { type: "button" }, o);
      btn.addEventListener("click", () => hit(k, btn, opts, fb));
      opts.append(btn);
    });
    card.append(opts, fb);
    if (!s.relaxed){
      left = SEC; bar.firstChild.style.width = "100%";
      timer = setInterval(() => {
        left -= 0.1; bar.firstChild.style.width = Math.max(0, left / SEC * 100) + "%";
        if (left <= 0){ stop(); miss(opts, fb, "⏱ Too slow!"); }
      }, 100);
    }
  }
  function next(fb){
    const nx = h("button", { class: "btn", type: "button" }, s.cur + 1 < n ? "Next serve →" : "Finish");
    nx.addEventListener("click", () => { s.cur++; live = true; persist(); paint(); });
    fb.append(nx);
  }
  function lock(opts, k){
    opts.querySelectorAll("button").forEach(x => { x.disabled = true; if (x.textContent === B[s.cur].options[B[s.cur].answer]) x.classList.add("ok"); });
  }
  function hit(k, btn, opts, fb){
    if (answered) return; answered = true; stop();
    const b = B[s.cur];
    if (k === b.answer){
      if (s.r[s.cur] == null) s.r[s.cur] = true;
      ball.className = "pp-ball back"; btn.classList.add("ok");
      fb.innerHTML = `<div class="pp-line">✅ ${full(b)}</div>` + (b.reply ? `<div class="pp-reply">🤖 ${b.reply}</div>` : "");
    } else {
      if (s.r[s.cur] == null) s.r[s.cur] = false;
      ball.className = "pp-ball out"; btn.classList.add("no");
      fb.innerHTML = `<div class="pp-line">❌ Out! ${full(b)}</div>` + (b.why ? `<div class="pp-why">${b.why}</div>` : "");
    }
    lock(opts); persist(); tally(); next(fb); recheck();
  }
  function miss(opts, fb, msg){
    if (answered) return; answered = true;
    const b = B[s.cur];
    if (s.r[s.cur] == null) s.r[s.cur] = false;
    ball.className = "pp-ball out";
    fb.innerHTML = `<div class="pp-line">${msg} ${full(b)}</div>` + (b.why ? `<div class="pp-why">${b.why}</div>` : "");
    lock(opts); persist(); tally(); next(fb); recheck();
  }
  paint();
  return {
    total: n,
    check(){ return B.map((b, i) => s.r[i] == null ? null : s.r[i]); },
    reveal(){ stop(); s.revealed = true; persist(); paint(); },
    reset(){ stop(); live = false; s.r = {}; s.cur = 0; s.revealed = false; persist(); paint(); }
  };
};
LABEL.pingpong = "ping-pong game";
