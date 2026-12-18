// Lecture et écriture du suivi partagé entre les deux foyers.
import { auth, deny, noCache, body, sb, familyCount, exportAll } from "./_lib.js";

const KEY_OK = /^(profil|parcours|maitrise:[0-9a-z]+:\d{4}-\d{4}|adulte:[a-z]{2})$/;
const MAX_BYTES = 200_000;

function stamp(m) {
  return Math.max((m && m.last) || 0, (m && m.vu) || 0);
}

// Deux ordinateurs peuvent enregistrer presque en même temps :
// pour chaque compétence, on garde la version la plus récente.
function mergeMaitrise(oldV, newV) {
  const out = { ...(oldV || {}) };
  for (const [id, m] of Object.entries(newV || {})) {
    if (!out[id] || stamp(m) >= stamp(out[id])) out[id] = m;
  }
  return out;
}

export default async function handler(req, res) {
  noCache(res);
  const parent = auth(req);
  if (!parent) return deny(res);

  try {
    if (req.method === "GET" && req.query && req.query.export === "1") {
      res.setHeader("Content-Disposition", 'attachment; filename="sauvegarde-carnet.json"');
      return res.status(200).json(await exportAll());
    }

    if (req.method === "GET") {
      const [kv, sessions, signalements] = await Promise.all([
        sb("kv?select=k,v"),
        sb("events?select=data&kind=eq.session&order=t.desc&limit=300"),
        sb("events?select=data&kind=eq.signalement&order=t.desc&limit=60"),
      ]);
      return res.status(200).json({
        parent,
        foyers: familyCount(),
        kv: Object.fromEntries((kv || []).map((r) => [r.k, r.v])),
        sessions: (sessions || []).map((r) => r.data),
        signalements: (signalements || []).map((r) => r.data),
      });
    }

    if (req.method === "POST") {
      const b = await body(req);
      if (JSON.stringify(b).length > MAX_BYTES) return res.status(413).json({ error: "Données trop volumineuses." });

      if (b.op === "set") {
        if (!KEY_OK.test(String(b.k)) || typeof b.v !== "object" || b.v === null) {
          return res.status(400).json({ error: "Clé refusée." });
        }
        let v = b.v;
        if (b.k.startsWith("maitrise:")) {
          const cur = await sb("kv?select=v&k=eq." + encodeURIComponent(b.k));
          v = mergeMaitrise(cur && cur[0] && cur[0].v, v);
        }
        await sb("kv?on_conflict=k", {
          method: "POST",
          prefer: "resolution=merge-duplicates,return=minimal",
          data: [{ k: b.k, v, updated_at: new Date().toISOString() }],
        });
        return res.status(200).json({ ok: true, v });
      }

      if (b.op === "event") {
        const kind = b.kind;
        const d = b.data;
        if (!["session", "signalement"].includes(kind) || !d || typeof d.id !== "string" || d.id.length > 40) {
          return res.status(400).json({ error: "Événement refusé." });
        }
        d.parent = parent;
        await sb("events?on_conflict=id", {
          method: "POST",
          prefer: "resolution=merge-duplicates,return=minimal",
          data: [{ id: d.id, kind, t: Number(d.t) || Date.now(), data: d }],
        });
        return res.status(200).json({ ok: true });
      }

      // Remise à zéro d'une matière (ou de tout) pour la classe en cours :
      // efface la maîtrise et les séances de l'élève, garde l'espace adulte.
      if (b.op === "reset") {
        const classe = String(b.classe || ""), annee = String(b.annee || ""), mat = String(b.mat || "");
        const comps = Array.isArray(b.comps) ? b.comps.map(String) : null;
        if (comps && (!comps.length || comps.length > 200 || !comps.every((c) => /^[a-z]{2}-[0-9a-z-]{1,30}$/.test(c)))) {
          return res.status(400).json({ error: "Notions refusées." });
        }
        if (!/^[0-9a-z]+$/.test(classe) || !/^\d{4}-\d{4}$/.test(annee) || !/^(all|[a-z]{2})$/.test(mat)) {
          return res.status(400).json({ error: "Remise à zéro refusée." });
        }
        const k = "maitrise:" + classe + ":" + annee;
        const cur = await sb("kv?select=v&k=eq." + encodeURIComponent(k));
        const old = (cur && cur[0] && cur[0].v) || {};
        const v = {};
        if (comps) for (const [id, m] of Object.entries(old)) { if (!comps.includes(id)) v[id] = m; }
        else if (mat !== "all") for (const [id, m] of Object.entries(old)) if (!id.startsWith(mat + "-")) v[id] = m;
        await sb("kv?on_conflict=k", {
          method: "POST",
          prefer: "resolution=merge-duplicates,return=minimal",
          data: [{ k, v, updated_at: new Date().toISOString() }],
        });
        let f = "events?kind=eq.session&data->>classe=eq." + encodeURIComponent(classe) +
          "&data->>annee=eq." + encodeURIComponent(annee) + "&data->>profil=is.null";
        if (comps) f += "&data->>comp=in.(" + comps.map((c) => '"' + c + '"').join(",") + ")";
        else if (mat !== "all") f += "&data->>mat=eq." + mat;
        await sb(f, { method: "DELETE", prefer: "return=minimal" });
        return res.status(200).json({ ok: true, v });
      }

      return res.status(400).json({ error: "Opération inconnue." });
    }

    res.setHeader("Allow", "GET, POST");
    return res.status(405).end();
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "La base de données ne répond pas." });
  }
}
