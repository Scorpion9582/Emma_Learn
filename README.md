# Mon carnet

Application familiale d'aide aux devoirs pour le collège, calée sur le programme de l'Éducation nationale.
Elle sert à quatre choses : expliquer une notion, guider sur un exercice sans donner la réponse, réviser avec des quiz et des contrôles blancs, et suivre la progression par compétence. Deux espaces parents partagent le même suivi, chacun avec son propre code.

- **Hébergement** : Vercel (gratuit, usage personnel)
- **Données** : Supabase (gratuit, région Europe)
- **IA** : API Claude (Sonnet pour l'aide, Haiku pour les quiz)
- **Mises à jour** : chaque `git push` sur `main` redéploie l'app, qui se met à jour toute seule chez les deux parents.

## Mise en ligne (une seule fois)

### 1. Clé d'API Claude
1. Va sur https://console.anthropic.com et crée un compte.
2. Dans **Billing**, ajoute un moyen de paiement et un peu de crédit (5 € suffisent pour commencer).
3. Dans **Limits**, fixe une limite de dépense mensuelle (par exemple 10 $).
4. Dans **API Keys**, clique sur **Create Key** et copie la clé (elle commence par `sk-ant-`).

### 2. Base de données Supabase
1. Va sur https://supabase.com et crée un compte.
2. Crée un projet **New project** : nom `carnet`, région **Europe (Paris ou Frankfurt)**. Garde le mot de passe de la base, il ne servira pas ici.
3. Dans **SQL Editor**, ouvre **New query**, colle le contenu de [`supabase/schema.sql`](supabase/schema.sql) puis clique sur **Run**.
4. Dans **Project Settings > API** (ou **API Keys**), copie :
   - l'**URL du projet** (`https://xxxx.supabase.co`) ;
   - la **clé secrète** (`sb_secret_…`, ou à défaut la clé `service_role`). Ne la partage jamais.

### 3. Vercel
1. Va sur https://vercel.com et connecte-toi avec ton compte GitHub (offre **Hobby**).
2. **Add New > Project**, choisis le dépôt `Emma_Learn`, puis **Import**.
3. Ne change rien aux réglages de build. Ouvre **Environment Variables** et ajoute :

| Nom | Valeur |
|---|---|
| `ANTHROPIC_API_KEY` | la clé de l'étape 1 |
| `SUPABASE_URL` | l'URL de l'étape 2 |
| `SUPABASE_SECRET_KEY` | la clé secrète de l'étape 2 |
| `FAMILY_KEYS` | `papa:CLÉ1,maman:CLÉ2` (les deux clés fournies, au moins 16 caractères chacune) |

4. Clique sur **Deploy**. Après une minute, Vercel donne l'adresse de l'app, par exemple `https://emma-learn.vercel.app`.

### 4. Les liens des deux foyers
- Lien du premier foyer : `https://ADRESSE/?k=CLÉ1`
- Lien du second foyer : `https://ADRESSE/?k=CLÉ2`

Sur chaque ordinateur :
1. Ouvre le lien dans Chrome ou Edge.
2. Clique sur **Installer sur cet ordinateur**, en haut à droite. L'app arrive sur le bureau et dans le menu Démarrer.
3. Autre solution : dans l'espace parent, **Télécharger le raccourci pour le bureau** crée un fichier `Mon carnet.url` qu'il suffit de double-cliquer.

À la première ouverture de l'espace parent, chaque parent choisit son code.

## Fonctionnement

- `public/index.html` : l'application, qui s'installe sur l'ordinateur comme une app.
- `public/ref/5e.js` : le référentiel de la classe (matière > thème > compétence > notions).
- `api/ai.js` : les appels à Claude. La clé reste sur le serveur.
- `api/data.js` : le suivi partagé (profil, maîtrise par année, séances, erreurs signalées).
- `api/version.js` : la version déployée. L'app la vérifie au démarrage et toutes les 15 minutes, puis se recharge avec un écran « Mise à jour en cours… ». Si une séance est en cours, la mise à jour attend la fin.
- `api/ping.js` : appelé chaque jour par Vercel, pour que Supabase ne mette jamais le projet en pause.

### Passer en classe supérieure
Dans l'espace parent, rubrique **Année scolaire**, à partir de juillet : **Passer en 4e** ou **Rester en 5e**. L'année est archivée, son bilan reste imprimable, et les notions fragiles sont proposées « À consolider ».
Pour ajouter une classe : créer `public/ref/4e.js` sur le modèle de `5e.js`, puis l'ajouter dans `index.html` à côté de `<script src="/ref/5e.js">`.

### Modèles
Par défaut, l'aide utilise `claude-sonnet-5-5` et les quiz `claude-haiku-5-5`. Pour changer de modèle, ajoute les variables `MODEL_CHAT` ou `MODEL_QUIZ` dans Vercel.
