// Outils communs aux fonctions serveur (Vercel ignore les fichiers qui commencent par « _ »).

// FAMILY_KEYS = "papa:clé1,maman:clé2"  ->  { "clé1": "papa", "clé2": "maman" }
function familyKeys() {
  const map = {};
  for (const part of (process.env.FAMILY_KEYS || "").split(",")) {
    const i = part.indexOf(":");
    if (i < 1) continue;
    const name = part.slice(0, i).trim();
    const key = part.slice(i + 1).trim();
    if (name && key.length >= 16) map[key] = name;
  }
  return map;
}

// Renvoie le nom du parent associé au lien, ou null si la clé est inconnue.
export function auth(req) {
  const key = String(req.headers["x-carnet-key"] || "");
  if (!key) return null;
  return familyKeys()[key] || null;
}

export function familyCount() {
  return new Set(Object.values(familyKeys())).size;
}

export function deny(res) {
  res.status(401).json({ error: "Lien invalide. Ouvre l'application avec le lien reçu." });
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
  const [kv, events] = await Promise.all([
    sb("kv?select=k,v,updated_at"),
    sb("events?select=id,kind,t,data&order=t.asc&limit=100000"),
  ]);
  return { format: "mon-carnet-sauvegarde", version: 1, exportedAt: new Date().toISOString(), kv: kv || [], events: events || [] };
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
