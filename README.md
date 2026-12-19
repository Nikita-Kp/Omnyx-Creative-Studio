# OMNYX — Vercel deployment package

Next.js 16 (App Router) + Tailwind CSS v4 + Postgres (Drizzle ORM).

## Deploy

### Option A — Vercel CLI

```bash
pnpm install
pnpm dlx vercel        # preview deployment
pnpm dlx vercel --prod # production deployment
```

### Option B — Git

Push this folder to a GitHub repository and import it at
https://vercel.com/new. Vercel detects Next.js automatically — no build
settings need to be changed.

## Environment variables

Set these in Vercel -> Project -> Settings -> Environment Variables.

| Variable | Required | Used for |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Postgres connection string (Neon). Powers the contact form, industries and product pages. |

Everything else is optional. `@vercel/analytics` needs no configuration.

## Database

The schema lives in `lib/db/schema.ts`. After pointing `DATABASE_URL` at a
fresh database, create the tables and seed the demo content:

```bash
pnpm dlx drizzle-kit push
node scripts/seed.mjs
```

## Build settings

| Setting | Value |
| --- | --- |
| Framework preset | Next.js |
| Install command | `pnpm install` |
| Build command | `pnpm build` |
| Output directory | `.next` (default) |
| Node.js version | 20.x or newer |

## Notes

- `next.config.mjs` sets `images.unoptimized: true`, so the logo and page
  images are served as the original files with no recompression.
- Security headers (nosniff, referrer policy, HSTS, frame options,
  permissions policy, report-only CSP) are configured in `next.config.mjs`.
- `.env*` files are intentionally excluded from this package.
