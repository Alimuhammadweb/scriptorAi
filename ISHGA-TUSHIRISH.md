# Scriptor AI — ishga tushirish qo'llanmasi

## Nega backend va frontend alohida papkada?

Bular ikkita "fayl" emas — ikkita **mustaqil dastur**:

- **`backend/`** — NestJS'da yozilgan server. MongoDB bilan ishlaydi, parollarni
  tekshiradi, AI (Gemini) so'rovlarini yuboradi. **Port 4000** da ishlaydi.
- **`frontend/`** — Next.js'da yozilgan, brauzerda ko'rinadigan qism. **Port 3000**
  da ishlaydi va kerak bo'lganda backend'ga internet so'rovi (HTTP) yuboradi —
  masalan, "kitoblarimni ko'rsat" degan so'rov.

Bu deyarli barcha zamonaviy veb-ilovalarning standart tuzilishi — alohida server
+ alohida interfeys, ikkalasi tarmoq orqali gaplashadi. Kodlarini bitta faylga
jismonan qo'shib qo'yib bo'lmaydi, chunki:

- Ikkalasi butunlay boshqa freymvorklarda ishlaydi (NestJS dekoratorlari bilan
  vs Next.js/React komponentlari bilan) — bitta faylda ishlay olmaydi.
- Ikkalasi alohida-alohida serverlar sifatida, alohida portlarda ishga tushishi
  shart.
- 100 dan ortiq fayl bitta faylga qo'shilsa, nomlar to'qnashadi va loyiha
  umuman ishlamay qoladi.

**Asl muammo — kodni birlashtirish emas, ikkalasini BIRGA, bitta buyruq bilan
ishga tushira olmaslik edi.** Shuning uchun quyidagi yordamchi skriptlarni
qo'shdim — endi ikkalasi bitta buyruq bilan birga ishlaydi.

## Nima qo'shildi

| Fayl | Vazifasi |
|---|---|
| `package.json` (tub papkada) | `npm run dev` — ikkalasini birga ishga tushiradi |
| `scripts/setup.js` | backend + frontend paketlarini o'rnatadi, `.env` fayllarni tayyorlaydi |
| `scripts/dev.js` | ikkalasini bitta terminalda, `[BACKEND]` / `[FRONTEND]` yorliqlari bilan birga ishga tushiradi |
| `.env.example` (tub papkada) | faqat Docker bilan ishlatganda kerak bo'ladi |

## Kerakli dasturlar

- **Node.js** 20+ ([nodejs.org](https://nodejs.org))
- **MongoDB** — mahalliy o'rnatilgan, Docker orqali, yoki bepul MongoDB Atlas
- (Ixtiyoriy) **Docker Desktop** — hammasini (MongoDB bilan birga) bitta
  buyruq bilan ishga tushirmoqchi bo'lsangiz

---

## 1-variant: Docker bilan (eng oson)

MongoDB ham, backend ham, frontend ham avtomatik ishga tushadi:

```bash
cd scriptor-ai
cp .env.example .env        # ichiga GEMINI_API_KEY qo'shishingiz mumkin (ixtiyoriy)
docker compose up --build
```

Bir necha daqiqada tayyor bo'ladi:
- Frontend: http://localhost:3000
- Backend: http://localhost:4000/api
- API hujjatlari (Swagger): http://localhost:4000/api/docs

## 2-variant: Docker'siz

**1) MongoDB'ni ishga tushiring** (birontasini tanlang):
```bash
docker run -d -p 27017:27017 --name scriptor-mongo mongo:7
```
...yoki mahalliy o'rnatilgan MongoDB, yoki bepul MongoDB Atlas ulanish
satridan foydalaning.

**2) Bir martalik sozlash** (paketlarni o'rnatadi + `.env` fayllarni yaratadi):
```bash
cd scriptor-ai
npm run setup
```

**3)** `backend/.env` faylini oching:
- `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` — istalgan tasodifiy matn qiling
- `GEMINI_API_KEY` — AI yozish funksiyalari uchun kerak
  ([aistudio.google.com/apikey](https://aistudio.google.com/apikey) dan bepul olinadi)

**4) Ikkalasini birga ishga tushiring:**
```bash
npm run dev
```
Brauzerda oching: **http://localhost:3000**

Faqat bittasi kerak bo'lsa: `npm run dev:backend` yoki `npm run dev:frontend`.

---

## Muammolarni bartaraf etish

| Muammo | Yechim |
|---|---|
| `Cannot connect to MongoDB` | MongoDB ishga tushmagan — yuqoridagi `docker run` buyrug'ini bajaring yoki `backend/.env` dagi `MONGODB_URI`ni tekshiring |
| `Port 3000 / 4000 band` | O'sha portda boshqa dastur ishlayapti — uni yoping yoki `backend/.env` dagi `PORT`ni o'zgartiring |
| AI tugmalari javob bermayapti | `backend/.env` da `GEMINI_API_KEY` bo'sh qolgan |
| `npm run setup` xato beryapti | `node -v` bilan versiyani tekshiring — 20+ tavsiya etiladi |

## Loyiha tuzilishi (qisqacha)

```
scriptor-ai/
  backend/            NestJS API — auth, kitoblar, boblar, AI, eksport (port 4000)
  frontend/           Next.js sahifalar va komponentlar (port 3000)
  scripts/            setup.js va dev.js — ikkalasini birga boshqarish uchun
  docker-compose.yml  Docker bilan hammasini birga ishga tushirish
```

Har bir qism haqida batafsil: `backend/README.md` va `frontend/README.md`.
