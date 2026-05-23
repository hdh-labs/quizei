# saas-starter — CONTEXT.md

## Project Vocabulary

- **api** — Hono.js Cloudflare Worker (`apps/api`). Auth, veri erişimi (Drizzle + D1), dosya depolama (R2).
- **web** — Nuxt 4 frontend (`apps/web`). Cloudflare Pages, `cloudflare-pages` preset ile SSR.
- **DB** — Cloudflare D1 SQLite. Drizzle ORM üzerinden erişilir. Migration'lar `apps/api/drizzle/` içinde.
- **BUCKET** — Cloudflare R2 bucket. Worker'a bağlı; kullanıcı dosya upload'ları için.
- **Better Auth** — Auth kütüphanesi. Server instance `apps/api/src/auth.ts`. Client `apps/web/app/plugins/auth-client.ts`.
- **session middleware** — `apps/api/src/middleware/session.ts`. Mevcut user/session'ı Hono context'e inject eder.
- **shared** — `packages/shared`. API ve web arasında paylaşılan TypeScript tipleri. Her zaman `@saas/shared`'dan import et.

## Environment Variables

### API Worker (`wrangler secret put` veya Cloudflare dashboard)
| Değişken             | Açıklama                                  |
|----------------------|-------------------------------------------|
| BETTER_AUTH_SECRET   | JWT signing için ≥32 char random string   |
| GOOGLE_CLIENT_ID     | Google OAuth client ID                    |
| GOOGLE_CLIENT_SECRET | Google OAuth client secret                |
| CORS_ORIGIN          | Frontend origin URL                       |

### Web (Cloudflare Pages env vars veya `.env`)
| Değişken             | Açıklama                                  |
|----------------------|-------------------------------------------|
| NUXT_PUBLIC_API_URL  | Deploy edilmiş API Worker'ın tam URL'i    |

## Key Constraints
- TypeScript strict mode everywhere; `any` yasak
- Max 250 satır/dosya; max 20 satır/fonksiyon
- `console.*` yok — production'da sessiz fail veya structured response
- Sadece pnpm — npm/yarn yasak
- Magic number yok — named constant kullan

## Skills Workflow
`/sc:brainstorm` → `/grill-me` → `/sc:design` → `/to-prd` → `/to-issues` → `/tdd` → `/zoom-out` → PR
