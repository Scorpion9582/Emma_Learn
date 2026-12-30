# Mon carnet

Application familiale d'aide aux devoirs pour le collège, calée sur le programme de l'Éducation nationale.
Elle sert à quatre choses : expliquer une notion, guider sur un exercice sans donner la réponse, réviser avec des quiz et des contrôles blancs, et suivre la progression par compétence. Elle s'utilise sur téléphone, tablette ou ordinateur, en même temps, avec la même progression partout. Chacun a son compte : l'admin, les parents et l'enfant.

**Garde-fou :** dans les parties écrites, chaque message de l'élève est d'abord vérifié par un modèle rapide. S'il sort du sujet en cours, il est barré, le tuteur ramène gentiment au travail, et le nombre de messages hors sujet apparaît dans le journal de l'espace parent. Si l'élève exprime de la tristesse ou un danger, le tuteur répond avec douceur et l'oriente vers un adulte de confiance ou le 119.

- **Hébergement** : Vercel (gratuit, usage personnel)
- **Données** : Supabase (gratuit, région Europe)
- **IA** : API Claude (Sonnet pour l'aide, Haiku pour les quiz)
- **Mises à jour** : chaque `git push` sur `main` redéploie l'app, qui se met à jour toute seule sur tous les appareils.

## Mise en ligne (une seule fois)

### 1. Clé d'API Claude
1. Va sur https://console.anthropic.com et crée un compte.
2. Dans **Billing**, ajoute un moyen de paiement et un peu de crédit (5 € suffisent pour commencer).
3. Dans **Limits**, fixe une limite de dépense mensuelle (par exemple 10 $).
4. Dans **API Keys**, clique sur **Create Key** et copie la clé (elle commence par `sk-ant-`).

### 2. Base de données Supabase
1. Va sur https://supabase.com et crée un compte.
2. Crée un projet **New project** : nom `carnet`, région **Europe (Paris ou Frankfurt)**. Garde le mot de passe de la base, il ne servira pas ici.
3. Dans **SQL Editor**, ouvre **New query**, colle le contenu de [`supabase/schema.sql`](supabase/schema.sql) puis clique sur **Run**. Recommence avec [`supabase/comptes.sql`](supabase/comptes.sql).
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
| `FAMILY_KEYS` | `maison:CLÉ` (au moins 16 caractères). Ne sert qu'une fois, pour créer le compte admin ; elle peut être supprimée ensuite. |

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

### 4. Créer les comptes
Ouvre une première fois `https://ADRESSE/?k=CLÉ` (la valeur de `FAMILY_KEYS`) : l'écran **Création des comptes** apparaît. Saisis ton prénom, ton nom et ton mot de passe, puis le prénom et le nom de ton enfant.
- Ton identifiant et celui de l'enfant sont de la forme `prénom.nom` (`prénom.nom2` en cas d'homonyme).
- Un **code de secours** s'affiche une seule fois : range-le dans ton gestionnaire de mots de passe. Il permet de récupérer le compte admin en cas d'oubli.
- Un **code d'activation** (6 caractères, valable 7 jours) s'affiche pour l'enfant. À sa première connexion, il saisit son identifiant et ce code, puis choisit son mot de passe.
- La progression existante est rattachée au compte de l'enfant, et « Mes langues » au tien.

### 5. Installer l'app sur chaque appareil
Ouvre `https://ADRESSE` sur l'appareil, installe l'app, puis connecte-toi :
- **Android** (téléphone ou tablette), dans Chrome : touche **Installer l'application** en haut de l'écran, ou menu ⋮ > **Installer l'application**.
- **iPhone ou iPad**, dans Safari : bouton **Partager** > **Sur l'écran d'accueil**.
- **Ordinateur** (Chrome ou Edge) : bouton **Installer l'application**, ou menu ⋮ > **Caster, enregistrer et partager** > **Installer la page en tant qu'application**.

## Manipuler et schémas
- **Schémas du tuteur** : dans Comprendre, Devoirs et Réviser, l'IA peut ajouter une frise, des étapes, une carte mentale, une comparaison, une figure de géométrie ou un diagramme en barres, dessinés par l'app (`public/labo.js`).
- **Manipuler** : pour chacune des 141 notions de 5e, des activités interactives (associer, remettre dans l'ordre, classer, vrai/faux) et 16 simulations (droite graduée, fractions, triangle, repère, symétrie, aire, priorités, dé, moyenne, vitesse, états de l'eau, circuits, ombres, mouvements, programmation par blocs). Accès : bouton **Manipuler** sur la fiche d'une notion ou pendant une explication. Contenu : `public/ref/activites.js`. Sans coût d'IA.

## Comptes
- **Admin** : crée les comptes (enfants et parents), réinitialise les mots de passe, supprime un compte. Il est aussi parent.
- **Parent** : voit le suivi de ses enfants (onglet **Suivi**), son espace **Mes langues**, et peut réinitialiser le mot de passe de ses enfants ou leur créer un compte.
- **Enfant** : voit Accueil, Comprendre, Devoirs, Réviser et Oral, rien d'autre.
- **Mot de passe oublié** : dans **Suivi > Comptes**, le parent touche **Réinitialiser**. Un nouveau code d'activation s'affiche ; l'enfant le saisit dans **Première connexion** et choisit un nouveau mot de passe. Ses appareils sont déconnectés.
- **Sécurité** : mots de passe brouillés avec scrypt (jamais stockés en clair), sessions de 90 jours par appareil (révocables), compte bloqué 15 minutes après 5 erreurs. Aucune clé n'est stockée sur les appareils.

## Fonctionnement

- `public/index.html` : l'application, qui s'installe sur l'ordinateur comme une app.
- `public/ref/5e.js` : le référentiel de la classe (matière > thème > compétence > notions).
- `api/ai.js` : les appels à Claude. La clé reste sur le serveur.
- `api/auth.js` : connexion, première connexion, code de secours, création initiale des comptes.
- `api/comptes.js` : gestion des comptes (création, réinitialisation, appareils).
- `api/data.js` : le suivi de l'élève (profil, maîtrise par année, séances, erreurs signalées) et l'espace « Mes langues » de l'adulte.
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
- Onglet **Mes langues**, visible pour les comptes adultes uniquement.
- Les thèmes sont dans `public/ref/adulte.js`.

### Passer en classe supérieure
Dans l'espace parent, rubrique **Année scolaire**, à partir de juillet : **Passer en 4e** ou **Rester en 5e**. L'année est archivée, son bilan reste imprimable, et les notions fragiles sont proposées « À consolider ».
Pour ajouter une classe : créer `public/ref/4e.js` sur le modèle de `5e.js`, puis l'ajouter dans `index.html` à côté de `<script src="/ref/5e.js">`.

### Modèles
Par défaut, l'aide utilise `claude-sonnet-5-5` et les quiz `claude-haiku-5-5`. Pour changer de modèle, ajoute les variables `MODEL_CHAT` ou `MODEL_QUIZ` dans Vercel.
