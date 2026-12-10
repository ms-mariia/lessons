
/* ---------- photo album: then & now (time slider → pick the right used-to sentence → say it) ---------- */
RENDER.album = (sec, s, body) => {
  const v = s.v || (s.v = {});            // v[i] = chosen option index (one try)
  s.said = s.said || {}; s.seen = s.seen || {};
  let page = s.page != null ? s.page : 0;
  const n = sec.items.length;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const tabs = h("div", { class: "al-tabs" });
  const book = h("div", { class: "al-book" });
  const tally = h("div", { class: "al-tally" });
  body.append(tabs, book, tally);
  function heard(t, it){
    const x = " " + norm(String(t).replace(/['’]s\b/gi, " is")) + " ";
    return (it.keys || [it.key]).some(k => x.includes(" " + norm(k) + " "));
  }
  function speak(t){
    try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9;
      const vs = speechSynthesis.getVoices().filter(vo => /en-US/i.test(vo.lang)); if (vs.length) u.voice = vs[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {}
  }
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function drawTabs(){
    tabs.innerHTML = "";
    sec.items.forEach((it, i) => {
      const done = v[i] != null, ok = done && v[i] === it.answer;
      const t = h("button", { class: "al-tab" + (i === page ? " on" : "") + (done ? (ok ? " ok" : " bad") : ""), type: "button" },
        h("span", {}, emo(it.nowIcon)), h("b", {}, it.who), s.said[i] ? h("i", {}, "🎤") : "");
      t.addEventListener("click", () => { page = i; s.page = i; persist(); draw(); });
      tabs.append(t);
    });
    const picked = sec.items.filter((_, i) => v[i] != null).length;
    const said = Object.keys(s.said).length;
    tally.textContent = "📷 " + picked + "/" + n + " pages · 🎤 " + said + "/" + n + " said";
  }
  function drawPage(){
    book.innerHTML = "";
    const i = page, it = sec.items[i];
    const pos = s.seen[i] ? 100 : (s["pos" + i] || 0);
    const left = h("div", { class: "al-card al-then" }, h("div", { class: "al-pic" }, emo(it.thenIcon)), h("div", { class: "al-cap" }, h("b", {}, it.thenYear), h("span", { html: it.thenCap })));
    const right = h("div", { class: "al-card al-now" }, h("div", { class: "al-pic" }, emo(it.nowIcon)), h("div", { class: "al-cap" }, h("b", {}, "now"), h("span", { html: it.nowCap })));
    const stage = h("div", { class: "al-stage" }, left, right);
    const range = h("input", { type: "range", min: "0", max: "100", value: String(pos), class: "al-range", "aria-label": "time machine" });
    const yr = h("div", { class: "al-years" }, h("span", {}, it.thenYear), h("span", {}, "⏳ drag the time machine"), h("span", {}, "now"));
    const paint = p => { right.style.opacity = (p / 100).toFixed(2); left.style.opacity = (1 - p / 140).toFixed(2); right.style.transform = `translateX(${(100 - p) * .25}%) rotate(${2 - p / 100 * 4}deg)`; };
    paint(pos);
    const q = h("div", { class: "al-q" });
    range.addEventListener("input", () => {
      const p = +range.value; s["pos" + i] = p; paint(p);
      if (p >= 92 && !s.seen[i]){ s.seen[i] = true; persist(); drawQ(); }
    });
    function drawQ(){
      q.innerHTML = "";
      if (!s.seen[i]){ q.append(h("p", { class: "al-hint" }, "Drag the slider to “now” to see what changed.")); return; }
      q.append(h("div", { class: "al-ask", html: "<b>1</b> Which sentence is right?" }));
      const opts = h("div", { class: "al-opts" });
      it.options.forEach((t, k) => {
        const b = h("button", { class: "al-opt", type: "button", html: t });
        if (v[i] != null){ b.disabled = true; if (k === it.answer) b.classList.add("right"); if (k === v[i] && k !== it.answer) b.classList.add("wrong"); }
        else b.addEventListener("click", () => { v[i] = k; persist(); fire(body); drawTabs(); drawQ(); });
        opts.append(b);
      });
      q.append(opts);
      if (v[i] == null) return;
      if (it.why) q.append(h("div", { class: "al-why", html: "🔎 " + it.why }));
      q.append(h("div", { class: "al-ask", html: "<b>2</b> Now say it — the whole sentence." }));
      const msg = h("div", { class: "al-msg" });
      const row = h("div", { class: "al-say" });
      if (s.said[i]){
        row.append(h("div", { class: "al-said", html: "✓ “" + it.say + "”" }), h("button", { class: "btn al-hear", type: "button", onclick: () => speak(it.say) }, "🔊"));
      } else {
        const mic = h("button", { class: "btn al-mic", type: "button" }, SR ? "🎤 Say it" : "✓ Said it");
        const ok = h("button", { class: "btn btn-soft", type: "button", title: "Your teacher heard it" }, "✓ Teacher OK");
        const done = () => { s.said[i] = true; persist(); drawTabs(); drawQ(); recheck(); };
        mic.addEventListener("click", () => {
          if (!SR){ done(); return; }
          const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5;
          mic.classList.add("rec"); mic.textContent = "● listening…"; msg.textContent = "";
          rec.onresult = e => { const alts = Array.from(e.results[0]).map(r => r.transcript); if (alts.some(t => heard(t, it))) done(); else msg.innerHTML = "I heard: “" + alts[0] + "” — try again 🙂"; };
          rec.onerror = () => { msg.textContent = "I didn’t hear you — try again, or say it to your teacher."; };
          rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Say it"; };
          try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — say it to your teacher."; }
        });
        ok.addEventListener("click", done);
        row.append(mic, ok);
      }
      q.append(row, msg);
      const next = sec.items.findIndex((_, j) => v[j] == null || !s.said[j]);
      if (s.said[i]) q.append(next >= 0 && next !== i
        ? h("button", { class: "btn al-next", type: "button", onclick: () => { page = next; s.page = next; persist(); draw(); } }, "Next page →")
        : (next < 0 ? h("div", { class: "al-end" }, "📒 Album finished — press Check.") : ""));
    }
    drawQ();
    book.append(h("div", { class: "al-head" }, h("small", {}, "PAGE " + (i + 1) + " / " + n), h("b", {}, it.who)), stage, range, yr, q);
  }
  function draw(){ drawTabs(); drawPage(); }
  draw();
  return {
    total: n * 2,
    check(){ const r = []; sec.items.forEach((it, i) => r.push(v[i] == null ? null : v[i] === it.answer)); sec.items.forEach((it, i) => r.push(s.said[i] ? true : null)); return r; },
    reveal(){ sec.items.forEach((it, i) => { s.seen[i] = true; if (v[i] == null) v[i] = it.answer; }); persist(); draw(); },
    reset(){ clear(v); s.said = {}; s.seen = {}; for (let i = 0; i < n; i++) delete s["pos" + i]; page = 0; s.page = 0; persist(); draw(); }
  };
};
LABEL.album = "photo album";
