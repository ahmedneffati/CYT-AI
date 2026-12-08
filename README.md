# CYT AI — Site web (MERN)

Site vitrine + page Démos + espace admin pour **CYT AI**, avec la stack **MERN** :

| Couche | Technologie | Dossier |
|---|---|---|
| Base de données | **MongoDB** (Mongoose) | — |
| API | **Express** + **Node.js** | `server/` |
| Interface | **React** (Vite + React Router) | `client/` |

## Ce que fait le site

- **Page d'accueil** (`/`) : hero animé, services, carte, démos en direct (téléphones qui défilent), stack, méthode, tarifs, avis, FAQ, contact.
- **Page Démos** (`/demos`) : 6 démos filtrables, aperçu ordinateur/mobile.
- **Formulaire de contact** : enregistré dans MongoDB (`leads`), avec validation, anti-spam et limite de 5 envois / 15 min par IP.
- **E-mail de la FAQ** : enregistré dans `subscribers`.
- **Espace admin** (`/admin`) : connexion sécurisée (JWT), tableau de bord, liste des demandes (recherche, filtre, statut, suppression), liste des e-mails.

---

## 1. Installer les outils (une seule fois)

1. **Node.js 20 ou plus** : https://nodejs.org (version LTS). Vérifiez dans un terminal : `node -v`
2. **VS Code** : https://code.visualstudio.com
3. **MongoDB**, au choix :
   - **Local** : installez *MongoDB Community Server* (https://www.mongodb.com/try/download/community), cochez « Install MongoDB as a Service ». Optionnel : *MongoDB Compass* pour voir les données.
   - **En ligne (gratuit)** : créez un cluster sur *MongoDB Atlas* (https://www.mongodb.com/atlas) et copiez la chaîne de connexion `mongodb+srv://…`.

## 2. Ouvrir le projet dans VS Code

```bash
cd chemin/vers/cyt-ai
code .
```
VS Code proposera les extensions recommandées (ESLint, Prettier, MongoDB, REST Client) : acceptez.

## 3. Configurer l'API

Copiez `server/.env.example` en `server/.env` puis modifiez :

- `MONGODB_URI` : `mongodb://127.0.0.1:27017/cyt-ai` (local) ou votre lien Atlas
- `JWT_SECRET` : une longue phrase aléatoire
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` : votre compte administrateur

## 4. Installer et remplir la base

Dans le terminal de VS Code (`Ctrl + ù` ou *Terminal › Nouveau terminal*) :

```bash
npm run install:all   # installe la racine, le serveur et le client
npm run seed          # ajoute les 6 démos + le compte admin
```

## 5. Lancer en développement

```bash
npm run dev
```

- Site : http://localhost:5173
- API : http://localhost:5000/api/health
- Admin : http://localhost:5173/admin/login

Les modifications sont rechargées automatiquement (Vite pour React, nodemon pour l'API).

## 6. Mise en production

```bash
npm run build                      # compile React dans client/dist
# dans server/.env : NODE_ENV=production
npm start                          # Express sert l'API + le site sur le port 5000
```
Hébergeurs possibles : un VPS (Node + PM2 + Nginx), Render, Railway… avec MongoDB Atlas.

## 7. Déployer sur Vercel

Le site React et l'API Express sont servis sur le **même domaine** :

- Vercel compile `client/` et sert `client/dist` ;
- toutes les routes `/api/*` passent par une seule fonction serverless, `api/index.js`, qui charge l'app Express de `server/` ;
- `vercel.json` contient déjà les commandes d'installation et de build ainsi que les redirections (`/api/*` vers la fonction, le reste vers `index.html` pour React Router).

### 7.1 Base de données MongoDB Atlas

1. Créez un cluster gratuit (M0) sur https://www.mongodb.com/atlas.
2. **Database Access** : créez un utilisateur avec le rôle *Read and write to any database*.
3. **Network Access** : ajoutez `0.0.0.0/0`, car les fonctions Vercel n'ont pas d'adresse IP fixe. La protection repose alors sur le mot de passe : choisissez-le long et aléatoire.
4. Dans **Connect › Drivers**, copiez la chaîne de connexion et ajoutez le nom de la base avant le `?`, par exemple :
   `mongodb+srv://<utilisateur>:<mot_de_passe>@<cluster>.mongodb.net/cyt-ai?retryWrites=true&w=majority`
   Si le mot de passe contient des caractères spéciaux (`@ : / ? #`…), encodez-les (par exemple `@` devient `%40`).

### 7.2 Importer le projet

1. Sur https://vercel.com : **Add New › Project**, puis importez le dépôt GitHub.
2. Laissez *Root Directory* sur `./` et *Framework Preset* sur **Other**. Ne remplissez pas les commandes : celles de `vercel.json` s'appliquent.

### 7.3 Variables d'environnement

Dans **Settings › Environment Variables**, pour l'environnement *Production* (et *Preview* si vous l'utilisez) :

| Variable | Valeur |
|---|---|
| `MONGODB_URI` | la chaîne Atlas de l'étape 7.1 |
| `JWT_SECRET` | une longue chaîne aléatoire : `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `CLIENT_URL` | l'adresse du site, par exemple `https://cyt-ai.vercel.app`. Plusieurs adresses possibles, séparées par des virgules (par exemple avec un domaine perso) |
| `NODE_ENV` | `production` |

Notes :

- Ces valeurs ne vont **que** dans Vercel, jamais dans un fichier du dépôt.
- `ADMIN_EMAIL` et `ADMIN_PASSWORD` ne servent qu'au seed (étape 7.4) : inutile de les ajouter sur Vercel.
- `CORS` accepte toujours l'adresse du site lui-même : les URL de preview `*.vercel.app` fonctionnent sans les ajouter.
- Avec `NODE_ENV=production`, npm n'installe normalement pas les `devDependencies`. C'est pourquoi `vercel.json` utilise `npm install --include=dev` pour le client : Vite en a besoin pour compiler.
- Après toute modification d'une variable : **Deployments › … › Redeploy**.

### 7.4 Remplir la base Atlas (seed)

Le seed se lance depuis votre ordinateur, vers la base Atlas. `ADMIN_EMAIL` et `ADMIN_PASSWORD` sont lus dans `server/.env`. Une variable définie dans le terminal est prioritaire sur `server/.env`.

PowerShell :

```powershell
$env:MONGODB_URI = "mongodb+srv://<utilisateur>:<mot_de_passe>@<cluster>.mongodb.net/cyt-ai"
npm run seed
Remove-Item Env:MONGODB_URI
```

Bash :

```bash
MONGODB_URI="mongodb+srv://<utilisateur>:<mot_de_passe>@<cluster>.mongodb.net/cyt-ai" npm run seed
```

Le seed peut être relancé sans risque : il met à jour les 6 démos, et met à jour le mot de passe admin s'il a changé.

### 7.5 Vérifications après déploiement

1. `https://<votre-projet>.vercel.app/api/health` affiche `{"ok":true,"db":"connecté",…}`.
2. `https://<votre-projet>.vercel.app/api/demos` affiche la liste des 6 démos.
3. Les pages `/`, `/demos` et `/admin/login` s'affichent, **y compris après un rechargement** (F5).
4. La connexion sur `/admin/login` fonctionne, et une demande envoyée par le formulaire de contact apparaît dans le tableau de bord.

En cas d'erreur, ouvrez **Deployments › (dernier déploiement) › Logs** :

| Symptôme | Cause probable |
|---|---|
| `500` avec `"code":"DB_UNAVAILABLE"` | `MONGODB_URI` incorrecte, mot de passe mal encodé, ou `0.0.0.0/0` absent de *Network Access* |
| `500` avec `"code":"CONFIG_MISSING"` | `JWT_SECRET` non défini sur Vercel |
| Build en échec, `vite: not found` | commande d'installation modifiée dans l'interface Vercel : laissez celle de `vercel.json` |
| Page 404 en rechargeant `/demos` | les `rewrites` de `vercel.json` ont été retirés |

Bon à savoir :

- Le premier appel après une période d'inactivité est plus lent (démarrage de la fonction et connexion à Atlas). La connexion est ensuite réutilisée.
- Les limites anti-spam (5 envois de formulaire / 15 min, 10 tentatives de connexion / 15 min) sont comptées par instance de fonction : elles sont moins strictes que sur un serveur unique.
- `vercel env pull` et `vercel link` créent `.env.local` et `.vercel/` : ces deux fichiers sont exclus par `.gitignore`.

---

## Structure

```
cyt-ai/
├─ package.json            scripts globaux (dev, seed, build, start)
├─ vercel.json             déploiement Vercel (build, redirections, fonction)
├─ api/index.js            fonction serverless Vercel → app Express
├─ server/
│  ├─ .env.example
│  ├─ api.http             requêtes de test (extension REST Client)
│  └─ src/
│     ├─ index.js          démarrage + connexion MongoDB
│     ├─ app.js            Express : sécurité, routes, erreurs
│     ├─ config/db.js
│     ├─ models/           Lead, Demo, Subscriber, User
│     ├─ routes/           leads, demos, newsletter, auth, stats
│     ├─ middleware/       auth (JWT), validation (Zod), erreurs
│     ├─ data/demos.js     contenu des 6 démos
│     └─ scripts/seed.js
└─ client/
   ├─ index.html
   ├─ public/favicon.svg   logo Neural Path
   └─ src/
      ├─ main.jsx, App.jsx (routes)
      ├─ components/       Logo, Navbar, Footer, DemoMockups, sections/…
      ├─ pages/            Home, Demos, NotFound, admin/Login, admin/Dashboard
      ├─ lib/              api.js, content.js (textes et coordonnées), demoArt.js
      ├─ hooks/            useReveal, useCountUp, useDemos
      └─ styles/
```

## API

| Méthode | Route | Accès | Rôle |
|---|---|---|---|
| GET | `/api/health` | public | état de l'API et de la base |
| GET | `/api/demos` · `/api/demos/:slug` | public | démos publiées |
| POST | `/api/leads` | public | envoyer une demande de devis |
| POST | `/api/newsletter` | public | laisser son e-mail |
| POST | `/api/auth/login` | public | connexion admin → jeton |
| GET | `/api/auth/me` | admin | profil connecté |
| GET · PATCH · DELETE | `/api/leads` · `/api/leads/:id` | admin | gérer les demandes |
| GET | `/api/newsletter` | admin | liste des e-mails |
| GET | `/api/stats` | admin | chiffres du tableau de bord |
| POST · PUT · DELETE | `/api/demos` · `/api/demos/:slug` | admin | gérer les démos |

## À compléter avant la mise en ligne

Ouvrez `client/src/lib/content.js` et remplacez :
- `[TÉLÉPHONE]`, `[EMAIL]`, `[DÉLAI]`, `[DÉLAI TYPE]`, `[VOTRE OFFRE DE MAINTENANCE]`

Puis dans les composants :
- `Stats.jsx` : `[XX]+` projets livrés
- `Pricing.jsx` : les prix `[PRIX]`
- `Testimonials.jsx` : de vrais avis clients

Les 6 démos sont des **projets de démonstration** (noms, prix et chiffres inventés, marqués « Démo »). Remplacez-les par vos vrais projets dès que possible (`server/src/data/demos.js` puis `npm run seed`).
