
/* ---------- breaking news: rewrite each active headline in the passive before the ticker runs out ---------- */
RENDER.ticker = (sec, s, body) => {
  s.res = s.res || {}; s.done = s.done || {};
  const n = sec.items.length, LIMIT = sec.seconds || 45;
  const screen = h("div", { class: "tk-screen" });
  const live = h("div", { class: "tk-live" }, h("b", {}, "● LIVE"), h("span", { class: "tk-count" }));
  const story = h("div", { class: "tk-story" });
  const start = h("div", { class: "tk-start" });
  const inp = h("input", { class: "tk-input", type: "text", autocomplete: "off", spellcheck: "false", placeholder: "Write the passive headline…" });
  const go = h("button", { class: "btn tk-go", type: "button" }, "📡 Publish");
  const msg = h("div", { class: "tk-msg" });
  const bar = h("div", { class: "tk-bar" }, h("i", {}));
  const noT = h("input", { type: "checkbox" }); noT.checked = !!s.noTimer;
  const opts = h("label", { class: "tk-opt" }, noT, h("span", {}, " no timer"));
  const feed = h("ol", { class: "tk-feed" });
  const crawl = h("div", { class: "tk-crawl" }, h("span", {}));
  screen.append(live, story, start, h("div", { class: "tk-row" }, inp, go), bar, msg);
  body.append(screen, opts, crawl, feed);
  let cur = -1, timer = null, left = LIMIT, armed = false;
  function startT(){ if (!armed || s.noTimer || timer || cur < 0) return; armed = false; msg.textContent = ""; timer = setInterval(() => { left--; paintBar(); if (left <= 0){ stopT(); miss(true); } }, 1000); }
  inp.addEventListener("focus", startT);

  function next(){ for (let i = 0; i < n; i++) if (!s.done[i]) return i; return -1; }
  function stopT(){ if (timer){ clearInterval(timer); timer = null; } }
  function paintBar(){ const p = Math.max(0, left / LIMIT); bar.firstChild.style.width = (s.noTimer ? 100 : p * 100) + "%"; bar.classList.toggle("low", !s.noTimer && left <= 10); }
  function show(){
    stopT(); cur = next();
    const doneN = Object.keys(s.done).length;
    live.lastChild.textContent = Math.min(doneN + 1, n) + " / " + n;
    if (cur < 0){
      story.innerHTML = "📺 That’s all for tonight — every story is on air."; start.textContent = ""; inp.disabled = go.disabled = true; msg.textContent = ""; bar.style.visibility = "hidden"; paintFeed(); return;
    }
    const it = sec.items[cur];
    story.innerHTML = "<small>Reporter’s note</small>" + it.active;
    start.innerHTML = "Start with: <b>" + it.start + "</b>";
    inp.disabled = go.disabled = false; inp.value = ""; msg.textContent = ""; bar.style.visibility = "visible";
    left = LIMIT; paintBar();
    armed = true; msg.textContent = s.noTimer ? "" : "⏱ The clock starts when you click in the box.";
    paintFeed();
  }
  function miss(timeout){
    const it = sec.items[cur];
    if (s.res[cur] === undefined) s.res[cur] = false;
    s.done[cur] = "shown"; persist();
    msg.innerHTML = (timeout ? "⏰ Time’s up! " : "") + "On air: <b>" + it.answers[0] + "</b>";
    recheck(); setTimeout(show, 2200);
  }
  function submit(){
    if (cur < 0 || !inp.value.trim()) return;
    const it = sec.items[cur];
    if (matches(inp.value, it.answers)){
      if (s.res[cur] === undefined) s.res[cur] = true;
      s.done[cur] = "ok"; persist(); stopT();
      msg.innerHTML = "✅ Published!"; recheck(); setTimeout(show, 900);
    } else if (s.res[cur] === undefined){
      s.res[cur] = false; persist();
      msg.innerHTML = "❌ Not quite. " + (it.hint || "Check be + V3 and the tense.") + " Try once more.";
    } else miss(false);
  }
  go.addEventListener("click", submit);
  inp.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
  noT.addEventListener("change", () => { s.noTimer = noT.checked; persist(); if (s.noTimer) stopT(); else if (cur >= 0 && !timer){ left = LIMIT; armed = true; } paintBar(); });
  function paintFeed(){
    feed.innerHTML = "";
    const done = [];
    sec.items.forEach((it, i) => { if (!s.done[i]) return;
      const ok = s.res[i] === true;
      done.push(it.answers[0].replace(/\.$/, "").toUpperCase());
      feed.append(h("li", { class: ok ? "ok" : "bad" }, h("b", {}, ok ? "✓" : "✗"), h("span", {}, it.answers[0]))); });
    crawl.firstChild.textContent = done.length ? "BREAKING ★ " + done.join(" ★ ") + " ★" : "BREAKING ★ Stay tuned for tonight’s top stories ★";
  }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  show();
  return {
    total: n,
    check(){ return sec.items.map((it, i) => s.res[i] === undefined ? null : s.res[i]); },
    reveal(){ stopT(); sec.items.forEach((it, i) => { if (!s.done[i]){ if (s.res[i] === undefined) s.res[i] = false; s.done[i] = "shown"; } }); persist(); show(); },
    reset(){ stopT(); s.res = {}; s.done = {}; persist(); show(); }
  };
};
LABEL.ticker = "news game";
