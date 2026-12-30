/* Mon carnet : schémas du tuteur, activités interactives et simulations.
   window.LABO = { schema(obj) -> html, list(compId) -> activités, run(el, act, done) } */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const h = (tag, attrs = {}, html = "") => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === "class") e.className = v; else if (k.startsWith("on")) e[k] = v; else e.setAttribute(k, v); } if (html) e.innerHTML = html; return e; };
  const fr = (n) => String(Math.round(n * 100) / 100).replace(".", ",").replace(/^-/, "−");
  const SVGNS = "http://www.w3.org/2000/svg";
  const OK = "#1f8a4c", KO = "#c2410c";

  const css = `
.lb-card{border:2px solid var(--line);border-radius:14px;padding:14px 16px;margin:10px 0;background:var(--paper)}
.lb-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:12px 0}
.lb-list button{text-align:left;border:2px solid var(--line);border-radius:14px;background:var(--paper);padding:12px 14px;min-height:64px;font-weight:700;color:var(--ink)}
.lb-list button small{display:block;font-weight:600;color:var(--muted);margin-top:4px}
.lb-list button.done{border-color:${OK}}
.lb-btns{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.lb-b{border:2px solid var(--line);background:var(--paper);color:var(--ink);border-radius:12px;padding:10px 14px;min-height:46px;font-weight:700;font-size:16px;text-align:left}
.lb-b.sel{border-color:var(--blue);background:var(--blues);color:var(--blue)}
.lb-b.ok{border-color:${OK};background:#e3f5ea;color:#145c33}
.lb-b.ko{border-color:${KO};background:#fde9dd;color:#8a2e06}
.lb-b:disabled{opacity:1}
.lb-cols{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.lb-cols .lb-b{width:100%}
.lb-row{display:flex;align-items:center;gap:8px;border:2px solid var(--line);border-radius:12px;padding:6px 8px;margin:6px 0;background:var(--paper)}
.lb-row span{flex:1;font-weight:600}
.lb-row .d{color:var(--muted);font-weight:700;font-size:14px}
.lb-row.ok{border-color:${OK}}.lb-row.ko{border-color:${KO}}
.lb-ar{min-width:44px;min-height:40px;border:2px solid var(--line);border-radius:10px;background:var(--bg);font-size:18px;color:var(--ink)}
.lb-fb{margin:10px 0;padding:10px 12px;border-radius:12px;font-weight:600}
.lb-fb.ok{background:#e3f5ea;color:#145c33}.lb-fb.ko{background:#fde9dd;color:#8a2e06}
.lb-big{font-size:20px;font-weight:800;margin:10px 0}
.lb-svg{width:100%;max-width:560px;display:block;margin:8px auto;touch-action:none;user-select:none}
.lb-svg text{font:600 13px system-ui,sans-serif;fill:var(--ink)}
.lb-sl{display:flex;align-items:center;gap:10px;margin:8px 0;flex-wrap:wrap}
.lb-sl input[type=range]{flex:1;min-width:160px}
.lb-sl b{min-width:70px}
.lb-step{display:inline-flex;align-items:center;gap:6px}
.lb-step button{width:40px;height:40px;border-radius:10px;border:2px solid var(--line);background:var(--paper);font-size:20px;font-weight:800;color:var(--ink)}
.lb-in{width:110px;font-size:18px;padding:8px;border:2px solid var(--line);border-radius:10px}
.lb-score{font-weight:800;color:var(--blue)}
/* Schémas */
.sch{border:2px solid var(--line);border-radius:14px;padding:10px 14px;margin:10px 0;background:var(--paper);color:var(--ink)}
.sch h4{margin:2px 0 8px;font-size:16px}
.sch-frise{list-style:none;margin:0;padding:0 0 0 18px;border-left:3px solid var(--blue)}
.sch-frise li{position:relative;margin:0 0 10px;padding-left:10px}
.sch-frise li::before{content:"";position:absolute;left:-27px;top:5px;width:14px;height:14px;border-radius:50%;background:var(--blue);border:3px solid var(--paper)}
.sch-frise b{display:block;color:var(--blue)}
.sch-et{display:flex;flex-direction:column;align-items:stretch;gap:0}
.sch-et div{border:2px solid var(--blue);background:var(--blues);border-radius:10px;padding:8px 12px;font-weight:600}
.sch-et i{display:block;text-align:center;font-style:normal;color:var(--blue);font-size:20px;line-height:1.3}
.sch-cm{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.sch-cm .c{grid-column:1/-1;justify-self:center;background:var(--blue);color:#fff;border-radius:999px;padding:6px 16px;font-weight:800}
.sch-cm .b{border:2px solid var(--line);border-radius:10px;padding:8px 10px}
.sch-cm .b b{color:var(--blue)}
.sch-cm ul,.sch-co ul{margin:4px 0 0;padding-left:18px}
.sch-co{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}
.sch-co>div{border:2px solid var(--line);border-radius:10px;padding:8px 10px}
.sch-co b{color:var(--blue)}
.sch svg{width:100%;max-width:420px;display:block;margin:0 auto}
.sch svg text{font:600 13px system-ui,sans-serif;fill:var(--ink)}
.sch-wait{color:var(--muted);font-style:italic}
`;
  document.head.appendChild(h("style", {}, css));

  /* ================= Schémas du tuteur ================= */
  const list = (a) => "<ul>" + (a || []).slice(0, 8).map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
  function figure(o) {
    const P = o.points || {};
    const names = Object.keys(P).filter((k) => Array.isArray(P[k]) && P[k].length === 2 && P[k].every(Number.isFinite));
    const cs = (o.cercles || []).filter((c) => P[c.centre] && c.rayon > 0);
    if (!names.length) return "";
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    names.forEach((n) => { x0 = Math.min(x0, P[n][0]); x1 = Math.max(x1, P[n][0]); y0 = Math.min(y0, P[n][1]); y1 = Math.max(y1, P[n][1]); });
    cs.forEach((c) => { const [x, y] = P[c.centre]; x0 = Math.min(x0, x - c.rayon); x1 = Math.max(x1, x + c.rayon); y0 = Math.min(y0, y - c.rayon); y1 = Math.max(y1, y + c.rayon); });
    const W = 400, H = 280, pad = 34, sx = (W - 2 * pad) / Math.max(1e-6, x1 - x0), sy = (H - 2 * pad) / Math.max(1e-6, y1 - y0), s = Math.min(sx, sy, 60);
    const cx = (W - s * (x1 - x0)) / 2, cy = (H - s * (y1 - y0)) / 2;
    const X = (x) => cx + (x - x0) * s, Y = (y) => H - (cy + (y - y0) * s);
    let g = "";
    (o.polygones || []).forEach((poly) => { const pts = poly.filter((n) => P[n]); if (pts.length > 2) g += `<polygon points="${pts.map((n) => X(P[n][0]) + "," + Y(P[n][1])).join(" ")}" fill="var(--blues)" stroke="var(--blue)" stroke-width="2"/>`; });
    cs.forEach((c) => { g += `<circle cx="${X(P[c.centre][0])}" cy="${Y(P[c.centre][1])}" r="${c.rayon * s}" fill="none" stroke="var(--blue)" stroke-width="2"/>`; });
    (o.segments || []).forEach((sg) => {
      const [a, b, t] = sg; if (!P[a] || !P[b]) return;
      const ax = X(P[a][0]), ay = Y(P[a][1]), bx = X(P[b][0]), by = Y(P[b][1]);
      g += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="var(--ink)" stroke-width="2" ${sg[3] === "pointille" ? 'stroke-dasharray="6 5"' : ""}/>`;
      if (t) { const mx = (ax + bx) / 2, my = (ay + by) / 2, dx = by - ay, dy = ax - bx, L = Math.hypot(dx, dy) || 1; g += `<text x="${mx + (dx / L) * 14}" y="${my + (dy / L) * 14 + 4}" text-anchor="middle">${esc(t)}</text>`; }
    });
    (o.angles || []).forEach((an) => {
      const S = P[an.sommet], A = P[an.de], B = P[an.a]; if (!S || !A || !B) return;
      const sx2 = X(S[0]), sy2 = Y(S[1]);
      const a1 = Math.atan2(Y(A[1]) - sy2, X(A[0]) - sx2), a2 = Math.atan2(Y(B[1]) - sy2, X(B[0]) - sx2);
      let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const r = 22;
      if (an.droit) { const u = [Math.cos(a1), Math.sin(a1)], v = [Math.cos(a2), Math.sin(a2)], k = 12; g += `<path d="M${sx2 + u[0] * k} ${sy2 + u[1] * k} L${sx2 + (u[0] + v[0]) * k} ${sy2 + (u[1] + v[1]) * k} L${sx2 + v[0] * k} ${sy2 + v[1] * k}" fill="none" stroke="#c2410c" stroke-width="2"/>`; }
      else g += `<path d="M${sx2 + Math.cos(a1) * r} ${sy2 + Math.sin(a1) * r} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${sx2 + Math.cos(a1 + d) * r} ${sy2 + Math.sin(a1 + d) * r}" fill="none" stroke="#c2410c" stroke-width="2"/>`;
      if (an.texte) { const m = a1 + d / 2; g += `<text x="${sx2 + Math.cos(m) * 40}" y="${sy2 + Math.sin(m) * 40 + 4}" text-anchor="middle" style="fill:#c2410c">${esc(an.texte)}</text>`; }
    });
    const mx = names.reduce((t, n) => t + X(P[n][0]), 0) / names.length, my = names.reduce((t, n) => t + Y(P[n][1]), 0) / names.length;
    names.forEach((n) => {
      const px = X(P[n][0]), py = Y(P[n][1]), dx = px - mx, dy = py - my, L = Math.hypot(dx, dy) || 1;
      g += `<circle cx="${px}" cy="${py}" r="3.5" fill="var(--ink)"/><text x="${px + (dx / L) * 15}" y="${py + (dy / L) * 15 + 5}" text-anchor="middle">${esc(n)}</text>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Figure">${g}</svg>`;
  }
  function barres(o) {
    const it = (o.items || []).filter((x) => Array.isArray(x) && Number.isFinite(+x[1])).slice(0, 10);
    if (!it.length) return "";
    const W = 400, H = 220, max = Math.max(...it.map((x) => +x[1]), 1), bw = (W - 40) / it.length;
    let g = `<line x1="30" y1="${H - 30}" x2="${W - 6}" y2="${H - 30}" stroke="var(--ink)"/>`;
    it.forEach(([l, v], i) => { const bh = ((H - 60) * v) / max, x = 34 + i * bw; g += `<rect x="${x + 4}" y="${H - 30 - bh}" width="${bw - 8}" height="${bh}" rx="4" fill="var(--blue)"/><text x="${x + bw / 2}" y="${H - 30 - bh - 6}" text-anchor="middle">${esc(fr(+v))}${esc(o.unite || "")}</text><text x="${x + bw / 2}" y="${H - 12}" text-anchor="middle">${esc(String(l).slice(0, 12))}</text>`; });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagramme en barres">${g}</svg>`;
  }
  function schema(o) {
    if (!o || typeof o !== "object") return "";
    const t = o.titre ? `<h4>${esc(o.titre)}</h4>` : "";
    let body = "";
    if (o.type === "frise") body = `<ol class="sch-frise">${(o.items || []).slice(0, 12).map((x) => `<li><b>${esc(x.date)}</b>${esc(x.texte)}</li>`).join("")}</ol>`;
    else if (o.type === "etapes") body = `<div class="sch-et">${(o.items || []).slice(0, 10).map((x, i, a) => `<div>${esc(x)}</div>${i < a.length - 1 ? "<i>↓</i>" : o.cycle ? "<i>↻ et le cycle recommence</i>" : ""}`).join("")}</div>`;
    else if (o.type === "carte") body = `<div class="sch-cm"><span class="c">${esc(o.centre)}</span>${(o.branches || []).slice(0, 6).map((b) => `<div class="b"><b>${esc(b.titre)}</b>${list(b.items)}</div>`).join("")}</div>`;
    else if (o.type === "compare") body = `<div class="sch-co">${(o.colonnes || []).slice(0, 4).map((c) => `<div><b>${esc(c.titre)}</b>${list(c.items)}</div>`).join("")}</div>`;
    else if (o.type === "figure") body = figure(o);
    else if (o.type === "barres") body = barres(o);
    return body ? `<div class="sch">${t}${body}</div>` : "";
  }

  /* ================= Activités génériques ================= */
  function feedback(el, ok, txt) { const f = h("div", { class: "lb-fb " + (ok ? "ok" : "ko") }, esc(txt)); el.append(f); return f; }
  function finish(el, score, total, done, again) {
    const p = total ? Math.round((score / total) * 100) : 100;
    const msg = p >= 90 ? "Bravo, c'est maîtrisé !" : p >= 60 ? "Bien joué, encore un petit effort." : "Pas grave : refais-la, tu vas progresser.";
    const box = h("div", { class: "lb-card" }, `<p class="lb-big">${total ? score + " / " + total : "Terminé"}</p><p>${msg}</p>`);
    const row = h("div", { class: "lb-btns" });
    row.append(h("button", { type: "button", class: "btn", onclick: again }, "Recommencer"));
    box.append(row); el.append(box); box.scrollIntoView({ block: "nearest", behavior: "smooth" });
    done && done(score, total);
  }

  function paires(el, a, done) {
    el.innerHTML = `<p>${esc(a.consigne || "Touche un élément à gauche, puis celui qui va avec à droite.")}</p>`;
    const items = shuffle(a.items).slice(0, 8), right = shuffle(items.map((x, i) => i));
    const cols = h("div", { class: "lb-cols" }), L = h("div"), R = h("div"); cols.append(L, R); el.append(cols);
    let sel = null, err = 0, found = 0;
    const lb = items.map((x, i) => { const b = h("button", { type: "button", class: "lb-b" }, esc(x[0])); b.style.margin = "0 0 8px"; b.onclick = () => { if (b.disabled) return; lb.forEach((y) => y.classList.remove("sel")); sel = i; b.classList.add("sel"); }; L.append(b); return b; });
    right.forEach((i) => {
      const b = h("button", { type: "button", class: "lb-b" }, esc(items[i][1])); b.style.margin = "0 0 8px";
      b.onclick = () => {
        if (sel === null || b.disabled) return;
        if (sel === i || String(items[sel][1]).trim() === String(items[i][1]).trim() && !lb[sel].disabled) { const k = sel; b.classList.add("ok"); lb[k].classList.remove("sel"); lb[k].classList.add("ok"); b.disabled = lb[k].disabled = true; sel = null; if (++found === items.length) finish(el, Math.max(0, items.length - err), items.length, done, () => paires(el, a, done)); }
        else { err++; b.classList.add("ko"); setTimeout(() => b.classList.remove("ko"), 600); }
      };
      R.append(b);
    });
  }

  function ordre(el, a, done) {
    el.innerHTML = `<p>${esc(a.consigne || "Remets dans le bon ordre avec les flèches, puis vérifie.")}</p>`;
    const good = a.items.map((x) => (Array.isArray(x) ? x : [x]));
    let cur = shuffle(good.map((x, i) => i)); if (cur.every((v, i) => v === i)) cur.reverse();
    const box = h("div"); el.append(box);
    let checked = false;
    const same = (gi, pos) => gi === pos || (good[gi][1] && good[gi][1] === good[pos][1]);
    const draw = () => {
      box.innerHTML = "";
      cur.forEach((gi, pos) => {
        const r = h("div", { class: "lb-row" + (checked ? (same(gi, pos) ? " ok" : " ko") : "") });
        const up = h("button", { type: "button", class: "lb-ar", "aria-label": "Monter" }, "▲"), dn = h("button", { type: "button", class: "lb-ar", "aria-label": "Descendre" }, "▼");
        up.disabled = pos === 0 || checked; dn.disabled = pos === cur.length - 1 || checked;
        up.onclick = () => { [cur[pos - 1], cur[pos]] = [cur[pos], cur[pos - 1]]; draw(); };
        dn.onclick = () => { [cur[pos + 1], cur[pos]] = [cur[pos], cur[pos + 1]]; draw(); };
        r.append(h("span", {}, esc(good[gi][0]) + (checked && good[gi][1] ? ` <span class="d">· ${esc(good[gi][1])}</span>` : "")), up, dn);
        box.append(r);
      });
    };
    draw();
    const bt = h("button", { type: "button", class: "btn" }, "Vérifier"); el.append(bt);
    bt.onclick = () => {
      checked = true; draw(); bt.remove();
      const sc = cur.filter((g, p) => same(g, p)).length;
      if (sc < cur.length) {
        feedback(el, false, `${sc} élément${sc > 1 ? "s" : ""} bien placé${sc > 1 ? "s" : ""} sur ${cur.length}. Voici le bon ordre :`);
        el.append(h("ol", {}, good.map((x) => `<li>${esc(x[0])}${x[1] ? " — <b>" + esc(x[1]) + "</b>" : ""}</li>`).join("")));
      } else feedback(el, true, "Tout est dans le bon ordre !");
      if (a.retenir) el.append(h("p", {}, "<b>À retenir :</b> " + esc(a.retenir)));
      finish(el, sc, cur.length, done, () => ordre(el, a, done));
    };
  }

  function classer(el, a, done, cats) {
    cats = cats || a.cats;
    const items = shuffle(a.items).slice(0, 10); let i = 0, sc = 0;
    const step = () => {
      el.innerHTML = `<p>${esc(a.consigne || "Range chaque élément dans la bonne catégorie.")} <span class="lb-score">${i + 1} / ${items.length}</span></p>`;
      const it = items[i];
      el.append(h("div", { class: "lb-big" }, esc(it[0])));
      const row = h("div", { class: "lb-btns" }); el.append(row);
      cats.forEach((c, ci) => {
        const b = h("button", { type: "button", class: "lb-b" }, esc(c));
        b.onclick = () => {
          const good = (typeof it[1] === "boolean" ? (it[1] ? 0 : 1) : it[1]) === ci;
          if (good) sc++;
          [...row.children].forEach((x, xi) => { x.disabled = true; if (xi === (typeof it[1] === "boolean" ? (it[1] ? 0 : 1) : it[1])) x.classList.add("ok"); else if (x === b) x.classList.add("ko"); });
          feedback(el, good, (good ? "Oui ! " : "Non : c'est « " + cats[typeof it[1] === "boolean" ? (it[1] ? 0 : 1) : it[1]] + " ». ") + (it[2] || ""));
          const nx = h("button", { type: "button", class: "btn" }, i + 1 < items.length ? "Suivant" : "Voir mon score");
          nx.onclick = () => { if (++i < items.length) step(); else { el.innerHTML = ""; finish(el, sc, items.length, done, () => classer(el, a, done, cats)); } };
          el.append(nx); nx.scrollIntoView({ block: "nearest", behavior: "smooth" });
        };
        row.append(b);
      });
    };
    step();
  }

  /* ================= Outils pour les simulations ================= */
  function svg(w, hgt, cls = "lb-svg") { const s = document.createElementNS(SVGNS, "svg"); s.setAttribute("viewBox", `0 0 ${w} ${hgt}`); s.setAttribute("class", cls); return s; }
  function S(parent, tag, attrs = {}, text) { const e = document.createElementNS(SVGNS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text !== undefined) e.textContent = text; parent.appendChild(e); return e; }
  function svgPt(s, ev) { const p = s.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform(s.getScreenCTM().inverse()); }
  function slider(el, label, min, max, step, val, fmtv, on) {
    const row = h("div", { class: "lb-sl" }); const lab = h("label", {}, esc(label)); const inp = h("input", { type: "range", min, max, step, value: val }); const out = h("b");
    const upd = () => { out.textContent = fmtv(+inp.value); on(+inp.value); };
    inp.oninput = upd; row.append(lab, inp, out); el.append(row); upd(); return inp;
  }
  function stepper(label, min, max, val, on) {
    const w = h("span", { class: "lb-step" }); const m = h("button", { type: "button", "aria-label": "Moins" }, "−"), v = h("b"), p = h("button", { type: "button", "aria-label": "Plus" }, "+");
    let x = val; const upd = () => { v.textContent = x; on(x); };
    m.onclick = () => { if (x > min) { x--; upd(); } }; p.onclick = () => { if (x < max) { x++; upd(); } };
    w.append(h("span", {}, esc(label)), m, v, p); setTimeout(upd); return { el: w, set: (n) => { x = n; upd(); }, get: () => x };
  }
  // Petite série de défis : gen() -> {q, check(ans)->bool, expl}
  function rounds(el, n, render, done, again) {
    let i = 0, sc = 0; const zone = h("div"); el.append(zone);
    const next = () => {
      if (i >= n) { zone.innerHTML = ""; finish(zone, sc, n, done, again); return; }
      zone.innerHTML = `<p class="lb-score">Défi ${i + 1} / ${n}</p>`;
      render(zone, (ok, expl) => {
        if (ok) sc++; feedback(zone, ok, (ok ? "Bravo ! " : "Pas tout à fait. ") + (expl || ""));
        const b = h("button", { type: "button", class: "btn" }, i + 1 < n ? "Défi suivant" : "Voir mon score"); b.onclick = () => { i++; next(); }; zone.append(b); b.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    };
    next();
  }
  function numAnswer(zone, onAns, suffix = "") {
    const f = h("form", { class: "lb-sl" }); const inp = h("input", { class: "lb-in", inputmode: "decimal", autocomplete: "off", "aria-label": "Ta réponse" }); const b = h("button", { type: "submit", class: "btn" }, "Valider");
    f.append(inp, h("span", {}, esc(suffix)), b); zone.append(f);
    f.onsubmit = (e) => { e.preventDefault(); const v = parseFloat(inp.value.replace(",", ".").replace("−", "-")); if (!Number.isFinite(v)) { inp.focus(); return; } inp.disabled = b.disabled = true; inp.blur(); onAns(v); };
  }

  /* ================= Simulations ================= */
  const SIMS = {};

  SIMS.droite = (el, done) => {
    el.innerHTML = "<p>Touche la droite graduée à l'endroit du nombre demandé.</p>";
    const again = () => SIMS.droite(el, done);
    rounds(el, 6, (zone, res) => {
      const x = rnd(-18, 18) / 2; zone.append(h("p", { class: "lb-big" }, "Place " + fr(x)));
      const s = svg(560, 90); zone.append(s);
      const X = (v) => 30 + (v + 10) * 25;
      S(s, "line", { x1: 20, y1: 45, x2: 540, y2: 45, stroke: "var(--ink)", "stroke-width": 2 });
      for (let v = -10; v <= 10; v++) { S(s, "line", { x1: X(v), y1: v % 5 ? 38 : 32, x2: X(v), y2: v % 5 ? 52 : 58, stroke: "var(--ink)" }); if (v % 5 === 0 || v === 1 || v === -1) S(s, "text", { x: X(v), y: 78, "text-anchor": "middle" }, fr(v)); }
      let doneR = false;
      s.onpointerdown = (ev) => {
        if (doneR) return; const p = svgPt(s, ev); const v = Math.round(((p.x - 30) / 25 - 10) * 2) / 2; if (v < -10 || v > 10) return; doneR = true;
        S(s, "circle", { cx: X(v), cy: 45, r: 8, fill: v === x ? OK : KO });
        if (v !== x) S(s, "circle", { cx: X(x), cy: 45, r: 8, fill: "none", stroke: OK, "stroke-width": 3 });
        res(v === x, `${fr(x)} : son opposé est ${fr(-x)}, et sa distance à zéro est ${fr(Math.abs(x))}.`);
      };
    }, done, again);
  };

  SIMS.sauts = (el, done) => {
    el.innerHTML = "<p>Additionner un nombre relatif, c'est faire un saut sur la droite : vers la droite s'il est positif, vers la gauche s'il est négatif. Soustraire, c'est ajouter l'opposé.</p>";
    const s = svg(560, 130); const info = h("p", { class: "lb-big" }); let a = 3, b = -5, sub = false;
    const X = (v) => 30 + (v + 10) * 25;
    const draw = () => {
      s.innerHTML = ""; const bb = sub ? -b : b, r = a + bb;
      S(s, "line", { x1: 20, y1: 90, x2: 540, y2: 90, stroke: "var(--ink)", "stroke-width": 2 });
      for (let v = -10; v <= 10; v++) { S(s, "line", { x1: X(v), y1: 84, x2: X(v), y2: 96, stroke: "var(--ink)" }); if (v % 2 === 0) S(s, "text", { x: X(v), y: 118, "text-anchor": "middle" }, fr(v)); }
      const arc = (f, t, y, col) => { if (f === t) return; S(s, "path", { d: `M${X(f)} 90 Q${(X(f) + X(t)) / 2} ${y} ${X(t)} 90`, fill: "none", stroke: col, "stroke-width": 3 }); S(s, "circle", { cx: X(t), cy: 90, r: 5, fill: col }); };
      arc(0, a, 40, "var(--blue)"); if (Math.abs(r) <= 10) arc(a, r, 20, "#c2410c");
      info.textContent = sub ? `${fr(a)} − (${fr(b)}) = ${fr(a)} + (${fr(-b)}) = ${fr(r)}` : `${fr(a)} + (${fr(b)}) = ${fr(r)}`;
    };
    el.append(info, s);
    slider(el, "Premier nombre", -10, 10, 1, a, fr, (v) => { a = v; draw(); });
    slider(el, "Deuxième nombre", -10, 10, 1, b, fr, (v) => { b = v; draw(); });
    const tg = h("button", { type: "button", class: "btn ghost" }, "Passer à la soustraction"); tg.onclick = () => { sub = !sub; tg.textContent = sub ? "Revenir à l'addition" : "Passer à la soustraction"; draw(); }; el.append(tg);
    el.append(h("h4", {}, "À toi de calculer"));
    rounds(el, 5, (zone, res) => {
      const p = rnd(-9, 9), q = rnd(-9, 9), sb = Math.random() < 0.4, r = sb ? p - q : p + q;
      zone.append(h("p", { class: "lb-big" }, `${fr(p)} ${sb ? "−" : "+"} (${fr(q)}) = ?`));
      numAnswer(zone, (v) => res(v === r, `La réponse est ${fr(r)}${sb ? ` (car ${fr(p)} − (${fr(q)}) = ${fr(p)} + (${fr(-q)}))` : ""}.`));
    }, done, () => SIMS.sauts(el, done));
  };

  SIMS.fractions = (el, done) => {
    el.innerHTML = "<p>Chaque barre représente une unité. Change le numérateur et le dénominateur pour comparer les fractions.</p>";
    const s = svg(560, 150); const cmp = h("p", { class: "lb-big" }); const f = [{ n: 1, d: 2 }, { n: 2, d: 4 }];
    const draw = () => {
      s.innerHTML = "";
      f.forEach((q, k) => { const y = 20 + k * 65; for (let i = 0; i < q.d; i++) S(s, "rect", { x: 20 + (i * 520) / q.d, y, width: 520 / q.d, height: 44, fill: i < q.n ? (k ? "#c2410c" : "var(--blue)") : "var(--paper)", stroke: "var(--ink)", "stroke-width": 1.5 }); });
      const v1 = f[0].n / f[0].d, v2 = f[1].n / f[1].d;
      cmp.textContent = `${f[0].n}/${f[0].d} ${Math.abs(v1 - v2) < 1e-9 ? "=" : v1 < v2 ? "<" : ">"} ${f[1].n}/${f[1].d}`;
    };
    el.append(cmp, s);
    f.forEach((q, k) => { const row = h("div", { class: "lb-sl" }); row.append(h("b", {}, k ? "Fraction 2" : "Fraction 1"), stepper("numérateur", 0, 12, q.n, (v) => { q.n = Math.min(v, q.d); draw(); }).el, stepper("dénominateur", 1, 12, q.d, (v) => { q.d = v; if (q.n > v) q.n = v; draw(); }).el); el.append(row); });
    el.append(h("h4", {}, "Défis"));
    rounds(el, 5, (zone, res) => {
      const b = rnd(2, 5), a = rnd(1, b - 1), k = rnd(2, 4); const g = (x, y) => (y ? g(y, x % y) : x); const A = a / g(a, b), B = b / g(a, b);
      if (Math.random() < 0.5) { zone.append(h("p", { class: "lb-big" }, `${A}/${B} = ?/${B * k}`)); numAnswer(zone, (v) => res(v === A * k, `On multiplie le numérateur et le dénominateur par ${k} : ${A}/${B} = ${A * k}/${B * k}.`)); }
      else { zone.append(h("p", { class: "lb-big" }, `Simplifie ${A * k}/${B * k} : numérateur quand le dénominateur vaut ${B} ?`)); numAnswer(zone, (v) => res(v === A, `On divise en haut et en bas par ${k} : ${A * k}/${B * k} = ${A}/${B}.`)); }
    }, done, () => SIMS.fractions(el, done));
    draw();
  };

  SIMS.triangle = (el, done) => {
    el.innerHTML = "<p>Déplace les sommets A, B et C avec le doigt. Observe la somme des trois angles.</p>";
    const s = svg(520, 320); const out = h("p", { class: "lb-big" }); el.append(out, s);
    const P = { A: [90, 260], B: [430, 260], C: [230, 70] }; let drag = null;
    const ang = (p, q, r) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), b = Math.atan2(r[1] - p[1], r[0] - p[0]); let d = Math.abs(a - b) * 180 / Math.PI; return d > 180 ? 360 - d : d; };
    const draw = () => {
      s.innerHTML = ""; S(s, "polygon", { points: ["A", "B", "C"].map((k) => P[k].join(",")).join(" "), fill: "var(--blues)", stroke: "var(--blue)", "stroke-width": 3 });
      const A = Math.round(ang(P.A, P.B, P.C)), B = Math.round(ang(P.B, P.A, P.C)), C = 180 - A - B;
      [["A", A], ["B", B], ["C", C]].forEach(([k, v]) => { const g = P[k], cx = (P.A[0] + P.B[0] + P.C[0]) / 3, cy = (P.A[1] + P.B[1] + P.C[1]) / 3, dx = g[0] - cx, dy = g[1] - cy, L = Math.hypot(dx, dy) || 1; S(s, "circle", { cx: g[0], cy: g[1], r: 16, fill: "var(--blue)", "data-p": k, style: "cursor:grab" }); S(s, "text", { x: g[0], y: g[1] + 5, "text-anchor": "middle", style: "fill:#fff;pointer-events:none" }, k); S(s, "text", { x: g[0] - (dx / L) * 40, y: g[1] - (dy / L) * 40 + 5, "text-anchor": "middle", style: "fill:#c2410c;pointer-events:none" }, v + "°"); });
      out.textContent = `${A}° + ${B}° + ${C}° = 180°`;
    };
    s.onpointerdown = (e) => { const k = e.target.getAttribute && e.target.getAttribute("data-p"); if (k) { drag = k; s.setPointerCapture(e.pointerId); } };
    s.onpointermove = (e) => { if (!drag) return; const p = svgPt(s, e); P[drag] = [Math.max(20, Math.min(500, p.x)), Math.max(20, Math.min(300, p.y))]; draw(); };
    s.onpointerup = () => { drag = null; };
    draw();
    el.append(h("h4", {}, "Défis : l'angle manquant"));
    rounds(el, 4, (zone, res) => { const a = rnd(25, 95), b = rnd(20, 150 - a); zone.append(h("p", { class: "lb-big" }, `Un triangle a deux angles de ${a}° et ${b}°. Combien mesure le troisième ?`)); numAnswer(zone, (v) => res(v === 180 - a - b, `180 − ${a} − ${b} = ${180 - a - b}°.`), "°"); }, done, () => SIMS.triangle(el, done));
  };

  function grid(s, n, cell, ox, oy) {
    for (let i = -n; i <= n; i++) { S(s, "line", { x1: ox + i * cell, y1: oy - n * cell, x2: ox + i * cell, y2: oy + n * cell, stroke: "var(--line)" }); S(s, "line", { x1: ox - n * cell, y1: oy + i * cell, x2: ox + n * cell, y2: oy + i * cell, stroke: "var(--line)" }); }
  }
  SIMS.repere = (el, done) => {
    el.innerHTML = "<p>Dans un repère, on lit d'abord l'abscisse (horizontal), puis l'ordonnée (vertical). Touche le point demandé.</p>";
    rounds(el, 6, (zone, res) => {
      const x = rnd(-5, 5), y = rnd(-5, 5), nm = pick(["A", "B", "M", "P", "R", "T"]); zone.append(h("p", { class: "lb-big" }, `Place ${nm}(${fr(x)} ; ${fr(y)})`));
      const s = svg(360, 360); zone.append(s); const c = 30, o = 180; grid(s, 5, c, o, o);
      S(s, "line", { x1: 20, y1: o, x2: 340, y2: o, stroke: "var(--ink)", "stroke-width": 2 }); S(s, "line", { x1: o, y1: 20, x2: o, y2: 340, stroke: "var(--ink)", "stroke-width": 2 });
      S(s, "text", { x: o + c, y: o + 18, "text-anchor": "middle" }, "1"); S(s, "text", { x: o - 12, y: o - c + 5, "text-anchor": "middle" }, "1"); S(s, "text", { x: o - 10, y: o + 18 }, "O");
      let d = false; s.onpointerdown = (e) => { if (d) return; const p = svgPt(s, e); const px = Math.round((p.x - o) / c), py = Math.round((o - p.y) / c); if (Math.abs(px) > 5 || Math.abs(py) > 5) return; d = true; const ok = px === x && py === y; S(s, "circle", { cx: o + px * c, cy: o - py * c, r: 8, fill: ok ? OK : KO }); if (!ok) S(s, "circle", { cx: o + x * c, cy: o - y * c, r: 9, fill: "none", stroke: OK, "stroke-width": 3 }); res(ok, ok ? "" : `Tu as touché (${fr(px)} ; ${fr(py)}). Pour ${nm} : ${x >= 0 ? x + " vers la droite" : -x + " vers la gauche"}, puis ${y >= 0 ? y + " vers le haut" : -y + " vers le bas"}.`); };
    }, done, () => SIMS.repere(el, done));
  };

  SIMS.symetrie = (el, done) => {
    el.innerHTML = "<p>Le symétrique de A par rapport au point O, c'est le point A' tel que O soit le milieu de [AA'] : on fait un demi-tour autour de O. Touche l'emplacement de A'.</p>";
    rounds(el, 5, (zone, res) => {
      const s = svg(360, 360); zone.append(s); const c = 30, o = 180; grid(s, 5, c, o, o);
      const ox = rnd(-1, 1), oy = rnd(-1, 1); let ax, ay; do { ax = rnd(-4, 4); ay = rnd(-4, 4); } while ((ax === ox && ay === oy) || Math.abs(2 * ox - ax) > 5 || Math.abs(2 * oy - ay) > 5);
      const tx = 2 * ox - ax, ty = 2 * oy - ay, P = (x, y) => [o + x * c, o - y * c];
      S(s, "circle", { cx: P(ox, oy)[0], cy: P(ox, oy)[1], r: 6, fill: "var(--ink)" }); S(s, "text", { x: P(ox, oy)[0] + 10, y: P(ox, oy)[1] - 8 }, "O");
      S(s, "circle", { cx: P(ax, ay)[0], cy: P(ax, ay)[1], r: 7, fill: "var(--blue)" }); S(s, "text", { x: P(ax, ay)[0] + 10, y: P(ax, ay)[1] - 8 }, "A");
      let d = false; s.onpointerdown = (e) => { if (d) return; const p = svgPt(s, e); const px = Math.round((p.x - o) / c), py = Math.round((o - p.y) / c); if (Math.abs(px) > 5 || Math.abs(py) > 5) return; d = true; const ok = px === tx && py === ty;
        S(s, "line", { x1: P(ax, ay)[0], y1: P(ax, ay)[1], x2: P(tx, ty)[0], y2: P(tx, ty)[1], stroke: OK, "stroke-width": 2, "stroke-dasharray": "6 5" });
        S(s, "circle", { cx: P(px, py)[0], cy: P(px, py)[1], r: 8, fill: ok ? OK : KO }); if (!ok) S(s, "circle", { cx: P(tx, ty)[0], cy: P(tx, ty)[1], r: 9, fill: "none", stroke: OK, "stroke-width": 3 });
        res(ok, "O est au milieu du segment [AA'] : même distance de chaque côté, dans la même direction."); };
    }, done, () => SIMS.symetrie(el, done));
  };

  SIMS.aire = (el, done) => {
    el.innerHTML = "<p>Change la base, la hauteur, puis déplace le sommet du haut : l'aire ne change pas tant que la base et la hauteur restent les mêmes. Le triangle est la moitié du rectangle en pointillés.</p>";
    const s = svg(520, 300); const out = h("p", { class: "lb-big" }); let b = 8, hh = 5, sh = 0.5; el.append(out, s);
    const draw = () => { s.innerHTML = ""; const u = 30, x0 = 260 - (b * u) / 2, y0 = 270, apx = x0 + sh * b * u, apy = y0 - hh * u;
      S(s, "rect", { x: x0, y: apy, width: b * u, height: hh * u, fill: "none", stroke: "var(--muted)", "stroke-dasharray": "6 5" });
      S(s, "polygon", { points: `${x0},${y0} ${x0 + b * u},${y0} ${apx},${apy}`, fill: "var(--blues)", stroke: "var(--blue)", "stroke-width": 3 });
      S(s, "line", { x1: apx, y1: apy, x2: apx, y2: y0, stroke: "#c2410c", "stroke-width": 2, "stroke-dasharray": "5 4" });
      S(s, "text", { x: 260, y: y0 + 22, "text-anchor": "middle" }, "base " + b + " cm"); S(s, "text", { x: apx + 8, y: (apy + y0) / 2, style: "fill:#c2410c" }, "hauteur " + hh + " cm");
      out.textContent = `Aire = ${b} × ${hh} ÷ 2 = ${fr((b * hh) / 2)} cm²`; };
    slider(el, "Base", 2, 14, 1, b, (v) => v + " cm", (v) => { b = v; draw(); });
    slider(el, "Hauteur", 1, 8, 1, hh, (v) => v + " cm", (v) => { hh = v; draw(); });
    slider(el, "Sommet", 0, 1, 0.05, sh, () => "", (v) => { sh = v; draw(); });
    el.append(h("h4", {}, "Défis"));
    rounds(el, 4, (zone, res) => { const B = rnd(3, 12), H = rnd(2, 10); zone.append(h("p", { class: "lb-big" }, `Base ${B} cm, hauteur ${H} cm : aire du triangle ?`)); numAnswer(zone, (v) => res(Math.abs(v - (B * H) / 2) < 1e-9, `${B} × ${H} ÷ 2 = ${fr((B * H) / 2)} cm².`), "cm²"); }, done, () => SIMS.aire(el, done));
  };

  SIMS.priorites = (el, done) => {
    el.innerHTML = "<p>Touche l'opération à faire <b>en premier</b>. Règles : d'abord les parenthèses, puis × et ÷, puis + et −, de gauche à droite.</p>";
    const T = [() => [rnd(2, 9), "+", rnd(2, 9), "×", rnd(2, 9)], () => ["(", rnd(2, 9), "+", rnd(2, 9), ")", "×", rnd(2, 6)], () => [rnd(10, 30), "−", rnd(2, 5), "×", rnd(2, 5), "+", rnd(1, 9)], () => [rnd(2, 6), "×", "(", rnd(8, 15), "−", rnd(1, 7), ")"], () => [rnd(20, 40), "−", rnd(2, 9), "−", rnd(2, 9)], () => [rnd(2, 9), "×", rnd(2, 9), "+", rnd(2, 9), "×", rnd(2, 9)]];
    const calc = (a, op, b) => (op === "+" ? a + b : op === "−" ? a - b : op === "×" ? a * b : a / b);
    const nextOp = (t) => { let lo = 0, hi = t.length; const o = t.indexOf("("); if (o >= 0) { lo = o + 1; hi = t.indexOf(")"); } for (const set of [["×", "÷"], ["+", "−"]]) for (let i = lo; i < hi; i++) if (set.includes(t[i])) return i; return -1; };
    rounds(el, 4, (zone, res) => {
      let t = pick(T)(), errs = 0; const box = h("div", { class: "lb-btns" }); zone.append(box);
      const draw = () => { box.innerHTML = ""; t.forEach((x, i) => { const isOp = ["+", "−", "×", "÷"].includes(x); const b = h("button", { type: "button", class: "lb-b" }, esc(fr(x) === "NaN" ? x : typeof x === "number" ? fr(x) : x)); if (!isOp) { b.disabled = true; b.style.border = "0"; } else b.onclick = () => tap(i, b); box.append(b); }); };
      const tap = (i, b) => {
        if (i !== nextOp(t)) { errs++; b.classList.add("ko"); setTimeout(() => b.classList.remove("ko"), 600); return; }
        const r = calc(t[i - 1], t[i], t[i + 1]); t.splice(i - 1, 3, r);
        const o = t.indexOf("("); if (o >= 0 && t[o + 2] === ")") t.splice(o, 3, t[o + 1]);
        draw(); if (t.length === 1) { [...box.children].forEach((x) => (x.disabled = true)); res(errs === 0, `Résultat : ${fr(t[0])}.`); }
      };
      draw();
    }, done, () => SIMS.priorites(el, done));
  };

  SIMS.proba = (el, done) => {
    el.innerHTML = "<p>On lance un dé équilibré. Chaque face a une probabilité de 1/6 (environ 17 %). Lance beaucoup de fois : les fréquences se rapprochent de 1/6.</p>";
    const c = [0, 0, 0, 0, 0, 0]; let N = 0; const s = svg(520, 240); const out = h("p"); el.append(s, out);
    const draw = () => { s.innerHTML = ""; const y0 = 200, H = 160, ref = y0 - H * (1 / 6) / 0.4;
      for (let i = 0; i < 6; i++) { const f = N ? c[i] / N : 0, bh = Math.min(H, (H * f) / 0.4); S(s, "rect", { x: 40 + i * 78, y: y0 - bh, width: 56, height: bh, rx: 4, fill: "var(--blue)" }); S(s, "text", { x: 68 + i * 78, y: y0 + 20, "text-anchor": "middle" }, String(i + 1)); S(s, "text", { x: 68 + i * 78, y: y0 - bh - 6, "text-anchor": "middle" }, N ? Math.round(f * 100) + " %" : ""); }
      S(s, "line", { x1: 30, y1: ref, x2: 510, y2: ref, stroke: "#c2410c", "stroke-width": 2, "stroke-dasharray": "6 5" }); S(s, "text", { x: 30, y: ref - 6, style: "fill:#c2410c" }, "1/6 ≈ 17 %");
      out.innerHTML = `<b>${N}</b> lancer${N > 1 ? "s" : ""}.` + (N >= 300 ? " Avec beaucoup de lancers, chaque fréquence est proche de 1/6 : c'est la loi des grands nombres." : ""); };
    const row = h("div", { class: "lb-btns" }); [1, 10, 100, 1000].forEach((k) => row.append(h("button", { type: "button", class: "btn ghost", onclick: () => { for (let i = 0; i < k; i++) c[rnd(0, 5)]++; N += k; draw(); if (N >= 300 && !row.dataset.d) { row.dataset.d = 1; done && done(1, 1); } } }, `Lancer ${k} fois`)));
    row.append(h("button", { type: "button", class: "btn ghost", onclick: () => { c.fill(0); N = 0; draw(); } }, "Remettre à zéro")); el.append(row); draw();
  };

  SIMS.moyenne = (el, done) => {
    el.innerHTML = "<p>Voici les notes d'un élève. Change-les : la ligne orange montre la moyenne (la somme des notes divisée par leur nombre).</p>";
    const v = [12, 8, 15, 10, 14]; const s = svg(520, 240); const out = h("p", { class: "lb-big" }); el.append(out, s);
    const draw = () => { s.innerHTML = ""; const y0 = 210, k = 9; v.forEach((x, i) => { S(s, "rect", { x: 40 + i * 92, y: y0 - x * k, width: 64, height: x * k, rx: 4, fill: "var(--blue)" }); S(s, "text", { x: 72 + i * 92, y: y0 - x * k - 6, "text-anchor": "middle" }, String(x)); });
      const m = v.reduce((a, b) => a + b, 0) / v.length; S(s, "line", { x1: 30, y1: y0 - m * k, x2: 510, y2: y0 - m * k, stroke: "#c2410c", "stroke-width": 3 });
      out.textContent = `(${v.join(" + ")}) ÷ ${v.length} = ${fr(m)}`; };
    v.forEach((x, i) => slider(el, "Note " + (i + 1), 0, 20, 1, x, (y) => y + "/20", (y) => { v[i] = y; draw(); }));
    el.append(h("h4", {}, "Défis"));
    rounds(el, 3, (zone, res) => { const n = rnd(3, 5), a = Array.from({ length: n }, () => rnd(5, 18)); const m = a.reduce((x, y) => x + y, 0) / n; zone.append(h("p", { class: "lb-big" }, `Moyenne de ${a.join(" ; ")} ? (arrondie au dixième)`)); numAnswer(zone, (x) => res(Math.abs(x - Math.round(m * 10) / 10) < 0.051, `(${a.join(" + ")}) ÷ ${n} = ${fr(Math.round(m * 100) / 100)}.`)); }, done, () => SIMS.moyenne(el, done));
  };

  SIMS.vitesse = (el, done) => {
    el.innerHTML = "<p>À vitesse constante, la distance est proportionnelle à la durée : distance = vitesse × durée. Le graphique est une droite qui passe par l'origine.</p>";
    let V = 60; const s = svg(520, 280); const tb = h("div"); el.append(tb, s);
    const draw = () => { s.innerHTML = ""; const ox = 50, oy = 250, sx = 100, sy = 0.4;
      S(s, "line", { x1: ox, y1: oy, x2: 500, y2: oy, stroke: "var(--ink)" }); S(s, "line", { x1: ox, y1: oy, x2: ox, y2: 10, stroke: "var(--ink)" });
      for (let t = 1; t <= 4; t++) S(s, "text", { x: ox + t * sx, y: oy + 18, "text-anchor": "middle" }, t + " h");
      for (let d = 100; d <= 500; d += 100) S(s, "text", { x: ox - 6, y: oy - d * sy + 4, "text-anchor": "end" }, String(d));
      S(s, "line", { x1: ox, y1: oy, x2: ox + 4 * sx, y2: oy - Math.min(600, 4 * V) * sy, stroke: "var(--blue)", "stroke-width": 3 });
      tb.innerHTML = `<table style="border-collapse:collapse;margin:6px 0;font-weight:600"><tr><th style="padding:4px 10px;text-align:left">Durée (h)</th>${[0.5, 1, 2, 3].map((t) => `<td style="padding:4px 10px">${fr(t)}</td>`).join("")}</tr><tr><th style="padding:4px 10px;text-align:left">Distance (km)</th>${[0.5, 1, 2, 3].map((t) => `<td style="padding:4px 10px">${fr(V * t)}</td>`).join("")}</tr></table><p>Coefficient de proportionnalité : <b>${V}</b> (la vitesse en km/h).</p>`; };
    slider(el, "Vitesse", 10, 130, 5, V, (v) => v + " km/h", (v) => { V = v; draw(); });
    el.append(h("h4", {}, "Défis"));
    rounds(el, 4, (zone, res) => { const v = pick([30, 40, 50, 60, 80, 90, 110]), t = pick([0.5, 1.5, 2, 2.5, 3]); if (Math.random() < 0.5) { zone.append(h("p", { class: "lb-big" }, `À ${v} km/h pendant ${fr(t)} h, quelle distance ?`)); numAnswer(zone, (x) => res(Math.abs(x - v * t) < 1e-9, `${v} × ${fr(t)} = ${fr(v * t)} km.`), "km"); } else { const d = v * t; zone.append(h("p", { class: "lb-big" }, `${fr(d)} km en ${fr(t)} h : quelle vitesse ?`)); numAnswer(zone, (x) => res(Math.abs(x - v) < 1e-9, `${fr(d)} ÷ ${fr(t)} = ${v} km/h.`), "km/h"); } }, done, () => SIMS.vitesse(el, done));
  };

  SIMS.etats = (el, done) => {
    el.innerHTML = "<p>Chauffe ou refroidis de l'eau pure avec le curseur. Observe les particules et l'état de l'eau.</p>";
    let T = 20, raf = 0; const s = svg(520, 260); const out = h("p", { class: "lb-big" }); el.append(out, s);
    const N = 36; const parts = Array.from({ length: N }, (_, i) => ({ gx: 160 + (i % 6) * 34, gy: 70 + Math.floor(i / 6) * 30, x: 0, y: 0, vx: Math.random() * 2 - 1, vy: Math.random() * 2 - 1 }));
    parts.forEach((p) => { p.x = p.gx; p.y = p.gy; });
    const state = () => (T < 0 ? "solide (glace)" : T < 100 ? "liquide" : "gaz (vapeur d'eau)");
    const frame = () => {
      if (!s.isConnected) { cancelAnimationFrame(raf); return; }
      s.innerHTML = ""; S(s, "rect", { x: 130, y: 30, width: 260, height: 210, rx: 10, fill: "none", stroke: "var(--ink)", "stroke-width": 2 });
      parts.forEach((p) => {
        if (T < 0) { const a = 1 + (T + 30) / 15; p.x = p.gx + (Math.random() - 0.5) * a; p.y = p.gy + (Math.random() - 0.5) * a; }
        else { const sp = T < 100 ? 0.6 + T / 60 : 3 + (T - 100) / 15; p.x += p.vx * sp; p.y += p.vy * sp; const minY = T < 100 ? 120 : 40;
          if (p.x < 140 || p.x > 380) p.vx *= -1; if (p.y < minY || p.y > 230) p.vy *= -1; p.x = Math.max(140, Math.min(380, p.x)); p.y = Math.max(minY, Math.min(230, p.y)); }
        S(s, "circle", { cx: p.x, cy: p.y, r: 9, fill: T < 0 ? "#7fb3d5" : T < 100 ? "var(--blue)" : "#c2410c" });
      });
      raf = requestAnimationFrame(frame);
    };
    slider(el, "Température", -30, 130, 1, T, (v) => fr(v) + " °C", (v) => { const before = state(); T = v; if (T < 100 && before.startsWith("gaz")) parts.forEach((p) => (p.y = Math.max(p.y, 125))); out.textContent = `${fr(T)} °C : ${state()}`; });
    el.append(h("p", {}, "<b>À retenir :</b> l'eau pure fond à 0 °C (fusion) et bout à 100 °C (vaporisation par ébullition). Pendant un changement d'état d'un corps pur, la température reste constante : c'est le <b>palier</b>. Solidification et liquéfaction sont les transformations inverses."));
    frame();
    el.append(h("h4", {}, "Défis"));
    const Q = [["La glace qui devient de l'eau liquide, c'est…", ["la fusion", "la solidification", "la vaporisation"], 0], ["L'eau liquide qui devient de la vapeur, c'est…", ["la liquéfaction", "la vaporisation", "la fusion"], 1], ["L'eau liquide qui devient de la glace, c'est…", ["la fusion", "la solidification", "la condensation solide"], 1], ["La buée sur une vitre froide (vapeur → liquide), c'est…", ["la liquéfaction", "la vaporisation", "la fusion"], 0], ["Pendant la fusion de la glace pure, la température…", ["augmente", "reste à 0 °C", "diminue"], 1]];
    rounds(el, 5, (zone, res) => { const q = Q[zone.dataset.i = (+(el.dataset.qi || 0))]; el.dataset.qi = (+(el.dataset.qi || 0) + 1) % Q.length; zone.append(h("p", { class: "lb-big" }, esc(q[0]))); const row = h("div", { class: "lb-btns" }); q[1].forEach((c, i) => row.append(h("button", { type: "button", class: "lb-b", onclick: (e) => { [...row.children].forEach((b, j) => { b.disabled = true; if (j === q[2]) b.classList.add("ok"); }); if (i !== q[2]) e.currentTarget.classList.add("ko"); res(i === q[2], "Réponse : " + q[1][q[2]] + "."); } }, esc(c)))); zone.append(row); }, done, () => SIMS.etats(el, done));
  };

  SIMS.circuit = (el, done) => {
    el.innerHTML = "<p>Compare un circuit en série (une seule boucle) et un circuit en dérivation (plusieurs boucles). Ferme l'interrupteur, dévisse une lampe, et observe.</p>";
    const st = { der: false, k: false, l1: true, l2: true, cc: false };
    const s = svg(520, 300); const out = h("p"); el.append(s, out);
    const lamp = (x, y, on, present, label) => { S(s, "circle", { cx: x, cy: y, r: 18, fill: present && on ? "#ffd23f" : "var(--paper)", stroke: "var(--ink)", "stroke-width": 2, ...(present ? {} : { "stroke-dasharray": "4 4" }) }); if (present) { S(s, "line", { x1: x - 12, y1: y - 12, x2: x + 12, y2: y + 12, stroke: "var(--ink)", "stroke-width": 2 }); S(s, "line", { x1: x + 12, y1: y - 12, x2: x - 12, y2: y + 12, stroke: "var(--ink)", "stroke-width": 2 }); } S(s, "text", { x, y: y + 36, "text-anchor": "middle" }, label); if (present && on) for (let a = 0; a < 8; a++) S(s, "line", { x1: x + Math.cos(a * Math.PI / 4) * 24, y1: y + Math.sin(a * Math.PI / 4) * 24, x2: x + Math.cos(a * Math.PI / 4) * 32, y2: y + Math.sin(a * Math.PI / 4) * 32, stroke: "#e0a800", "stroke-width": 2 }); };
    const W = (pts) => S(s, "polyline", { points: pts.map((p) => p.join(",")).join(" "), fill: "none", stroke: "var(--ink)", "stroke-width": 2.5 });
    const draw = () => {
      s.innerHTML = "";
      // pile à gauche
      S(s, "line", { x1: 40, y1: 130, x2: 80, y2: 130, stroke: "var(--ink)", "stroke-width": 4 }); S(s, "line", { x1: 50, y1: 145, x2: 70, y2: 145, stroke: "var(--ink)", "stroke-width": 4 }); S(s, "text", { x: 90, y: 142 }, "pile");
      W([[60, 130], [60, 40], [150, 40]]); W([[60, 145], [60, 260], [470, 260]]);
      // interrupteur
      S(s, "circle", { cx: 150, cy: 40, r: 4, fill: "var(--ink)" }); S(s, "circle", { cx: 200, cy: 40, r: 4, fill: "var(--ink)" });
      S(s, "line", { x1: 150, y1: 40, x2: 198, y2: st.k ? 40 : 14, stroke: "var(--ink)", "stroke-width": 3 }); S(s, "text", { x: 175, y: 66, "text-anchor": "middle" }, "K");
      let on1, on2;
      if (!st.der) {
        W([[200, 40], [280, 40]]); W([[316, 40], [380, 40]]); W([[416, 40], [470, 40], [470, 260]]);
        const closed = st.k && st.l1 && (st.l2 || false) || (st.k && st.cc && st.l2);
        on1 = st.k && st.l1 && st.l2 && !st.cc; on2 = st.k && st.l2 && (st.l1 || st.cc);
        lamp(298, 40, on1, st.l1, "L1"); lamp(398, 40, on2, st.l2, "L2");
        if (st.cc) { S(s, "path", { d: "M262 40 Q298 100 334 40", fill: "none", stroke: "#c2410c", "stroke-width": 3 }); }
      } else {
        W([[200, 40], [470, 40], [470, 260]]); W([[300, 40], [300, 132]]); W([[300, 168], [300, 260]]); W([[400, 40], [400, 132]]); W([[400, 168], [400, 260]]);
        on1 = st.k && st.l1 && !st.cc; on2 = st.k && st.l2 && !st.cc; lamp(300, 150, on1, st.l1, "L1"); lamp(400, 150, on2, st.l2, "L2");
        if (st.cc) S(s, "path", { d: "M300 110 Q250 150 300 190", fill: "none", stroke: "#c2410c", "stroke-width": 3 });
      }
      let msg = !st.k ? "L'interrupteur est ouvert : le circuit est ouvert, aucune lampe ne brille." : "";
      if (st.k && !st.der) msg = st.cc ? "Court-circuit de L1 : le courant passe par le fil, L1 s'éteint et L2 brille plus fort (risque de surchauffe)." : !st.l1 || !st.l2 ? "En série, si une lampe est dévissée, la boucle est coupée : l'autre lampe s'éteint aussi." : "En série, les deux lampes brillent, un peu moins qu'une lampe seule.";
      if (st.k && st.der) msg = st.cc ? "Court-circuit de la pile ! Plus aucune lampe ne brille et la pile chauffe : c'est dangereux." : !st.l1 || !st.l2 ? "En dérivation, chaque lampe a sa propre boucle : l'autre lampe continue de briller." : "En dérivation, les deux lampes brillent normalement, comme seules.";
      out.innerHTML = "<b>" + esc(msg) + "</b>";
    };
    const row = h("div", { class: "lb-btns" });
    const B = (t, f) => { const b = h("button", { type: "button", class: "btn ghost" }, t); b.onclick = () => { f(b); draw(); seen.add(t); if (seen.size >= 4 && !row.dataset.d) { row.dataset.d = 1; done && done(1, 1); } }; row.append(b); return b; };
    const seen = new Set();
    B("Série ↔ dérivation", () => { st.der = !st.der; st.cc = false; });
    B("Interrupteur", () => { st.k = !st.k; });
    B("Dévisser / revisser L1", () => { st.l1 = !st.l1; });
    B("Court-circuit sur L1", () => { st.cc = !st.cc; });
    el.append(row); draw();
  };

  SIMS.ombre = (el, done) => {
    el.innerHTML = "<p>La lumière se propage en ligne droite. Rapproche l'objet de la lampe : son ombre sur l'écran grandit.</p>";
    let d = 150; const s = svg(520, 280); const out = h("p", { class: "lb-big" }); el.append(out, s);
    const draw = () => { s.innerHTML = ""; const lx = 40, ly = 140, ex = 480, oh = 60, ox = lx + d;
      const k = (ex - lx) / d, top = ly - (oh / 2) * k, bot = ly + (oh / 2) * k;
      S(s, "polygon", { points: `${lx},${ly} ${ex},${Math.max(0, top)} ${ex},${Math.min(280, bot)}`, fill: "#ffd23f55" });
      S(s, "line", { x1: lx, y1: ly, x2: ex, y2: top, stroke: "#e0a800", "stroke-width": 1.5 }); S(s, "line", { x1: lx, y1: ly, x2: ex, y2: bot, stroke: "#e0a800", "stroke-width": 1.5 });
      S(s, "circle", { cx: lx, cy: ly, r: 12, fill: "#ffd23f", stroke: "var(--ink)" }); S(s, "text", { x: lx, y: ly + 32, "text-anchor": "middle" }, "lampe");
      S(s, "rect", { x: ox - 5, y: ly - oh / 2, width: 10, height: oh, fill: "var(--ink)" }); S(s, "text", { x: ox, y: ly + oh / 2 + 20, "text-anchor": "middle" }, "objet");
      S(s, "line", { x1: ex, y1: 10, x2: ex, y2: 270, stroke: "var(--muted)", "stroke-width": 4 });
      S(s, "line", { x1: ex, y1: Math.max(10, top), x2: ex, y2: Math.min(270, bot), stroke: "var(--ink)", "stroke-width": 8 }); S(s, "text", { x: ex - 8, y: 24, "text-anchor": "end" }, "écran");
      out.textContent = `Ombre portée : ${fr(Math.round(6 * k * 10) / 10)} cm pour un objet de 6 cm`; };
    slider(el, "Distance lampe-objet", 60, 400, 5, d, (v) => fr(v / 10) + " cm", (v) => { d = v; draw(); if (!el.dataset.d && v < 90) { el.dataset.d = 1; done && done(1, 1); } });
    el.append(h("p", {}, "<b>À retenir :</b> une source primaire produit sa lumière (Soleil, lampe) ; un objet diffusant la renvoie (Lune, livre). Derrière un objet opaque se forme une zone d'ombre ; l'ombre portée est sur l'écran. La lumière va à environ 300 000 km/s dans le vide."));
  };

  SIMS.mouvement = (el, done) => {
    el.innerHTML = "<p>Une chronophotographie montre la position d'un objet à intervalles de temps égaux. Observe l'écart entre les points.</p>";
    const kinds = { uniforme: "uniforme (vitesse constante)", accelere: "accéléré (la vitesse augmente)", ralenti: "ralenti (la vitesse diminue)" };
    const pos = (k) => Array.from({ length: 9 }, (_, i) => (k === "uniforme" ? i * 55 : k === "accelere" ? i * i * 6.9 : 440 - (8 - i) * (8 - i) * 6.9));
    const draw = (s, k) => { s.innerHTML = ""; S(s, "line", { x1: 30, y1: 50, x2: 490, y2: 50, stroke: "var(--line)", "stroke-width": 2 }); pos(k).forEach((x) => S(s, "circle", { cx: 40 + x, cy: 50, r: 8, fill: "var(--blue)" })); };
    const s = svg(520, 90); el.append(s); const row = h("div", { class: "lb-btns" });
    Object.keys(kinds).forEach((k) => row.append(h("button", { type: "button", class: "btn ghost", onclick: () => { draw(s, k); lab.textContent = "Mouvement " + kinds[k]; } }, kinds[k].split(" ")[0])));
    const lab = h("p", { class: "lb-big" }); el.append(row, lab); draw(s, "uniforme"); lab.textContent = "Mouvement " + kinds.uniforme;
    el.append(h("h4", {}, "Défis : reconnais le mouvement"));
    rounds(el, 4, (zone, res) => { const k = pick(Object.keys(kinds)); const s2 = svg(520, 90); zone.append(s2); draw(s2, k); const r = h("div", { class: "lb-btns" }); Object.keys(kinds).forEach((x) => r.append(h("button", { type: "button", class: "lb-b", onclick: (e) => { [...r.children].forEach((b) => (b.disabled = true)); e.currentTarget.classList.add(x === k ? "ok" : "ko"); res(x === k, "C'est un mouvement " + kinds[k] + " : " + (k === "uniforme" ? "les points sont régulièrement espacés." : k === "accelere" ? "les points s'écartent de plus en plus." : "les points se rapprochent de plus en plus.")); } }, kinds[x].split(" ")[0]))); zone.append(r); }, done, () => SIMS.mouvement(el, done));
  };

  SIMS.tortue = (el, done) => {
    el.innerHTML = "<p>Programme la tortue avec des blocs, comme dans Scratch. Choisis le nombre de répétitions : c'est une <b>boucle</b>. Puis lance le programme.</p>";
    const defis = [["un carré", [["av", 100], ["dr", 90]], 4], ["un triangle équilatéral", [["av", 120], ["dr", 120]], 3], ["un hexagone", [["av", 70], ["dr", 60]], 6], ["un rectangle", [["av", 140], ["dr", 90], ["av", 70], ["dr", 90]], 2]];
    let di = 0, prog = [], rep = 1;
    const lab = { av: (n) => `avancer de ${n}`, dr: (n) => `tourner à droite de ${n}°`, ga: (n) => `tourner à gauche de ${n}°` };
    const title = h("p", { class: "lb-big" }); const s = svg(400, 300); const head = h("p", { style: "font-weight:800;margin:8px 0 0" }); const list = h("ol"); const msg = h("p");
    const pal = h("div", { class: "lb-btns" });
    [["av", 70], ["av", 100], ["av", 120], ["av", 140], ["dr", 60], ["dr", 90], ["dr", 120], ["ga", 90]].forEach(([k, n]) => pal.append(h("button", { type: "button", class: "lb-b", onclick: () => { if (prog.length < 8) { prog.push([k, n]); show(); } } }, esc(lab[k](n)))));
    const repEl = stepper("Répéter", 1, 8, 1, (v) => { rep = v; show(); });
    const ctrl = h("div", { class: "lb-btns" });
    ctrl.append(h("button", { type: "button", class: "btn", onclick: () => run(true) }, "▶ Lancer"), h("button", { type: "button", class: "btn ghost", onclick: () => { prog.pop(); show(); } }, "Effacer le dernier bloc"), h("button", { type: "button", class: "btn ghost", onclick: () => { prog = []; show(); } }, "Tout effacer"));
    const path = (p, r) => { let x = 150, y = 230, a = -90; const pts = [[x, y]]; for (let i = 0; i < r; i++) for (const [k, n] of p) { if (k === "av") { x += n * Math.cos((a * Math.PI) / 180); y += n * Math.sin((a * Math.PI) / 180); pts.push([x, y]); } else a += k === "dr" ? n : -n; } return pts; };
    const show = () => { title.textContent = "Défi : dessine " + defis[di][0]; head.textContent = `répéter ${rep} fois :`; list.innerHTML = prog.map((b) => `<li>${esc(lab[b[0]](b[1]))}</li>`).join(""); };
    const run = (anim) => {
      s.innerHTML = ""; const pts = path(prog, rep); const pl = S(s, "polyline", { points: pts.map((p) => p.join(",")).join(" "), fill: "none", stroke: "var(--blue)", "stroke-width": 3 });
      const L = pl.getTotalLength ? pl.getTotalLength() : 0; if (anim && L) { pl.style.strokeDasharray = L; pl.style.strokeDashoffset = L; pl.getBoundingClientRect(); pl.style.transition = "stroke-dashoffset 1.6s linear"; pl.style.strokeDashoffset = 0; }
      const t = path(defis[di][1], defis[di][2]); const key = (a) => [...new Set(a.map((p) => Math.round(p[0]) + "," + Math.round(p[1])))].sort().join(";");
      const ok = key(pts) === key(t) && pts.length >= t.length;
      msg.innerHTML = ok ? `<b style="color:${OK}">Réussi !</b> ${di + 1 < defis.length ? "" : "Tu as relevé tous les défis."}` : "Pas encore la bonne figure : vérifie la longueur, l'angle et le nombre de répétitions.";
      if (ok) { const nx = h("button", { type: "button", class: "btn" }, di + 1 < defis.length ? "Défi suivant" : "Terminer"); nx.onclick = () => { if (++di < defis.length) { prog = []; repEl.set(1); s.innerHTML = ""; msg.textContent = ""; show(); } else { done && done(defis.length, defis.length); msg.textContent = "Bravo, tu as programmé les quatre figures !"; } }; msg.append(" ", nx); }
    };
    el.append(title, h("p", { class: "small" }, "Indice : pour un polygone régulier, l'angle à tourner vaut 360° divisé par le nombre de côtés."), pal, repEl.el, head, list, ctrl, s, msg); show();
  };

  /* ================= Catalogue ================= */
  const SIMS_FOR = {
    "ma-nc-1": [["droite", "Placer des nombres sur la droite graduée"]],
    "ma-nc-2": [["sauts", "Les sauts sur la droite graduée"]],
    "ma-nc-3": [["fractions", "Comparer et simplifier avec des barres"]],
    "ma-nc-4": [["fractions", "Visualiser des fractions égales"]],
    "ma-nc-7": [["priorites", "Calculer dans le bon ordre"]],
    "ma-eg-1": [["repere", "Placer des points dans un repère"]],
    "ma-eg-2": [["triangle", "Le triangle à déformer"]],
    "ma-eg-4": [["aire", "L'aire du triangle en mouvement"]],
    "ma-eg-6": [["symetrie", "Le demi-tour autour d'un point"]],
    "ma-od-3": [["moyenne", "La moyenne qui bouge"]],
    "ma-od-4": [["proba", "Lancer un dé des milliers de fois"]],
    "ma-pf-1": [["vitesse", "Tableau et graphique de proportionnalité"]],
    "ma-pf-4": [["vitesse", "Distance, durée et vitesse"]],
    "ma-pi-1": [["tortue", "Programmer la tortue"]],
    "ma-pi-2": [["tortue", "Des figures avec une boucle"]],
    "te-p-2": [["tortue", "Programmer la tortue"]],
    "pc-m-1": [["etats", "L'eau qui change d'état"]],
    "pc-e-2": [["circuit", "Série ou dérivation ?"]],
    "pc-s-1": [["mouvement", "Chronophotographies"]],
    "pc-s-2": [["ombre", "Lumière et ombre portée"]],
  };
  const TYPE = { paires: "Associer", ordre: "Remettre dans l'ordre", classer: "Classer", vf: "Vrai ou faux", sim: "Manipuler" };
  function listFor(id) {
    const out = (SIMS_FOR[id] || []).map(([sim, titre]) => ({ t: "sim", sim, titre }));
    return out.concat((window.ACTIVITES && window.ACTIVITES[id]) || []);
  }
  function run(el, a, done) {
    el.innerHTML = "";
    if (a.t === "sim" && SIMS[a.sim]) return SIMS[a.sim](el, done);
    if (a.t === "paires") return paires(el, a, done);
    if (a.t === "ordre") return ordre(el, a, done);
    if (a.t === "classer") return classer(el, a, done);
    if (a.t === "vf") return classer(el, { ...a, consigne: a.consigne || "Vrai ou faux ?" }, done, ["Vrai", "Faux"]);
  }
  window.LABO = { schema, list: listFor, run, TYPE, SIMS };
})();
