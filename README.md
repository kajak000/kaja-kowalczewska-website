# Dr Kaja Kowalczewska — website

Next.js site with a small custom admin. The public pages are a black and white
wireframe; see [STRUCTURE.md](STRUCTURE.md) for the site structure, content
model, and the decisions behind them.

## Running it locally

The app needs a Postgres connection string. The free Neon database created
through Vercel is the easiest source: copy its URL into `.env` as
`DATABASE_URL`. There is no SQLite fallback.

```bash
npm install
npx prisma migrate deploy
npm run db:seed
npm run dev
```

The site is at http://localhost:3000 and the admin at
http://localhost:3000/admin.

Seeded credentials are `kaja` / `change-me-on-first-login`. Change the password
from Settings on first sign in, or set `ADMIN_USERNAME` and `ADMIN_PASSWORD`
before seeding.

## Environment

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled Postgres connection, used to serve traffic. Injected on Vercel by the Neon integration |
| `DATABASE_URL_UNPOOLED` | Direct Postgres connection, used only for migrations. Also injected by Neon |
| `AUTH_SECRET` | Signs the admin session cookie, 32 characters minimum |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob. Injected on Vercel. Unset locally, so uploads fall back to `public/uploads` |

## How content flows

Three collections drive the site: projects, publications, and media. They link
to each other and to expertise areas through relations that can be edited from
either side in the admin. A media
entry is a news link: an image, a title, a description and a URL, with an
optional outlet, date and type. Each
project and publication carries one or more expertise areas, and that single tag
powers the filters on both list pages, the related projects on the expertise
page, and the related publications in a project's sidebar. The dashboard warns
about entries with no area, because those disappear from every filtered view.

Editorial prose lives in `PageContent` as a fixed set of fields defined by the
seed. Kaja edits the values; the keys cannot be added or removed from the admin.

Public pages are prerendered, so every admin write calls `revalidateSite()`.

## Where the content came from

Everything seeded is transcribed from Kaja's own documents: one per project,
plus Expertise, Publications and Contact. `prisma/seed.ts` is the record of
that transcription. Re-running the seed replaces all content except the admin
account.

## Images

Every image slot renders a placeholder until a file is uploaded, so the site is
presentable while it is still empty. Uploads go to Vercel Blob when
`BLOB_READ_WRITE_TOKEN` is present, and to `public/uploads` on disk when it is
not, so the admin still works offline. Either way a model stores only the
returned URL, so nothing else in the app knows which path was taken.

## Deploying to Vercel

Hosting is the Vercel Hobby plan in Kaja's own account, the database is Neon
and file storage is Vercel Blob, all installed from the Vercel dashboard.

All three live in London. `vercel.json` pins the functions to `lhr1` so the
code runs beside the database rather than in Vercel's Washington default,
which would put an Atlantic round trip on every database query. If the
database is ever moved, move this too.

1. Push this repository to GitHub and import it as a new Vercel project.
2. In the project's Storage tab, add **Neon** from the marketplace, with the
   custom prefix `DATABASE`. It sets `DATABASE_URL` and
   `DATABASE_URL_UNPOOLED` for you, which is why the schema can point
   migrations at the direct connection.
3. In the same tab, add **Blob**. It sets `BLOB_READ_WRITE_TOKEN` for you.
4. Add `AUTH_SECRET` as an environment variable. Generate one with
   `openssl rand -base64 32`.
5. Deploy. The build runs `prisma generate`, then `prisma migrate deploy`,
   then `next build`, so the schema is created on the first deploy.
6. Seed the content once, from your machine, with `DATABASE_URL` set to the
   Neon connection string:

   ```bash
   npm run db:seed
   ```

7. Sign in at `/admin` and change the password immediately.

Re-running the seed replaces all content except the admin account, so do it
once and then edit through the admin.
