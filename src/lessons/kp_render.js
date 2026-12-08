
/* ---------- group chat: pick the right reply, the friend answers (one try per message) ---------- */
RENDER.chat = (sec, s, body) => {
  const v = s.v || (s.v = {});
  const phone = h("div", { class: "chat-phone" });
  const head = h("div", { class: "chat-head" }, h("span", { class: "chat-av" }, sec.avatar || "🙂"), h("div", {}, h("b", {}, sec.contact || "Friend"), h("small", {}, "online")));
  const feed = h("div", { class: "chat-feed" });
  const picks = h("div", { class: "chat-picks" });
  phone.append(head, feed, picks); body.append(phone);
  const bub = (who, html, cls) => { const b = h("div", { class: "bub " + who + (cls ? " " + cls : ""), html }); feed.append(b); return b; };
  function render(anim){
    feed.innerHTML = ""; picks.innerHTML = "";
    for (let i = 0; i < sec.items.length; i++){
      const it = sec.items[i];
      bub("them", it.them);
      if (v[i] == null){
        it.options.forEach((o, k) => {
          const b = h("button", { class: "chat-opt", type: "button", html: o });
          b.addEventListener("click", () => { v[i] = k; persist(); fire(body); render(true); });
          picks.append(b);
        });
        picks.prepend(h("div", { class: "chat-hint" }, "Your reply:"));
        break;
      }
      const ok = v[i] === it.answer;
      const me = bub("me", it.options[v[i]], ok ? "ok" : "bad");
      if (anim && i === lastAnswered()) me.classList.add("pop");
      if (ok) bub("them", it.reply || "👍");
      else bub("them", "Hmm? 🤔 <span class='fix'>✓ " + it.options[it.answer] + "</span>" + (it.why ? "<small>" + it.why + "</small>" : ""), "fixmsg");
    }
    if (Object.keys(v).length >= sec.items.length) picks.append(h("div", { class: "chat-end" }, sec.end || "Chat finished — press Check."));
    feed.scrollTop = feed.scrollHeight;
  }
  const lastAnswered = () => Math.max(-1, ...Object.keys(v).map(Number));
  render(false);
  return {
    total: sec.items.length,
    check(){ return sec.items.map((it, i) => v[i] == null ? null : v[i] === it.answer); },
    reveal(){ sec.items.forEach((it, i) => { if (v[i] == null) v[i] = it.answer; }); persist(); render(false); },
    reset(){ clear(v); render(false); }
  };
};
LABEL.chat = "group chat";

/* ---------- suffix factory: send each word-crate into the right suffix machine ---------- */
RENDER.factory = (sec, s, body) => {
  const v = s.v || (s.v = {});
  const wrap = h("div", { class: "fac" });
  const belt = h("div", { class: "fac-belt" });
  const queue = h("div", { class: "fac-queue" });
  const machines = h("div", { class: "fac-machines" });
  const out = h("div", { class: "fac-out" });
  const msg = h("div", { class: "fac-msg" });
  wrap.append(h("div", { class: "fac-line" }, belt, queue), msg, machines, h("div", { class: "fac-shelf-t" }, "Finished products"), out);
  body.append(wrap);
  const cur = () => sec.items.findIndex((_, i) => v[i] == null);
  const mEls = sec.machines.map(m => {
    const b = h("button", { class: "fac-m", type: "button" }, h("span", { class: "fac-gear" }, "⚙"), h("b", {}, m));
    b.dataset.m = m; b.addEventListener("click", () => send(m)); machines.append(b); return b;
  });
  let drag = null;
  function send(m){
    const i = cur(); if (i < 0) return;
    v[i] = m; persist(); fire(body);
    const it = sec.items[i]; const ok = m === it.m;
    const mb = mEls.find(x => x.dataset.m === m); mb.classList.add("run"); setTimeout(() => mb.classList.remove("run"), 600);
    msg.innerHTML = ok ? `✅ <b>${it.w}</b> + <b>${m}</b> → <b>${it.out}</b>${it.note ? " <small>(" + it.note + ")</small>" : ""}`
                       : `❌ Not <b>${m}</b>. <b>${it.w}</b> → <b>${it.out}</b> <small>(${it.m}${it.note ? ", " + it.note : ""})</small>`;
    msg.className = "fac-msg " + (ok ? "ok" : "bad");
    render();
  }
  function render(){
    const i = cur();
    belt.innerHTML = ""; queue.innerHTML = ""; out.innerHTML = "";
    if (i >= 0){
      const c = h("div", { class: "fac-crate", role: "button", "aria-label": "word " + sec.items[i].w }, h("small", {}, String(i + 1).padStart(2, "0") + " / " + sec.items.length), h("b", {}, sec.items[i].w), h("i", {}, sec.items[i].pos || ""));
      belt.append(c); armDrag(c);
      sec.items.slice(i + 1, i + 4).forEach(n => queue.append(h("div", { class: "fac-next" }, n.w)));
    } else belt.append(h("div", { class: "fac-done" }, "🏁 All crates done — press Check."));
    sec.items.forEach((it, k) => {
      if (v[k] == null) return;
      const ok = v[k] === it.m;
      out.append(h("span", { class: "fac-prod " + (ok ? "ok" : "bad"), title: it.w + " → " + it.out }, it.out));
    });
  }
  function armDrag(c){
    c.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button !== 0) return; drag = { x: e.clientX, y: e.clientY, moved: false }; try { c.setPointerCapture(e.pointerId); } catch (_) {} });
    c.addEventListener("pointermove", e => {
      if (!drag) return;
      if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6){ drag.moved = true; drag.g = c.cloneNode(true); drag.g.classList.add("fac-ghost"); document.body.append(drag.g); }
      if (drag.moved){ e.preventDefault(); drag.g.style.left = (e.clientX - 50) + "px"; drag.g.style.top = (e.clientY - 30) + "px"; mEls.forEach(m => m.classList.toggle("over", hit(m, e))); }
    });
    const end = e => {
      if (!drag) return; const d = drag; drag = null; if (!d.moved) return;
      d.g.remove(); mEls.forEach(m => m.classList.remove("over"));
      if (e.type === "pointerup"){ const m = mEls.find(x => hit(x, e)); if (m) send(m.dataset.m); }
    };
    c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
  }
  const hit = (el, e) => { const r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
  render();
  return {
    total: sec.items.length,
    check(){ return sec.items.map((it, i) => v[i] == null ? null : v[i] === it.m); },
    reveal(){ sec.items.forEach((it, i) => { if (v[i] == null) v[i] = it.m; }); persist(); msg.textContent = ""; render(); },
    reset(){ clear(v); msg.textContent = ""; msg.className = "fac-msg"; render(); }
  };
};
LABEL.factory = "suffix factory";
