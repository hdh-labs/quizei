# PRD: AI Terminology Quiz Platform

## Problem Statement

Yapay zeka alanına ilgi duyan kullanıcılar, temel kavramlardan uzmanlık seviyesine kadar AI terminolojisini sistematik biçimde öğrenmek istiyor. Mevcut kaynaklar ya çok dağınık (dokümantasyon) ya da çok pasif (makale okumak). Kullanıcıların bildiklerini test edip, yanlış anladıklarını anında düzeltebilecekleri, kategorize edilmiş ve seviyeye göre filtrelenebilir etkileşimli bir öğrenme ortamı yok.

## Solution

Google OAuth ile giriş yapılan, kullanıcının konu ve zorluk seviyesini seçerek başlattığı, her cevap sonrası açıklama sunan, XP ve seviye sistemiyle ilerlemeyi görünür kılan bir AI terminoloji quiz uygulaması.

## User Stories

1. As a learner, I want to sign in with Google, so that I don't need to manage a password.
2. As a learner, I want to select a category before starting a quiz, so that I can focus on the topic I want to learn.
3. As a learner, I want to select a difficulty level (Beginner / Intermediate / Expert), so that questions match my current knowledge.
4. As a learner, I want to select how many questions I'll answer, so that I can fit a session into my available time.
5. As a learner, I want default values (All categories / Beginner / 10 questions) pre-selected, so that I can start immediately without configuration.
6. As a learner, I want to see 4 answer options per question, so that I can pick the one I think is correct.
7. As a learner, I want to see a static explanation after answering each question, so that I understand why an answer is correct or wrong.
8. As a learner, I want to see my score (e.g. 7/10) at the end of a quiz, so that I know how well I did.
9. As a learner, I want to review each question with the correct answer and explanation after finishing, so that I can learn from my mistakes.
10. As a learner, I want to earn XP for each correct answer based on difficulty (Beginner: 10, Intermediate: 20, Expert: 30), so that harder questions feel more rewarding.
11. As a learner, I want to see my current level (Novice / Beginner / Intermediate / Advanced / Expert) and total XP, so that I can track my progress.
12. As a learner, I want to see a history of my past quizzes (date, category, difficulty, score), so that I can observe my improvement over time.
13. As a learner, I want to replay a past quiz session in review mode, so that I can revisit what I got wrong.
14. As an admin, I want to create, edit, and delete categories, so that I can organize questions by topic.
15. As an admin, I want to create, edit, and delete questions with 4 options and mark the correct one, so that I can build the question bank.
16. As an admin, I want to assign a category and difficulty to each question, so that questions are correctly filtered for users.
17. As an admin, I want the database pre-seeded with default AI terminology questions, so that the app is useful from day one.
18. As an admin, I want role-based access control, so that only I can access the admin panel.

## Implementation Decisions

### Modules

**DB Schema (new tables — `apps/api/src/db/schema.ts`)**
- `category` — id, name, slug, description, createdAt
- `question` — id, categoryId (→ category), difficulty (`beginner | intermediate | expert`), text, explanation, createdAt
- `option` — id, questionId (→ question), text, isCorrect (boolean)
- `user_profile` — userId (→ user, PK), role (`user | admin`), xp, createdAt, updatedAt
- `quiz_session` — id, userId, categoryId (nullable = all categories), difficulty (nullable = all), questionCount, score, xpEarned, completedAt (nullable = in-progress), createdAt
- `quiz_answer` — id, sessionId, questionId, selectedOptionId, isCorrect

**Level thresholds (named constants, not magic numbers)**
- Novice: 0–100 XP
- Beginner: 101–300 XP
- Intermediate: 301–700 XP
- Advanced: 701–1500 XP
- Expert: 1500+ XP

**Admin middleware (`apps/api/src/middleware/admin.ts`)**
- `user_profile.role === "admin"` kontrolü. 403 döner aksi hâlde.
- Session middleware'den sonra çalışır.

**Category Router (`apps/api/src/routes/categories.ts`)**
- `GET /api/categories` — public, tüm kategorileri listeler
- `POST /api/admin/categories` — admin
- `PUT /api/admin/categories/:id` — admin
- `DELETE /api/admin/categories/:id` — admin

**Question Router (`apps/api/src/routes/questions.ts`)**
- `GET /api/admin/questions` — admin, filtrelenebilir (category, difficulty)
- `POST /api/admin/questions` — admin, option'larla birlikte
- `PUT /api/admin/questions/:id` — admin
- `DELETE /api/admin/questions/:id` — admin

**Quiz Router (`apps/api/src/routes/quiz.ts`)**
- `POST /api/quiz/start` — session oluştur, seçilen filtrelerden N soru çek (random), questions + options döndür (isCorrect gizlenir)
- `POST /api/quiz/:sessionId/answer` — tek cevap kaydet, isCorrect hesapla, explanation + doğru option'ı döndür
- `POST /api/quiz/:sessionId/complete` — session'ı tamamla, toplam score + xpEarned hesapla, user_profile.xp güncelle
- `GET /api/quiz/history` — kullanıcının tamamlanmış session listesi
- `GET /api/quiz/:sessionId/review` — session'ın tüm soru/cevap/açıklama detayı

**User Router (`apps/api/src/routes/user.ts`)**
- `GET /api/user/profile` — xp, level, createdAt döndürür

**Seed Script (`apps/api/src/db/seed.ts`)**
- Default kategoriler ve AI terminoloji soruları. `pnpm db:seed` komutu ile çalışır.

**Web Pages (`apps/web/app/pages/`)**
- `/` — landing: giriş yapılmamışsa login, giriş yapılmışsa quiz başlangıç
- `/quiz` — kategori + zorluk + soru sayısı seçim ekranı (default değerlerle)
- `/quiz/[sessionId]` — aktif quiz: soru, 4 şık, cevap sonrası açıklama
- `/quiz/[sessionId]/result` — skor ekranı + "Cevapları İncele" butonu
- `/quiz/[sessionId]/review` — tüm sorular, verilen cevap, doğru cevap, açıklama
- `/history` — geçmiş quiz listesi
- `/profile` — XP bar, seviye, toplam quiz sayısı
- `/admin` — admin dashboard (sadece admin role)
- `/admin/questions` — soru listesi, ekle/düzenle/sil
- `/admin/categories` — kategori listesi, ekle/düzenle/sil

**Web Composables**
- `useQuiz()` — aktif session state yönetimi
- `useUserProfile()` — xp, level hesaplama

### API Contracts

Quiz start request:
```ts
{ categoryId?: string; difficulty?: "beginner" | "intermediate" | "expert"; count: number }
```

Quiz start response (isCorrect gizli):
```ts
{ sessionId: string; questions: { id: string; text: string; options: { id: string; text: string }[] }[] }
```

Answer request/response:
```ts
// request
{ optionId: string }
// response
{ isCorrect: boolean; correctOptionId: string; explanation: string }
```

## Testing Decisions

**Good test**: public API üzerinden davranışı test eder, implementasyon detayına bağlı değildir. Refactor sonrası bozulmaz.

**Quiz Router — test edilecek davranışlar:**
- Geçersiz sessionId ile cevap gönderilince 404 döner
- Başkasının session'ına cevap gönderilemez (403)
- Doğru cevap XP hesaplamasını doğru yapar (zorluk bazlı)
- Tamamlanmış session'a tekrar complete çağrısı 409 döner
- `start` isteği seçilen filtreye uyan sorular döndürür

**Admin Router — test edilecek davranışlar:**
- `role: "user"` ile admin endpoint'e erişim 403 döner
- Soru oluşturulunca option'larla birlikte kaydedilir
- Kategori silinince bağlı sorular cascade silinir (veya korunur — karar: korunur, categoryId null olur)

## Out of Scope

- Email/şifre ile kayıt
- Çoklu admin / admin davet sistemi
- Süre limiti (zamanlayıcı)
- İstatistik dashboard (kategori bazlı doğruluk oranı, grafikler)
- Streak bonusu
- Leaderboard
- AI ile dinamik açıklama üretimi
- Bildirimler / email

## Further Notes

- `user_profile` tablosu, Better Auth'un `user` tablosundan ayrı tutulur. Better Auth tabloları değiştirilmez.
- Admin rolü elle DB'ye yazılır (`UPDATE user_profile SET role = 'admin' WHERE userId = '...'`). İlk deploy'dan sonra seed veya migration ile yapılır.
- Quiz `start` endpoint'i seçilen soru sayısı kadar random soru çeker. Eğer yeterli soru yoksa mevcut kadarını döndürür, hata vermez.
- `isCorrect` alanı quiz `start` response'unda asla dönmez — sadece `answer` endpoint'i açıklar.
