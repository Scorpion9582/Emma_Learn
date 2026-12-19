// Gestion des comptes : l'admin gère tout le monde, un parent gère ses enfants.
import {
  sb, body, noCache, deny, getUser, childrenOf, newId,
  makeLogin, cleanName, issueActivation, PUBLIC_USER,
} from "./_lib.js";

const q = (id) => encodeURIComponent(id);

// Comptes visibles : tous pour l'admin ; soi-même et ses enfants pour un parent.
async function visible(me) {
  if (me.role === "admin") return (await sb("users?select=" + PUBLIC_USER + ",pwd,act_exp,locked_until,created_at&order=created_at.asc")) || [];
  const kids = await childrenOf(me);
  const ids = [me.id, ...kids.map((k) => k.id)];
  return (await sb("users?select=" + PUBLIC_USER + ",pwd,act_exp,locked_until,created_at&id=in.(" + ids.map((i) => '"' + i + '"').join(",") + ")&order=created_at.asc")) || [];
}

async function canManage(me, id) {
  if (me.role === "admin") return true;
  if (me.role !== "parent") return false;
  return (await childrenOf(me)).some((k) => k.id === id);
}

export default async function handler(req, res) {
  noCache(res);
  try {
    const me = await getUser(req);
    if (!me) return deny(res);
    if (me.role === "enfant") return res.status(403).json({ error: "Réservé aux parents." });

    if (req.method === "GET") {
      const users = await visible(me);
      const ids = users.map((u) => '"' + u.id + '"').join(",");
      const [sessions, links] = await Promise.all([
        sb("sessions?select=id,user_id,seen,exp,agent&user_id=in.(" + ids + ")&order=seen.desc"),
        sb("links?select=parent_id,child_id"),
      ]);
      const now = Date.now();
      return res.status(200).json({
        me: me.id,
        users: users.map((u) => ({
          id: u.id, login: u.login, role: u.role, prenom: u.prenom, nom: u.nom, email: u.email || null,
          etat: u.locked_until > now ? "bloque" : u.pwd ? "actif" : u.act_exp > now ? "en_attente" : "code_expire",
          appareils: (sessions || []).filter((s) => s.user_id === u.id && s.exp > now).map((s) => ({ id: s.id.slice(0, 8), agent: s.agent || "Appareil", vu: s.seen, actuel: s.id === me.sessionId })),
          parents: (links || []).filter((l) => l.child_id === u.id).map((l) => l.parent_id),
          enfants: (links || []).filter((l) => l.parent_id === u.id).map((l) => l.child_id),
        })),
      });
    }

    if (req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return res.status(405).end();
    }
    const b = await body(req);

    if (b.op === "create") {
      const role = b.role === "parent" ? "parent" : "enfant";
      if (role === "parent" && me.role !== "admin") return res.status(403).json({ error: "Seul l'admin peut créer un compte parent." });
      const prenom = cleanName(b.prenom), nom = cleanName(b.nom);
      if (!prenom || !nom) return res.status(400).json({ error: "Prénom et nom obligatoires." });
      const email = role === "parent" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(b.email || "").trim()) ? String(b.email).trim().slice(0, 120) : null;
      const user = { id: newId(), login: await makeLogin(prenom, nom), role, prenom, nom, email };
      await sb("users", { method: "POST", prefer: "return=minimal", data: [user] });
      // Liens parent ↔ enfant.
      let links = [];
      if (role === "enfant") {
        links = [{ parent_id: me.id, child_id: user.id }];
      } else {
        const allowed = (await childrenOf(me)).map((k) => k.id);
        links = (Array.isArray(b.enfants) ? b.enfants : []).filter((id) => allowed.includes(id)).map((id) => ({ parent_id: user.id, child_id: id }));
      }
      if (links.length) await sb("links", { method: "POST", prefer: "return=minimal", data: links });
      const code = await issueActivation(user);
      return res.status(200).json({ login: user.login, prenom, code });
    }

    const target = String(b.id || "");
    if (!target) return res.status(400).json({ error: "Compte manquant." });
    const t = (await sb("users?select=" + PUBLIC_USER + "&id=eq." + q(target)))[0];
    if (!t) return res.status(404).json({ error: "Compte introuvable." });
    if (!(await canManage(me, target))) return res.status(403).json({ error: "Tu ne peux pas gérer ce compte." });

    // Mot de passe oublié : nouveau code d'activation, l'utilisateur choisit un nouveau mot de passe.
    if (b.op === "reset") {
      if (target === me.id) return res.status(400).json({ error: "Pour ton propre compte, utilise « Changer mon mot de passe »." });
      const code = await issueActivation(t);
      return res.status(200).json({ login: t.login, prenom: t.prenom, code });
    }

    if (b.op === "logout_all") {
      await sb("sessions?user_id=eq." + q(target) + (target === me.id ? "&id=neq." + me.sessionId : ""), { method: "DELETE", prefer: "return=minimal" });
      return res.status(200).json({ ok: true });
    }

    if (b.op === "delete") {
      if (me.role !== "admin") return res.status(403).json({ error: "Réservé à l'admin." });
      if (target === me.id) return res.status(400).json({ error: "Tu ne peux pas supprimer ton propre compte." });
      // Le suivi de l'enfant est conservé dans la base (et dans les sauvegardes).
      await sb("users?id=eq." + q(target), { method: "DELETE", prefer: "return=minimal" });
      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ error: "Opération inconnue." });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "Le serveur ne répond pas. Réessaie dans un instant." });
  }
}
