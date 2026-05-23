---
description: Quizei dev ortamını başlat. API :8787, Web :3000. Restart komutları dahil.
---

Quizei dev ortamını başlat. Aşağıdaki adımları sırayla uygula:

## 1. Port temizliği

```bash
lsof -ti:3000,8787 | xargs kill -9 2>/dev/null; echo "portlar temizlendi"
```

## 2. Dev server'ları başlat

Proje kökünden (`~/saas-starter`):

```bash
pnpm dev
```

Beklenen çıktı:
- `api:dev` → `Ready on http://localhost:8787`
- `web:dev` → `Local: http://localhost:3000`

## 3. Doğrulama

Başladıktan sonra kontrol et:

```bash
curl -s http://localhost:8787/api/health | head -1
```

---

## Restart Komutları

### Sadece API restart:
```bash
lsof -ti:8787 | xargs kill -9 2>/dev/null && cd ~/saas-starter/apps/api && pnpm dev
```

### Sadece Web restart:
```bash
lsof -ti:3000 | xargs kill -9 2>/dev/null && cd ~/saas-starter/apps/web && pnpm dev
```

### Tümünü restart:
```bash
lsof -ti:3000,8787 | xargs kill -9 2>/dev/null && cd ~/saas-starter && pnpm dev
```

---

## Portlar

| Servis | Port | URL |
|--------|------|-----|
| API (Hono Worker) | 8787 | http://localhost:8787 |
| Web (Nuxt) | 3000 | http://localhost:3000 |

## Notlar
- `.env` dosyasında `NUXT_PUBLIC_API_URL=http://localhost:8787` olmalı
- `wrangler.toml`'da `[dev] port = 8787` tanımlı
- DB lokal D1, migrate edilmiş ve seed'lenmiş durumda
