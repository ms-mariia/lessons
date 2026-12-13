
/* ---------- grocery cart: pick a / an / some / a piece of … for each product, fill the receipt, then read it out loud ---------- */
RENDER.cart = (sec, s, body) => {
  s.res = s.res || {}; s.wrong = s.wrong || {}; s.said = s.said || false;
  const L = sec.items, n = L.length;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const wrap = h("div", { class: "gc-wrap" });
  const shelf = h("div", { class: "gc-shelf" });
  const side = h("div", { class: "gc-side" });
  wrap.append(shelf, side); body.append(wrap);
  const solved = i => s.res[i] === "first" || s.res[i] === "late";
  const phrase = i => L[i].answer + " " + L[i].word;
  function recheck(){ if (!s.checked) return; const b = body.parentElement && body.parentElement.querySelector(".btn-check"); if (b) b.click(); }
  function speak(t){
    try {
      const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9;
      const vs = speechSynthesis.getVoices().filter(v => /en-US/i.test(v.lang)); if (vs.length) u.voice = vs[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (_) {}
  }
  let open = null;

  function paintShelf(){
    shelf.innerHTML = "";
    shelf.append(h("div", { class: "gc-sign" }, h("span", {}, "🛒"), " ", sec.store || "Corner Market"));
    const grid = h("div", { class: "gc-grid" });
    L.forEach((p, i) => {
      const done = solved(i);
      const card = h("div", { class: "gc-item" + (done ? " in" : "") + (open === i ? " open" : "") + (s.res[i] === "late" ? " late" : "") });
      const top = h("button", { class: "gc-prod", type: "button", disabled: done, "aria-label": p.word },
        h("span", { class: "gc-img" }, emo(p.img)),
        h("span", { class: "gc-word" }, done ? phrase(i) : "___ " + p.word),
        h("span", { class: "gc-tag" }, done ? "✓" : "?"));
      top.addEventListener("click", () => { open = open === i ? null : i; paintShelf(); });
      card.append(top);
      if (open === i && !done){
        const opts = h("div", { class: "gc-opts" });
        p.options.forEach(o => {
          const tried = (s.wrong[i] || []).includes(o);
          const b = h("button", { class: "gc-opt" + (tried ? " no" : ""), type: "button", disabled: tried }, o);
          b.addEventListener("click", () => {
            if (o === p.answer){ s.res[i] = (s.wrong[i] || []).length ? "late" : "first"; open = null; persist(); paint(); recheck(); }
            else { (s.wrong[i] = s.wrong[i] || []).push(o); persist(); b.classList.add("shake"); setTimeout(paintShelf, 380); }
          });
          opts.append(b);
        });
        card.append(opts);
        if ((s.wrong[i] || []).length) card.append(h("div", { class: "gc-tip", html: p.tip || "Count it or not? Vowel <b>sound</b>?" }));
      }
      grid.append(card);
    });
    shelf.append(grid);
  }

  function paintSide(){
    side.innerHTML = "";
    const got = L.map((p, i) => i).filter(solved);
    const rc = h("div", { class: "gc-receipt" },
      h("div", { class: "gc-rh" }, (sec.store || "Corner Market").toUpperCase()),
      h("div", { class: "gc-rsub" }, "SHOPPING LIST"),
      h("div", { class: "gc-rline dash" }));
    if (!got.length) rc.append(h("div", { class: "gc-empty" }, "Tap a product on the shelf."));
    got.forEach((i, k) => rc.append(h("div", { class: "gc-rline" }, h("span", {}, String(k + 1).padStart(2, "0")), h("b", {}, phrase(i)), h("i", {}, s.res[i] === "first" ? "+1" : "·"))));
    rc.append(h("div", { class: "gc-rline dash" }), h("div", { class: "gc-rtot" }, h("span", {}, "ITEMS"), h("b", {}, got.length + " / " + n)));
    side.append(rc);
    if (got.length === n){
      const msg = h("div", { class: "gc-msg" });
      const list = "I need " + L.map((p, i) => phrase(i)).slice(0, -1).join(", ") + " and " + phrase(n - 1) + ".";
      const box = h("div", { class: "gc-say" + (s.said ? " said" : "") });
      if (s.said){
        const hear = h("button", { class: "btn btn-soft", type: "button" }, "🔊");
        hear.addEventListener("click", () => speak(list));
        box.append(h("b", {}, "✓ You read your list out loud!"), hear);
      } else {
        const mic = h("button", { class: "btn gc-mic", type: "button" }, SR ? "🎤 Read your list" : "✓ I read it");
        const ok = h("button", { class: "btn btn-soft", type: "button", hidden: !SR }, "✓ Teacher OK");
        function done(){ s.said = true; persist(); paint(); recheck(); }
        mic.addEventListener("click", () => {
          if (!SR){ done(); return; }
          const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5;
          mic.classList.add("rec"); mic.textContent = "● listening…"; msg.textContent = "";
          let gotR = false;
          rec.onresult = e => {
            gotR = true;
            const alts = Array.from(e.results[0]).map(r => " " + norm(r.transcript) + " ");
            const best = Math.max(...alts.map(x => L.filter((p, i) => x.includes(" " + norm(phrase(i)) + " ")).length));
            if (best >= Math.min(5, n)) done(); else msg.innerHTML = "I heard " + best + " of your items — say them with <b>a / an / some</b> 🙂";
          };
          rec.onerror = e => { msg.textContent = e.error === "not-allowed" || e.error === "service-not-allowed" ? "Allow the microphone (🔒 next to the address) — or read it to your teacher." : "I didn’t hear you — try again."; };
          rec.onend = () => { mic.classList.remove("rec"); mic.textContent = "🎤 Read your list"; if (!gotR && !msg.textContent) msg.textContent = "I didn’t hear you — try again."; };
          try { rec.start(); } catch (_) { msg.textContent = "The mic doesn’t work here — read it to your teacher."; }
        });
        ok.addEventListener("click", done);
        box.append(h("div", { class: "gc-sayq", html: "🗣 Read your list out loud: <i>“I need an …, some … and a …”</i>" }), h("div", { class: "gc-sayb" }, mic, ok), msg);
      }
      side.append(box);
    }
  }
  function paint(){ paintShelf(); paintSide(); }
  paint();
  return {
    total: n + 2,
    check(){
      return L.map((p, i) => s.res[i] === "first" ? true : s.res[i] === "late" ? false : null).concat([s.said ? true : null, s.said ? true : null]);
    },
    reveal(){ L.forEach((p, i) => { if (!solved(i)) s.res[i] = "late"; }); open = null; persist(); paint(); },
    reset(){ s.res = {}; s.wrong = {}; s.said = false; open = null; persist(); paint(); }
  };
};
LABEL.cart = "shopping game";
