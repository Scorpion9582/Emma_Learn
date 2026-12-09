// Numéro de version de l'app : l'identifiant du commit déployé par Vercel.
// L'app le compare au démarrage et régulièrement pour se mettre à jour toute seule.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const v = (process.env.VERCEL_GIT_COMMIT_SHA || "dev").slice(0, 7);
  res.status(200).json({ v, note: process.env.APP_NOTE || "" });
}
