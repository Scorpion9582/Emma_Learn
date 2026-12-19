// Connexion, première connexion (code d'activation), code de secours de l'admin,
// et création initiale des comptes à partir de l'ancienne clé famille.
import {
  sb, body, noCache, deny, getUser, createSession, childrenOf, legacyKeyOk,
  hashPwd, checkPwd, codeHash, newCode, newId, normCode, sha, DAY,
  makeLogin, cleanName, pwdError, issueActivation, PUBLIC_USER,
} from "./_lib.js";

const LOCK_MIN = 15;
const MAX_FAILS = 5;
const generic = "Identifiant ou mot de passe incorrect.";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const normLogin = (l) => String(l || "").trim().toLowerCase().replace(/\s+/g, "");

async function findUser(login) {
  const r = await sb("users?select=*&login=eq." + encodeURIComponent(normLogin(login)));
  return r && r[0];
}

// Après 5 erreurs : compte bloqué 15 minutes.
function lockedMsg(u) {
  const min = Math.max(1, Math.ceil((u.locked_until - Date.now()) / 60000));
  return "Trop d'essais. Réessaie dans " + min + " minute" + (min > 1 ? "s" : "") + ".";
}
async function fail(u) {
  const fails = (u.fails || 0) + 1;
  const data = fails >= MAX_FAILS ? { fails: 0, locked_until: Date.now() + LOCK_MIN * 60000 } : { fails };
  await sb("users?id=eq." + encodeURIComponent(u.id), { method: "PATCH", prefer: "return=minimal", data });
}
async function success(u, patch = {}) {
  await sb("users?id=eq." + encodeURIComponent(u.id), { method: "PATCH", prefer: "return=minimal", data: { fails: 0, locked_until: 0, ...patch } });
}
const pub = (u) => ({ id: u.id, login: u.login, role: u.role, prenom: u.prenom, nom: u.nom, email: u.email || null });

export default async function handler(req, res) {
  noCache(res);
  try {
    if (req.method === "GET") {
      let user;
      try {
        user = await getUser(req);
      } catch (e) {
        // Tables pas encore créées dans Supabase.
        return res.status(200).json({ ready: false });
      }
      if (user) return res.status(200).json({ ready: true, user: pub(user), children: (await childrenOf(user)).map(pub) });
      let any;
      try {
        any = await sb("users?select=id&limit=1");
      } catch (e) {
        return res.status(200).json({ ready: false });
      }
      return res.status(401).json({ ready: true, setup: !(any && any.length) });
    }

    if (req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return res.status(405).end();
    }
    const b = await body(req);

    /* --- Connexion --- */
    if (b.op === "login") {
      const u = await findUser(b.login);
      if (!u) { await wait(400); return res.status(400).json({ error: generic }); }
      if (u.locked_until > Date.now()) return res.status(429).json({ error: lockedMsg(u) });
      if (!u.pwd) return res.status(400).json({ error: "Ce compte n'est pas encore activé : choisis « Première connexion » avec ton code d'activation.", activate: true });
      if (!checkPwd(b.password, u.pwd)) { await fail(u); return res.status(400).json({ error: generic }); }
      await success(u);
      return res.status(200).json({ token: await createSession(u.id, req), user: pub(u) });
    }

    /* --- Première connexion, ou après une réinitialisation --- */
    if (b.op === "activate") {
      const u = await findUser(b.login);
      const bad = "Identifiant ou code d'activation incorrect.";
      if (!u) { await wait(400); return res.status(400).json({ error: bad }); }
      if (u.locked_until > Date.now()) return res.status(429).json({ error: lockedMsg(u) });
      if (!u.act_hash || u.act_hash !== codeHash(u.login, b.code)) { await fail(u); return res.status(400).json({ error: bad }); }
      if (u.act_exp < Date.now()) return res.status(400).json({ error: "Ce code d'activation a expiré. Demande un nouveau code à ton parent." });
      const pe = pwdError(b.password, u.role);
      if (pe) return res.status(400).json({ error: pe });
      await success(u, { pwd: hashPwd(b.password), act_hash: null, act_exp: 0 });
      return res.status(200).json({ token: await createSession(u.id, req), user: pub(u) });
    }

    /* --- Mot de passe oublié de l'admin : code de secours --- */
    if (b.op === "recover") {
      const u = await findUser(b.login);
      const bad = "Identifiant ou code de secours incorrect.";
      if (!u || u.role !== "admin" || !u.rec_hash) { await wait(400); return res.status(400).json({ error: bad }); }
      if (u.locked_until > Date.now()) return res.status(429).json({ error: lockedMsg(u) });
      if (!checkPwd(normCode(b.code), u.rec_hash)) { await fail(u); return res.status(400).json({ error: bad }); }
      const pe = pwdError(b.password, u.role);
      if (pe) return res.status(400).json({ error: pe });
      const rec = newCode(16);
      await success(u, { pwd: hashPwd(b.password), rec_hash: hashPwd(rec) });
      await sb("sessions?user_id=eq." + encodeURIComponent(u.id), { method: "DELETE", prefer: "return=minimal" });
      return res.status(200).json({ token: await createSession(u.id, req), user: pub(u), recovery: fmtRec(rec) });
    }

    /* --- Création initiale (une seule fois), avec l'ancienne clé famille --- */
    if (b.op === "setup") {
      const any = await sb("users?select=id&limit=1");
      if (any && any.length) return res.status(409).json({ error: "Les comptes existent déjà." });
      if (!legacyKeyOk(String(b.familyKey || ""))) { await wait(400); return res.status(403).json({ error: "Ouvre cette page depuis un appareil où le carnet fonctionnait déjà." }); }
      const a = b.admin || {}, c = b.enfant || {};
      const ap = cleanName(a.prenom), an = cleanName(a.nom), cp = cleanName(c.prenom), cn = cleanName(c.nom);
      if (!ap || !an || !cp || !cn) return res.status(400).json({ error: "Prénoms et noms obligatoires." });
      const pe = pwdError(a.password, "admin");
      if (pe) return res.status(400).json({ error: pe });

      const admin = { id: newId(), login: await makeLogin(ap, an), role: "admin", prenom: ap, nom: an, email: cleanEmail(a.email) };
      const rec = newCode(16);
      await sb("users", { method: "POST", prefer: "return=minimal", data: [{ ...admin, pwd: hashPwd(a.password), rec_hash: hashPwd(rec) }] });
      const child = { id: newId(), login: await makeLogin(cp, cn), role: "enfant", prenom: cp, nom: cn };
      await sb("users", { method: "POST", prefer: "return=minimal", data: [child] });
      await sb("links", { method: "POST", prefer: "return=minimal", data: [{ parent_id: admin.id, child_id: child.id }] });
      const code = await issueActivation(child);
      await migrate(admin.id, child.id);
      return res.status(200).json({ token: await createSession(admin.id, req), user: pub(admin), recovery: fmtRec(rec), enfant: { login: child.login, prenom: cp, code } });
    }

    /* --- Actions d'un utilisateur connecté --- */
    const me = await getUser(req);
    if (!me) return deny(res);

    if (b.op === "logout") {
      await sb("sessions?id=eq." + me.sessionId, { method: "DELETE", prefer: "return=minimal" });
      return res.status(200).json({ ok: true });
    }

    if (b.op === "password") {
      const full = (await sb("users?select=*&id=eq." + encodeURIComponent(me.id)))[0];
      if (full.locked_until > Date.now()) return res.status(429).json({ error: lockedMsg(full) });
      if (!checkPwd(b.old, full.pwd)) { await fail(full); return res.status(400).json({ error: "Mot de passe actuel incorrect." }); }
      const pe = pwdError(b.password, me.role);
      if (pe) return res.status(400).json({ error: pe });
      await success(full, { pwd: hashPwd(b.password) });
      // Les autres appareils sont déconnectés.
      await sb("sessions?user_id=eq." + encodeURIComponent(me.id) + "&id=neq." + me.sessionId, { method: "DELETE", prefer: "return=minimal" });
      return res.status(200).json({ ok: true });
    }

    if (b.op === "recovery") {
      if (me.role !== "admin") return res.status(403).json({ error: "Réservé à l'admin." });
      const full = (await sb("users?select=*&id=eq." + encodeURIComponent(me.id)))[0];
      if (!checkPwd(b.old, full.pwd)) { await fail(full); return res.status(400).json({ error: "Mot de passe incorrect." }); }
      const rec = newCode(16);
      await success(full, { rec_hash: hashPwd(rec) });
      return res.status(200).json({ recovery: fmtRec(rec) });
    }

    return res.status(400).json({ error: "Opération inconnue." });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "Le serveur ne répond pas. Réessaie dans un instant." });
  }
}

const fmtRec = (r) => r.match(/.{1,4}/g).join("-");
function cleanEmail(e) {
  const s = String(e || "").trim().slice(0, 120);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : null;
}

// Rattache les données d'avant les comptes : suivi scolaire → l'enfant, « Mes langues » → l'admin.
async function migrate(adminId, childId) {
  const kv = (await sb("kv?select=k,v,updated_at")) || [];
  const old = kv.filter((r) => !r.k.includes("/"));
  if (old.length) {
    await sb("kv?on_conflict=k", {
      method: "POST",
      prefer: "resolution=merge-duplicates,return=minimal",
      data: old.map((r) => ({ k: (r.k.startsWith("adulte:") ? adminId : childId) + "/" + r.k, v: r.v, updated_at: r.updated_at })),
    });
    await sb("kv?k=in.(" + old.map((r) => '"' + r.k + '"').join(",") + ")", { method: "DELETE", prefer: "return=minimal" });
  }
  await sb("events?owner=is.null&data->>profil=eq.adulte", { method: "PATCH", prefer: "return=minimal", data: { owner: adminId } });
  await sb("events?owner=is.null", { method: "PATCH", prefer: "return=minimal", data: { owner: childId } });
}
