// Outils communs aux fonctions serveur (Vercel ignore les fichiers qui commencent par « _ »).

import crypto from "node:crypto";

// Ancienne clé famille (FAMILY_KEYS = "maison:clé"). Elle ne sert plus qu'une fois :
// pour prouver qu'on est bien le propriétaire au moment de créer le compte admin.
export function legacyKeyOk(key) {
  for (const part of (process.env.FAMILY_KEYS || "").split(",")) {
    const i = part.indexOf(":");
    const k = i > 0 ? part.slice(i + 1).trim() : "";
    if (k.length >= 16 && key && k.length === key.length && crypto.timingSafeEqual(Buffer.from(k), Buffer.from(key))) return true;
  }
  return false;
}

/* ---------- Mots de passe, codes et jetons ---------- */
// Mots de passe : jamais stockés en clair, seulement brouillés avec scrypt (intégré à Node).
export function hashPwd(pwd) {
  const salt = crypto.randomBytes(16);
  const h = crypto.scryptSync(String(pwd).normalize("NFC"), salt, 32, { N: 16384, r: 8, p: 1 });
  return "s1$" + salt.toString("base64") + "$" + h.toString("base64");
}
export function checkPwd(pwd, stored) {
  const m = /^s1\$([^$]+)\$([^$]+)$/.exec(String(stored || ""));
  if (!m) return false;
  const h = crypto.scryptSync(String(pwd).normalize("NFC"), Buffer.from(m[1], "base64"), 32, { N: 16384, r: 8, p: 1 });
  const ref = Buffer.from(m[2], "base64");
  return ref.length === h.length && crypto.timingSafeEqual(ref, h);
}
export const sha = (s) => crypto.createHash("sha256").update(String(s)).digest("hex");
export const newId = () => crypto.randomUUID();
export const newToken = () => crypto.randomBytes(32).toString("base64url");
// Codes faciles à recopier : pas de 0/O, 1/I/L.
const ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function newCode(n = 6) {
  let out = "";
  for (const b of crypto.randomBytes(n)) out += ALPHA[b % ALPHA.length];
  return out;
}
export const normCode = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
export const codeHash = (login, code) => sha("act:" + login + ":" + normCode(code));

export const DAY = 864e5;
export const SESSION_DAYS = 90;

/* ---------- Sessions ---------- */
export const PUBLIC_USER = "id,login,role,prenom,nom,email";

export async function getUser(req) {
  const token = String(req.headers["x-carnet-session"] || "");
  if (token.length < 20) return null;
  const id = sha(token);
  const rows = await sb("sessions?select=id,user_id,seen,exp&id=eq." + id);
  const s = rows && rows[0];
  if (!s || s.exp < Date.now()) return null;
  const us = await sb("users?select=" + PUBLIC_USER + "&id=eq." + encodeURIComponent(s.user_id));
  const user = us && us[0];
  if (!user) return null;
  if (Date.now() - s.seen > DAY) {
    await sb("sessions?id=eq." + id, { method: "PATCH", prefer: "return=minimal", data: { seen: Date.now(), exp: Date.now() + SESSION_DAYS * DAY } });
  }
  user.sessionId = id;
  return user;
}

export async function createSession(userId, req) {
  const token = newToken();
  const ua = String((req && req.headers["user-agent"]) || "");
  const agent = [/Android/.test(ua) ? "Android" : /iPhone|iPad/.test(ua) ? "iPhone/iPad" : /Windows/.test(ua) ? "Windows" : /Mac/.test(ua) ? "Mac" : /Linux/.test(ua) ? "Linux" : "", /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : ""].filter(Boolean).join(" · ");
  const now = Date.now();
  await sb("sessions", { method: "POST", prefer: "return=minimal", data: [{ id: sha(token), user_id: userId, created: now, seen: now, exp: now + SESSION_DAYS * DAY, agent }] });
  return token;
}

// Enfants qu'un adulte peut suivre : tous pour l'admin, ses enfants liés pour un parent.
export async function childrenOf(user) {
  if (!user) return [];
  if (user.role === "enfant") return [user];
  if (user.role === "admin") return (await sb("users?select=" + PUBLIC_USER + "&role=eq.enfant&order=created_at.asc")) || [];
  const links = (await sb("links?select=child_id&parent_id=eq." + encodeURIComponent(user.id))) || [];
  if (!links.length) return [];
  return (await sb("users?select=" + PUBLIC_USER + "&id=in.(" + links.map((l) => '"' + l.child_id + '"').join(",") + ")&order=created_at.asc")) || [];
}

// L'élève dont on lit ou écrit le suivi.
export async function resolveEleve(user, wanted) {
  if (user.role === "enfant") return user.id;
  const kids = await childrenOf(user);
  const k = kids.find((c) => c.id === wanted) || kids[0];
  return k ? k.id : null;
}

export function deny(res) {
  res.status(401).json({ error: "Connexion nécessaire." });
}

export function noCache(res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
}

export async function body(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const text = Buffer.concat(chunks).toString("utf8");
  return text ? JSON.parse(text) : {};
}

// Accès à Supabase par son API REST, avec la clé secrète (jamais envoyée au navigateur).
export async function sb(path, { method = "GET", data, prefer } = {}) {
  const url = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = process.env.SUPABASE_SECRET_KEY || "";
  if (!url || !key) throw new Error("Supabase n'est pas configuré (SUPABASE_URL, SUPABASE_SECRET_KEY).");
  const headers = { apikey: key, "Content-Type": "application/json" };
  if (!key.startsWith("sb_")) headers.Authorization = "Bearer " + key; // anciennes clés JWT
  if (prefer) headers.Prefer = prefer;
  const r = await fetch(url + "/rest/v1/" + path, {
    method,
    headers,
    body: data === undefined ? undefined : JSON.stringify(data),
  });
  const text = await r.text();
  if (!r.ok) throw new Error("Supabase " + r.status + " : " + text.slice(0, 300));
  return text ? JSON.parse(text) : null;
}

// Export complet du suivi (profil, maîtrise de chaque année, séances, erreurs signalées).
export async function exportAll() {
  const [kv, events, users, links] = await Promise.all([
    sb("kv?select=k,v,updated_at"),
    sb("events?select=id,kind,t,owner,data&order=t.asc&limit=100000"),
    sb("users?select=" + PUBLIC_USER + ",created_at").catch(() => []),
    sb("links?select=parent_id,child_id").catch(() => []),
  ]);
  // Les comptes sont exportés sans mots de passe ni codes.
  return { format: "mon-carnet-sauvegarde", version: 2, exportedAt: new Date().toISOString(), users: users || [], links: links || [], kv: kv || [], events: events || [] };
}

// Sauvegarde dans un dépôt GitHub privé (GITHUB_BACKUP_REPO = "compte/depot", GITHUB_BACKUP_TOKEN = jeton limité à ce dépôt).
export async function backupToGitHub(path, data) {
  const repo = process.env.GITHUB_BACKUP_REPO || "";
  const token = process.env.GITHUB_BACKUP_TOKEN || "";
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo) || !token) return { skipped: "non configurée" };
  const url = "https://api.github.com/repos/" + repo + "/contents/" + path;
  const headers = {
    Authorization: "Bearer " + token,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "mon-carnet-sauvegarde",
  };
  const cur = await fetch(url, { headers });
  if (cur.ok) return { skipped: "déjà faite" };
  if (cur.status !== 404) throw new Error("GitHub " + cur.status + " : " + (await cur.text()).slice(0, 200));
  const r = await fetch(url, {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({
      message: "Sauvegarde du " + path.replace(/^.*\/|\.json$/g, ""),
      content: Buffer.from(JSON.stringify(data, null, 1), "utf8").toString("base64"),
    }),
  });
  if (!r.ok) throw new Error("GitHub " + r.status + " : " + (await r.text()).slice(0, 200));
  return { saved: path };
}

/* ---------- Création de comptes ---------- */
export const slug = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
export const cleanName = (s) => String(s || "").replace(/\s+/g, " ").trim().slice(0, 40);

// prénom.nom, puis prénom.nom2, prénom.nom3… en cas d'homonyme.
export async function makeLogin(prenom, nom) {
  const base = slug(prenom) + "." + slug(nom);
  for (let i = 1; i < 50; i++) {
    const login = i === 1 ? base : base + i;
    const r = await sb("users?select=id&login=eq." + encodeURIComponent(login));
    if (!r || !r.length) return login;
  }
  throw new Error("Trop d'homonymes.");
}

export const minPwd = (role) => (role === "enfant" ? 6 : 8);
export function pwdError(pwd, role) {
  const p = String(pwd || "");
  if (p.length < minPwd(role)) return "Le mot de passe doit faire au moins " + minPwd(role) + " caractères.";
  if (p.length > 100) return "Mot de passe trop long.";
  return "";
}

// Nouveau code d'activation (7 jours). Remet le mot de passe à zéro et déconnecte tous les appareils.
export async function issueActivation(user) {
  const code = newCode(6);
  await sb("users?id=eq." + encodeURIComponent(user.id), { method: "PATCH", prefer: "return=minimal", data: { pwd: null, act_hash: codeHash(user.login, code), act_exp: Date.now() + 7 * DAY, fails: 0, locked_until: 0 } });
  await sb("sessions?user_id=eq." + encodeURIComponent(user.id), { method: "DELETE", prefer: "return=minimal" });
  return code;
}
