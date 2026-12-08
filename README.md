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

---

## Structure

```
cyt-ai/
├─ package.json            scripts globaux (dev, seed, build, start)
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
