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
