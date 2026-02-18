# Portfolio Next.js

Site portfolio statique avec Next.js (App Router) pret pour Cloudflare Pages (plan gratuit).

## Lancement local

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
```

Le build genere le dossier `out/` (export statique).

## Deploiement Cloudflare Pages (gratuit)

```bash
npm run cf:login
npm run build
npm run cf:deploy
```

Lors du premier `cf:deploy`, Cloudflare te demandera:
1. Le nom du projet Pages (ex: `portfolio-ambre`)
2. La branche de production (souvent `main`)

Ensuite, ton site sera accessible sur une URL du type:
`https://<nom-du-projet>.pages.dev`
