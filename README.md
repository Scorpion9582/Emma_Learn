# Mon carnet

Application familiale d'aide aux devoirs pour le collège, calée sur le programme de l'Éducation nationale.
Elle sert à quatre choses : expliquer une notion, guider sur un exercice sans donner la réponse, réviser avec des quiz et des contrôles blancs, et suivre la progression par compétence. Elle s'utilise sur téléphone, tablette ou ordinateur, en même temps, avec la même progression partout. Un second foyer peut être ajouté plus tard avec son propre lien et son propre code parent.

**Garde-fou :** dans les parties écrites, chaque message de l'élève est d'abord vérifié par un modèle rapide. S'il sort du sujet en cours, il est barré, le tuteur ramène gentiment au travail, et le nombre de messages hors sujet apparaît dans le journal de l'espace parent. Si l'élève exprime de la tristesse ou un danger, le tuteur répond avec douceur et l'oriente vers un adulte de confiance ou le 119.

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
| `GITHUB_BACKUP_REPO` | `Scorpion9582/Emma_Learn_sauvegardes` (voir étape 3 bis) |
| `GITHUB_BACKUP_TOKEN` | le jeton GitHub de l'étape 3 bis |
| `FAMILY_KEYS` | `maison:CLÉ` (la clé fournie, au moins 16 caractères). Pour ajouter un second foyer plus tard : `maison:CLÉ1,maman:CLÉ2` |

4. Clique sur **Deploy**. Après une minute, Vercel donne l'adresse de l'app, par exemple `https://emma-learn.vercel.app`.

### 3 bis. Sauvegarde automatique (5 min, recommandé)
Chaque nuit, si le carnet a servi dans la journée, une copie complète du suivi est enregistrée dans un dépôt GitHub privé, sous `sauvegardes/AAAA-MM-JJ.json`.
1. Sur GitHub, crée un dépôt **privé** nommé `Emma_Learn_sauvegardes` (coche « Add a README »).
2. Va dans **Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token**.
   - **Repository access** : *Only select repositories* → `Emma_Learn_sauvegardes` uniquement.
   - **Permissions > Repository permissions > Contents** : *Read and write*.
   - Choisis la durée de validité la plus longue proposée, et note la date d'expiration pour le renouveler.
3. Copie le jeton (`github_pat_…`) dans les variables Vercel `GITHUB_BACKUP_TOKEN` et `GITHUB_BACKUP_REPO`.

Sans ces deux variables, l'app fonctionne normalement, mais sans sauvegarde automatique. Le bouton **Télécharger une sauvegarde** de l'espace parent reste disponible dans tous les cas.

### 4. Installer l'app sur le téléphone et la tablette
Le lien personnel est `https://ADRESSE/?k=CLÉ`. Ouvre-le une fois sur chaque appareil :
- **Android** (téléphone ou tablette), dans Chrome : touche **Installer l'application** en haut de l'écran, ou menu ⋮ > **Installer l'application**.
- **iPhone ou iPad**, dans Safari : bouton **Partager** > **Sur l'écran d'accueil**.
- **Ordinateur** (Chrome ou Edge) : bouton **Installer l'application**, ou le raccourci `Mon carnet.url` téléchargeable depuis l'espace parent.

L'icône « Mon carnet » apparaît alors comme une vraie app. Tous les appareils partagent la même progression. À la première ouverture de l'espace parent, choisis ton code : il protège l'espace parent sur tous les appareils.

## Fonctionnement

- `public/index.html` : l'application, qui s'installe sur l'ordinateur comme une app.
- `public/ref/5e.js` : le référentiel de la classe (matière > thème > compétence > notions).
- `api/ai.js` : les appels à Claude. La clé reste sur le serveur.
- `api/data.js` : le suivi partagé (profil, maîtrise par année, séances, erreurs signalées).
- `api/version.js` : la version déployée. L'app la vérifie au démarrage et toutes les 15 minutes, puis se recharge avec un écran « Mise à jour en cours… ». Si une séance est en cours, la mise à jour attend la fin.
- `api/ping.js` : appelé chaque jour par Vercel, pour que Supabase ne mette jamais le projet en pause.

### Oral (anglais et espagnol)
L'onglet **Oral** propose deux exercices :
- **Répéter** : l'app lit une phrase, l'élève la répète au micro, et les mots reconnus s'affichent en vert, ceux à retravailler en orange.
- **Parler** : une petite scène jouée (se présenter, commander au café…). Le tuteur parle à voix haute, l'élève répond au micro.

Dans les cours et les quiz d'anglais et d'espagnol, les mots étrangers sont surlignés : un appui les fait entendre. La voix et la reconnaissance vocale sont celles du navigateur (Chrome) ; la reconnaissance passe par les serveurs de Google, et l'app ne garde que le texte reconnu, jamais le son.

### Espace adulte « Mes langues »
Un espace personnel pour le parent, séparé du suivi de l'élève : **anglais du Canada** (voix et micro en anglais canadien, orthographe et vocabulaire canadiens) et **allemand** (départ de zéro).
- **Cartes du jour** : des expressions à retrouver, qui reviennent de plus en plus espacées (répétition espacée) selon la réponse donnée : « Je ne savais pas », « Difficile », « Je savais » ou « Facile ».
- **Ajouter des expressions** par thème (voyage, grammaire clé, vie au Canada, travail…).
- **Comprendre un point** (par exemple *can / could / would / should*), **Répéter** et **Parler** avec des scènes de voyage et de travail.
- Pour l'ouvrir : espace parent > **Ouvrir mon espace « Mes langues »**. L'onglet **Mes langues** apparaît ensuite sur cet appareil seulement. Il est protégé par le code parent.
- Les thèmes sont dans `public/ref/adulte.js`.

### Passer en classe supérieure
Dans l'espace parent, rubrique **Année scolaire**, à partir de juillet : **Passer en 4e** ou **Rester en 5e**. L'année est archivée, son bilan reste imprimable, et les notions fragiles sont proposées « À consolider ».
Pour ajouter une classe : créer `public/ref/4e.js` sur le modèle de `5e.js`, puis l'ajouter dans `index.html` à côté de `<script src="/ref/5e.js">`.

### Modèles
Par défaut, l'aide utilise `claude-sonnet-5-5` et les quiz `claude-haiku-5-5`. Pour changer de modèle, ajoute les variables `MODEL_CHAT` ou `MODEL_QUIZ` dans Vercel.
