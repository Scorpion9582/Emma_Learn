// Lecture et écriture du suivi : celui de l'élève (enfant connecté, ou enfant suivi par le parent)
// et l'espace « Mes langues » de l'adulte connecté.
import { getUser, resolveEleve, childrenOf, deny, noCache, body, sb, exportAll } from "./_lib.js";

const KEY_OK = /^(profil|parcours|prefs|maitrise:[0-9a-z]+:\d{4}-\d{4}|adulte:[a-z]{2})$/;
const ADULT_KEY = /^adulte:/;
const q = (s) => encodeURIComponent(s);
const strip = (rows) => Object.fromEntries((rows || []).map((r) => [r.k.slice(r.k.indexOf("/") + 1), r.v]));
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
  try {
    const me = await getUser(req);
    if (!me) return deny(res);
    const wanted = (req.query && req.query.eleve) || (req.headers["x-carnet-eleve"] || "");
    const eleve = await resolveEleve(me, String(wanted));
    const adult = me.role !== "enfant";
    // Propriétaire d'une clé : l'adulte pour « Mes langues », sinon l'élève suivi.
    // Préférences (thème…) : toujours celles de la personne connectée.
    const ownerOf = (k) => (k === "prefs" ? me.id : ADULT_KEY.test(k) ? (adult ? me.id : null) : eleve);

    if (req.method === "GET" && req.query && req.query.export === "1") {
      if (!adult) return res.status(403).json({ error: "Réservé aux parents." });
      res.setHeader("Content-Disposition", 'attachment; filename="sauvegarde-carnet.json"');
      return res.status(200).json(await exportAll());
    }

    if (req.method === "GET") {
      const owners = [eleve, adult ? me.id : null].filter(Boolean);
      const inOwners = "(" + owners.map((o) => '"' + o + '"').join(",") + ")";
      const [kvE, kvA, kvP, sessions, signalements] = await Promise.all([
        eleve ? sb("kv?select=k,v&k=like." + q(eleve + "/*")) : [],
        adult ? sb("kv?select=k,v&k=like." + q(me.id + "/adulte:*")) : [],
        adult ? sb("kv?select=k,v&k=eq." + q(me.id + "/prefs")) : [],
        owners.length ? sb("events?select=data&kind=eq.session&owner=in." + inOwners + "&order=t.desc&limit=300") : [],
        eleve ? sb("events?select=data&kind=eq.signalement&owner=eq." + q(eleve) + "&order=t.desc&limit=60") : [],
      ]);
      const childKey = (r) => { const k = r.k.slice(r.k.indexOf("/") + 1); return !ADULT_KEY.test(k) && !(adult && k === "prefs"); };
      const kv = { ...strip((kvE || []).filter(childKey)), ...strip(kvA), ...strip(kvP) };
      return res.status(200).json({
        user: { id: me.id, role: me.role, prenom: me.prenom, nom: me.nom, login: me.login },
        eleve,
        enfants: adult ? (await childrenOf(me)).map((c) => ({ id: c.id, prenom: c.prenom, nom: c.nom, login: c.login })) : [],
        kv,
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
        // L'élève ne règle ni son parcours ni les notions proposées : c'est le rôle du parent.
        if (!adult && b.k === "parcours") return res.status(403).json({ error: "Réservé aux parents." });
        const owner = ownerOf(b.k);
        if (!owner) return res.status(403).json({ error: "Clé refusée." });
        const full = owner + "/" + b.k;
        let v = b.v;
        if (b.k.startsWith("maitrise:")) {
          const cur = await sb("kv?select=v&k=eq." + q(full));
          v = mergeMaitrise(cur && cur[0] && cur[0].v, v);
        }
        if (!adult && b.k === "profil") {
          const cur = await sb("kv?select=v&k=eq." + q(full));
          const old = (cur && cur[0] && cur[0].v) || {};
          v = { ...old, ...v, pins: old.pins || [] };
        }
        await sb("kv?on_conflict=k", {
          method: "POST",
          prefer: "resolution=merge-duplicates,return=minimal",
          data: [{ k: full, v, updated_at: new Date().toISOString() }],
        });
        return res.status(200).json({ ok: true, v });
      }

      if (b.op === "event") {
        const kind = b.kind;
        const d = b.data;
        if (!["session", "signalement"].includes(kind) || !d || typeof d.id !== "string" || d.id.length > 40) {
          return res.status(400).json({ error: "Événement refusé." });
        }
        const own = kind === "session" && d.profil === "adulte" ? (adult ? me.id : null) : eleve;
        if (!own) return res.status(400).json({ error: "Événement refusé." });
        d.parent = me.role === "enfant" ? "" : me.prenom;
        await sb("events?on_conflict=id", {
          method: "POST",
          prefer: "resolution=merge-duplicates,return=minimal",
          data: [{ id: d.id, kind, t: Number(d.t) || Date.now(), owner: own, data: d }],
        });
        return res.status(200).json({ ok: true });
      }

      // Remise à zéro d'une matière (ou de tout) pour la classe en cours :
      // efface la maîtrise et les séances de l'élève, garde l'espace adulte.
      if (b.op === "reset") {
        if (!adult) return res.status(403).json({ error: "Réservé aux parents." });
        if (!eleve) return res.status(400).json({ error: "Aucun élève." });
        const classe = String(b.classe || ""), annee = String(b.annee || ""), mat = String(b.mat || "");
        const comps = Array.isArray(b.comps) ? b.comps.map(String) : null;
        if (comps && (!comps.length || comps.length > 200 || !comps.every((c) => /^[a-z]{2}-[0-9a-z-]{1,30}$/.test(c)))) {
          return res.status(400).json({ error: "Notions refusées." });
        }
        if (!/^[0-9a-z]+$/.test(classe) || !/^\d{4}-\d{4}$/.test(annee) || !/^(all|[a-z]{2})$/.test(mat)) {
          return res.status(400).json({ error: "Remise à zéro refusée." });
        }
        const k = eleve + "/maitrise:" + classe + ":" + annee;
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
        let f = "events?kind=eq.session&owner=eq." + q(eleve) + "&data->>classe=eq." + encodeURIComponent(classe) +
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
