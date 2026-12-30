# Nazario Jose Valente da Cruz Portfolio

A modern full-stack personal portfolio built with Next.js App Router and Firebase. It includes public portfolio pages plus a browser-based admin dashboard for managing projects, repositories, achievements, skills, experiences, certificates, and contact messages.

## Portfolio content

Seed data in `src/data/seedPortfolioData.js` combines [LinkedIn](https://www.linkedin.com/in/nazario-valente/) entries with project files and public repository metadata. The homepage highlights research, projects and competition results. The project index lists curated work. Automatically imported repositories appear in the separate GitHub index.

- `investment-portfolio-app` uses React, Vite, Tailwind CSS, Express.js, Prisma, MySQL, JWT, and Recharts.
- `MentalHealthWebApp-Frontend` uses Next.js and Supabase for mood tracking, goals, journals, and relaxation exercises.
- `new-york-city-taxi-fare-prediction` uses PySpark notebooks to predict NYC taxi fares.
- Public GitHub profile `https://github.com/nazavalente`: public repository metadata and available README/root files were used to add `AIPROJECT`, `MentalHealthWebApp-Frontend`, `nazavalente.github.io`, `AlgoritmaPemrogramaTubes`, `ExpenseTracker`, and `Introduction-to-Artificial-Intelligence`.

Missing links, years, exact roles, and certificate details are left empty until verified.

## Tech Stack

- Next.js App Router
- React
- Tailwind CSS
- Lucide React
- Firebase Authentication
- Cloud Firestore

## Environment Variables

Create `.env.local` from `.env.local.example`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Do not commit real Firebase credentials. (`NEXT_PUBLIC_*` values end up in the public JS bundle anyway; the Firestore rules are what protect the data.)

## Run Locally

Use Node.js 24.12 or newer. The deployment workflow uses Node.js 24.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

To check the production output exactly as GitHub Pages will serve it:

```bash
npm run lint
npm test
npm run build      # writes the static site to ./out
npm run verify:export
npx serve@latest out
```

(`next start` is not used: the app is a static export, there is no Next.js server in production.)

## Firebase Setup

1. Create a Firebase project.
2. Enable Authentication with email/password.
3. Create a Firestore database.
4. Add the Firebase web app config to `.env.local`.
5. Create your admin user in Firebase Authentication.
6. Grant that account the `admin` custom claim: `node scripts/set-admin-claim.mjs <serviceAccountKey.json> <admin-email>` (see the script's header comment for how to download the service account key — never commit it).

Admin authorization in `firebase/firestore.rules` checks `request.auth.token.admin == true`, so any account with that custom claim gets admin access — no email needs to be hardcoded in the rules.

## Deploy Firebase Rules

`firebase.json` and `.firebaserc` target the existing project `porto321`. Test rules locally with the Firebase CLI and Java 21 or newer. The tests use the demo project and only connect to a loopback emulator.

```bash
npm install -g firebase-tools
npm run test:rules
```

When publishing a change to the rules, run

```bash
firebase login
firebase deploy --only firestore:rules --project porto321
```

Firebase is used only for Auth and Firestore. Hosting is **not** on Firebase — always deploy with `--only`, and note that the `porto321` project's default Hosting site serves a different app (RotaTL).

## Admin Dashboard

Visit `/admin/login`, sign in with the Firebase Auth admin account, then use:

- `/admin/dashboard`
- `/admin/projects`
- `/admin/repositories`
- `/admin/achievements`
- `/admin/skills`
- `/admin/experiences`
- `/admin/certificates`
- `/admin/messages`

The public pages start with the exported data and load Firestore records in the browser. Review the existing records before syncing changes from the dashboard. Archive an achievement to hide it from public listings while keeping the record editable.

## Deployment (GitHub Pages)

The site is a Next.js static export (`output: "export"` in `next.config.mjs`) served at `https://nazavalente.github.io`.

- Every push to `main` runs `.github/workflows/deploy.yml`. The build job installs dependencies, runs lint and tests, builds and verifies `./out`, then uploads the Pages artifact. The deploy job checks the uploaded artifact ID before publishing. The workflow can also be started manually (`workflow_dispatch`).
- Check the `portfolio-version` and `portfolio-revision` meta tags in the published HTML for the package version and Git commit. Local builds use `local` as the revision.
- Repository settings: **Settings → Pages → Source = GitHub Actions**.
- Add the six `NEXT_PUBLIC_FIREBASE_*` values under **Settings → Secrets and variables → Actions**.
- `NEXT_PUBLIC_BASE_PATH` stays empty because this is the `<user>.github.io` repository (served from the domain root). Set it to `/<repo-name>` only if the site moves to a project repository.

### Project detail URLs

Static hosting can only serve pages that existed at build time:

- Projects in `seedProjects` are pre-rendered at `/projects/<slug>/`.
- Projects added later (admin dashboard / Firestore, or repos auto-synced from GitHub) open at `/projects/view/?slug=<slug>`, which loads the data in the browser.

`projectHref()` in `src/lib/routes.js` picks the right URL, so always build project links with it.

## Notes

- Contact form submissions are saved to the `contactMessages` collection.
- Email sending is not implemented yet. Add Firebase Functions later if needed.
- There are no file uploads (Firebase Storage would need the paid Blaze plan). Images and certificates are stored as links: `imageUrl` must be a direct, publicly reachable image URL; `certificateUrl` can be any link (e.g. a Google Drive share link).
