// Appelé chaque jour par Vercel (voir vercel.json) pour que le projet Supabase gratuit
// ne soit jamais mis en pause pendant les vacances.
import { sb } from "./_lib.js";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  try {
    await sb("kv?select=k&limit=1");
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(502).json({ ok: false });
  }
}
