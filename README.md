# AssetOps (B2B SaaS starter) — Firebase Auth + PostHog + EN/FR

This repo is a small **B2B SaaS (asset management)** starter:

- **Firebase Authentication** (email/password): signup, login, logout
- **Protected app area**: `/app` (dashboard), `/app/assets`, `/app/settings`
- **Language toggle**: **English / French** (persisted in browser localStorage)
- **PostHog analytics** (client-side): identify users + capture key events

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Deploy to GitHub Pages (static)

This project is configured for **static export** (GitHub Pages compatible) via:
- `output: "export"` in `next.config.ts`
- `trailingSlash: true` so routes become folders like `/app/index.html`

### GitHub Actions deployment

1. Push to `main` or `master`
2. In GitHub: **Settings → Pages**
   - **Build and deployment → Source**: select **GitHub Actions**
3. The workflow `.github/workflows/deploy-pages.yml` will:
   - run `npm ci`
   - run `npm run build` (exports to `out/`)
   - deploy `out/` to GitHub Pages

### Base path (repo sites)

Repo sites are hosted at `/<repo>/`. The workflow sets:

```bash
NEXT_PUBLIC_BASE_PATH=/<repo>
```

Locally you can simulate this:

```bash
NEXT_PUBLIC_BASE_PATH=/your-repo-name npm run build
```

## Firebase setup

1. In Firebase Console, ensure **Authentication → Sign-in method → Email/Password** is enabled.
2. (Recommended) Create `.env.local` with your Firebase config:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=... # optional
```

**Note:** For convenience, this project also contains a fallback embedded Firebase config in `src/lib/firebase.ts`. For production deployments, prefer env vars.

## PostHog setup

(Recommended) Add `.env.local`:

```bash
NEXT_PUBLIC_POSTHOG_KEY=...
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
```

Events captured (examples):
- `user_signed_up`, `user_logged_in`, `user_logged_out`
- `asset_created`
- `language_changed`

## Suggested PostHog collaboration phases (from your brief)

- **Phase 1**: B2B SaaS KPIs dashboards (DAU/WAU/MAU, retention) + user/company segments
- **Phase 2**: Domain funnels/targets (asset lifecycle, onboarding funnels)
- **Phase 3**: Companion mobile app dashboards (core funnels)
- **Phase 4**: Training session (product analysis & UX improvement workflow)

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
