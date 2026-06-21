# SpeakUp Camp — site

Landing page de conversion pour **SpeakUp Camp**, camp intensif de langue (français / anglais) 100% en ligne pour enfants de 8 à 16 ans, marché marocain. Construit avec **Next.js 16 (App Router)**, **React 19** et **Tailwind CSS v4**.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
```

## Languages

The site supports **French** (`/fr`), **English** (`/en`), and **Arabic** (`/ar`). Visiting `/` redirects to `/fr`.

- All UI copy lives in [`messages/fr.ts`](messages/fr.ts), [`messages/en.ts`](messages/en.ts), and [`messages/ar.ts`](messages/ar.ts).
- Shared constants (prices, phone, seats) stay in [`lib/config.ts`](lib/config.ts).
- Language switcher in the header; Arabic uses RTL layout (`dir="rtl"`).
- WhatsApp pre-filled messages are translated per locale.

## Structure

- `app/[locale]/layout.tsx` — locale-aware HTML (`lang`, `dir`), metadata, FAQ JSON-LD, and `DictionaryProvider`.
- `app/[locale]/page.tsx` — landing page sections.
- `app/[locale]/confidentialite/page.tsx` — privacy policy (translated).
- `middleware.ts` — redirects `/` to `/fr` and ensures locale prefix on all routes.
- `messages/` — FR, EN, AR translation dictionaries.
- `lib/i18n.ts` — locale helpers and `getDictionary()`.
- `context/DictionaryProvider.tsx` — React context for client components.
- `components/` — one section per file; all read copy from the active dictionary.

## À remplacer avant la mise en ligne

Tous les placeholders sont centralisés dans [`lib/config.ts`](lib/config.ts) et marqués `TODO_REPLACE` :

- **Numéro WhatsApp** (`whatsappNumber`) et **téléphone** (`phoneDisplay` / `phoneHref`).
- **Liens réseaux sociaux** (Instagram, Facebook, LinkedIn).
- **Domaine** (`url`) — ex. `https://speakupcamp.ma`.
- **Photo de la coach** → remplacer `public/coach-placeholder.svg` et pointer `coach.photo`.
- **Vidéo « Rencontrez Fadwa »** → renseigner `coach.videoUrl`.
- **Photos / avatars des témoignages** → remplacer `public/avatar-placeholder.svg`.
- **Image Open Graph** → remplacer `public/og.svg` (1200×630) pour le partage WhatsApp.
- **Places restantes** (`seats.fr` / `seats.en`) — à tenir à jour.

## Déploiement

Projet prêt pour Vercel : `vercel` (ou via l'intégration Git). Pensez à brancher le domaine personnalisé pour remplacer l'URL `*.vercel.app`.
