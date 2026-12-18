// Appelé chaque nuit par Vercel (voir vercel.json) :
// 1. sollicite Supabase pour que le projet gratuit ne soit jamais mis en pause ;
// 2. si l'app a servi dans les dernières 24 heures, enregistre une sauvegarde complète
//    dans le dépôt GitHub privé, sous sauvegardes/AAAA-MM-JJ.json (date du jour de travail).
import { sb, exportAll, backupToGitHub } from "./_lib.js";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  try {
    const since = Date.now() - 26 * 3600 * 1000;
    const recent = await sb("events?select=id&kind=eq.session&t=gte." + since + "&limit=1");
    let backup = { skipped: "pas de séance" };
    if (recent && recent.length) {
      const day = new Date(Date.now() - 12 * 3600 * 1000).toISOString().slice(0, 10);
      backup = await backupToGitHub("sauvegardes/" + day + ".json", await exportAll());
    }
    res.status(200).json({ ok: true, backup });
  } catch (e) {
    console.error(e);
    res.status(502).json({ ok: false });
  }
}
