// Appels à Claude. La clé d'API reste ici, côté serveur.
import { auth, deny, noCache, body } from "./_lib.js";

export const config = { maxDuration: 60 };

const API = "https://api.anthropic.com/v1/messages";
const MODEL_CHAT = () => process.env.MODEL_CHAT || "claude-sonnet-5-5";
const MODEL_QUIZ = () => process.env.MODEL_QUIZ || "claude-haiku-5-5";

function headers() {
  return {
    "x-api-key": process.env.ANTHROPIC_API_KEY || "",
    "anthropic-version": "2023-06-01",
    "content-type": "application/json",
  };
}

// Les photos d'exercice (JPEG en base64) sont jointes au premier message de l'élève.
function buildMessages(messages, images) {
  const list = (Array.isArray(messages) ? messages : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, 8000) }));
  // On garde le premier message (il porte l'exercice) et les 18 derniers.
  const kept = list.length > 19 ? [list[0], ...list.slice(-18)] : list;
  if (kept.length && kept[0].role !== "user") kept.shift();
  const imgs = (Array.isArray(images) ? images : []).slice(0, 2).filter((s) => typeof s === "string" && s.length < 3_000_000);
  if (imgs.length && kept.length) {
    kept[0] = {
      role: "user",
      content: [
        ...imgs.map((data) => ({ type: "image", source: { type: "base64", media_type: "image/jpeg", data } })),
        { type: "text", text: kept[0].content },
      ],
    };
  }
  return kept;
}

export default async function handler(req, res) {
  noCache(res);
  if (req.method !== "POST") return res.status(405).end();
  if (!auth(req)) return deny(res);
  if (!process.env.ANTHROPIC_API_KEY) return res.status(500).json({ error: "Clé d'API Claude absente." });

  let b;
  try { b = await body(req); } catch { return res.status(400).json({ error: "Requête illisible." }); }
  const system = [{ type: "text", text: String(b.system || "").slice(0, 20000), cache_control: { type: "ephemeral" } }];
  const messages = buildMessages(b.messages, b.images);
  if (!messages.length) return res.status(400).json({ error: "Message vide." });

  // Génération de quiz : réponse complète en une fois.
  if (b.kind === "json") {
    try {
      const r = await fetch(API, {
        method: "POST",
        headers: headers(),
        body: JSON.stringify({ model: MODEL_QUIZ(), max_tokens: 4000, system, messages }),
      });
      const j = await r.json();
      if (!r.ok) return res.status(r.status === 429 ? 429 : 502).json({ error: (j.error && j.error.message) || "Erreur Claude" });
      const text = (j.content || []).filter((c) => c.type === "text").map((c) => c.text).join("");
      return res.status(200).json({ text });
    } catch (e) {
      console.error(e);
      return res.status(502).json({ error: "Claude ne répond pas." });
    }
  }

  // Conversation : le texte arrive au fil de l'eau.
  let r;
  try {
    r = await fetch(API, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ model: MODEL_CHAT(), max_tokens: 1500, stream: true, system, messages }),
    });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "Claude ne répond pas." });
  }
  if (!r.ok || !r.body) {
    const t = await r.text().catch(() => "");
    console.error("Claude", r.status, t.slice(0, 300));
    return res.status(r.status === 429 ? 429 : 502).json({ error: "Erreur Claude" });
  }

  res.status(200);
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("X-Accel-Buffering", "no");
  const reader = r.body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let nl;
      while ((nl = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (!line.startsWith("data:")) continue;
        let ev;
        try { ev = JSON.parse(line.slice(5)); } catch { continue; }
        if (ev.type === "content_block_delta" && ev.delta && ev.delta.type === "text_delta") res.write(ev.delta.text);
        if (ev.type === "error") res.write("\n\n(Je n'ai pas pu terminer ma réponse. Réessaie.)");
      }
    }
  } catch (e) {
    console.error(e);
    res.write("\n\n(La connexion a été coupée. Réessaie.)");
  }
  res.end();
}
