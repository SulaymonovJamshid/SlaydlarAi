# 🎓 MavzuAI — AI-powered Material Generator

> Talabalar uchun yaratilgan AI platforma. Istalgan mavzuda PowerPoint, Word, PDF yoki matn hujjatlarini bir necha soniyada tayyorlaydi.

![MavzuAI Banner](https://via.placeholder.com/1200x400/1e1b4b/a78bfa?text=MavzuAI+%E2%80%94+AI+Powered+Material+Generator)

---

## 📋 Mundarija

- [Loyiha haqida](#loyiha-haqida)
- [Asosiy imkoniyatlar](#asosiy-imkoniyatlar)
- [Texnologiyalar](#texnologiyalar)
- [Tuzilish](#tuzilish)
- [O'rnatish](#ornatish)
- [Database](#database)
- [API hujjatlari](#api-hujjatlari)
- [To'lov integratsiyasi](#tolov-integratsiyasi)
- [Deploy qilish](#deploy-qilish)
- [Loyiha mualliflari](#loyiha-mualliflari)

---

## 🚀 Loyiha haqida

**MavzuAI** — foydalanuvchilar (asosan talabalar) mavzu kiritib, turli formatlarda professional materiallar olishi mumkin bo'lgan veb-platforma.

### Narx-navo
- Har bir so'rov uchun: **7 000 so'm**
- To'lov usullari: Click, Payme, Uzum Bank

---

## ✨ Asosiy imkoniyatlar

| Imkoniyat | Tavsif |
|-----------|--------|
| 📊 **PowerPoint** | Professional slaydlar prezentatsiyasi |
| 📄 **Word (DOCX)** | Rasmiy hujjat formati |
| 📑 **PDF** | Tayyor chop etish hujjati |
| 📝 **Matn (TXT)** | Oddiy matn formatida |
| 🌐 **Ko'p til** | O'zbek, Rus, Ingliz tillari |
| 🔢 **Moslashuvchan hajm** | 5 dan 20 tagacha slayd/sahifa |
| 💳 **Xavfsiz to'lov** | Click, Payme, Uzum integratsiyasi |
| 📊 **Dashboard** | So'rovlar tarixi va statistika |
| 🔐 **Autentifikatsiya** | Ro'yxatdan o'tish va kirish |

---

## 🛠 Texnologiyalar

### Frontend
```
React 18          — UI framework
React Router 6    — Client-side routing
Zustand           — State management
React Hot Toast   — Bildirishnomalar
Lucide React      — Ikonalar
CSS Variables     — Design system
```

### Backend
```
Node.js + Express — REST API server
PostgreSQL        — Asosiy ma'lumotlar bazasi
bcryptjs          — Parol shifrlash
jsonwebtoken      — JWT autentifikatsiya
axios             — HTTP so'rovlar
```

### AI & To'lov
```
Claude API (Anthropic) — AI kontent generatsiya
Click UZ               — To'lov tizimi
Payme (Paycom)         — To'lov tizimi
Uzum Bank              — To'lov tizimi
```

---

## 📁 Tuzilish

```
mavzu-ai/
├── src/                        # React frontend
│   ├── pages/
│   │   ├── LandingPage.jsx     # Bosh sahifa
│   │   ├── GeneratePage.jsx    # Material yaratish formasi
│   │   ├── PaymentPage.jsx     # To'lov + AI generatsiya
│   │   ├── DashboardPage.jsx   # Foydalanuvchi paneli
│   │   └── AuthPage.jsx        # Kirish / Ro'yxat
│   ├── components/
│   │   └── Navbar.jsx          # Navigatsiya paneli
│   ├── store/
│   │   └── authStore.js        # Zustand auth state
│   ├── styles/
│   │   └── globals.css         # Global CSS / dizayn tizimi
│   ├── App.jsx                 # Asosiy komponent + routing
│   └── index.jsx               # Entry point
│
├── server/
│   └── index.js                # Express.js backend API
│
├── database/
│   └── schema.sql              # PostgreSQL jadval sxemasi
│
├── .env.example                # Environment o'zgaruvchilar
├── package.json
└── README.md
```

---

## ⚙️ O'rnatish

### Talablar
- Node.js 18+
- PostgreSQL 14+
- npm yoki yarn

### 1. Repozitoriyani klonlash
```bash
git clone https://github.com/yourname/mavzu-ai.git
cd mavzu-ai
```

### 2. Frontend o'rnatish
```bash
npm install
```

### 3. Backend o'rnatish
```bash
cd server
npm install express pg bcryptjs jsonwebtoken cors dotenv axios
```

### 4. Environment sozlash
```bash
cp .env.example .env
# .env faylini o'zingizning API kalitlaringiz bilan to'ldiring
```

### 5. Database yaratish
```bash
# PostgreSQL ga kiring
psql -U postgres

# Database yarating
CREATE DATABASE mavzuai_db;

# Sxemani import qiling
\c mavzuai_db
\i database/schema.sql
```

### 6. Ishga tushirish

**Frontend:**
```bash
npm start
# http://localhost:3000 da ochiladi
```

**Backend:**
```bash
node server/index.js
# http://localhost:5000 da ishlaydi
```

---

## 🗄️ Database

### Jadvallar tuzilishi

#### `users` — Foydalanuvchilar
| Maydon | Tur | Tavsif |
|--------|-----|--------|
| id | UUID | Birlamchi kalit |
| name | VARCHAR | To'liq ism |
| email | VARCHAR | Email (unique) |
| password_hash | VARCHAR | Shifrlangan parol |
| phone | VARCHAR | Telefon raqam |
| role | VARCHAR | `student` yoki `admin` |
| balance | DECIMAL | Hisob balansi (so'm) |
| created_at | TIMESTAMPTZ | Ro'yxatdan o'tgan vaqt |

#### `orders` — Buyurtmalar
| Maydon | Tur | Tavsif |
|--------|-----|--------|
| id | UUID | Birlamchi kalit |
| user_id | UUID | Foydalanuvchi ID |
| topic | TEXT | Mavzu matni |
| format | VARCHAR | `pptx`, `docx`, `pdf`, `txt` |
| language | VARCHAR | `uz`, `ru`, `en` |
| slide_count | INTEGER | Slaydlar soni |
| price | DECIMAL | To'lov miqdori (7000) |
| status | VARCHAR | Buyurtma holati |
| created_at | TIMESTAMPTZ | Yaratilgan vaqt |

#### `payments` — To'lovlar
| Maydon | Tur | Tavsif |
|--------|-----|--------|
| id | UUID | Birlamchi kalit |
| order_id | UUID | Buyurtma ID |
| amount | DECIMAL | To'lov miqdori |
| payment_method | VARCHAR | `click`, `payme`, `uzum` |
| payment_status | VARCHAR | To'lov holati |
| transaction_id | VARCHAR | To'lov tizimi ID si |
| paid_at | TIMESTAMPTZ | To'langan vaqt |

#### `generated_files` — Yaratilgan fayllar
| Maydon | Tur | Tavsif |
|--------|-----|--------|
| id | UUID | Birlamchi kalit |
| order_id | UUID | Buyurtma ID |
| filename | VARCHAR | Fayl nomi |
| download_url | TEXT | Yuklab olish havolasi |
| expires_at | TIMESTAMPTZ | Amal qilish muddati |
| download_count | INTEGER | Yuklab olishlar soni |

#### `ai_logs` — AI foydalanish jurnali
| Maydon | Tur | Tavsif |
|--------|-----|--------|
| id | UUID | Birlamchi kalit |
| order_id | UUID | Buyurtma ID |
| prompt_tokens | INTEGER | Kirish tokenlari |
| response_tokens | INTEGER | Chiqish tokenlari |
| duration_ms | INTEGER | Ishlash vaqti (ms) |
| success | BOOLEAN | Muvaffaqiyatli yoki yo'q |

---

## 📡 API Hujjatlari

### Autentifikatsiya

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Sardor Toshmatov",
  "email": "sardor@mail.uz",
  "password": "password123",
  "phone": "+998901234567"
}

# Response: { user: {...}, token: "jwt_token" }
```

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "sardor@mail.uz",
  "password": "password123"
}
```

### Buyurtmalar

```http
POST /api/orders
Authorization: Bearer <token>

{
  "topic": "Fotosintez jarayoni",
  "format": "pptx",
  "language": "uz",
  "slideCount": 10,
  "additionalInfo": "5-sinf uchun"
}
```

```http
GET /api/orders
Authorization: Bearer <token>
```

### To'lov

```http
POST /api/payments/initiate
Authorization: Bearer <token>

{
  "orderId": "uuid-...",
  "method": "click",
  "phone": "+998901234567"
}

# Response: { payment: {...}, paymentUrl: "https://my.click.uz/..." }
```

### Admin

```http
GET /api/admin/stats
Authorization: Bearer <admin_token>

# Response: { daily: [...], byFormat: [...], users: {...} }
```

---

## 💳 To'lov integratsiyasi

### Click
1. [Click developers](https://docs.click.uz) saytida ro'yxatdan o'ting
2. Service ID va Merchant ID oling
3. Webhook URL ni sozlang: `https://yourdomain.uz/api/payments/click/webhook`

### Payme (Paycom)
1. [Payme business](https://payme.uz/business) da arizа bering
2. Merchant ID va Secret key oling
3. Webhook URL: `https://yourdomain.uz/api/payments/payme/webhook`

### Uzum Bank
1. [Uzum business](https://business.uzumbank.uz) ga murojaat qiling
2. API kalitlarini oling
3. Callback URL ni sozlang

---

## 🚀 Deploy qilish

### Frontend (Vercel)
```bash
npm run build
# Vercel yoki Netlify ga deploy qiling
```

### Backend (Railway / Render)
```bash
# Railway.app da yangi project oching
# Environment variables ni sozlang
# Deploy qiling
```

### Database (Supabase / Railway)
```sql
-- Supabase yoki Railway PostgreSQL ishlatishingiz mumkin
-- schema.sql ni import qiling
```

### Nginx konfiguratsiya (VPS)
```nginx
server {
    listen 80;
    server_name mavzuai.uz;

    location / {
        root /var/www/mavzuai/build;
        try_files $uri /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }
}
```

---

## 📊 Biznes modeli

```
Foydalanuvchi → Mavzu kiritadi → Format tanlaydi
     ↓
To'lov (7000 so'm) → Click / Payme / Uzum
     ↓
Claude AI → Kontent generatsiya
     ↓
Fayl yaratiladi → Foydalanuvchi yuklab oladi
```

**Oylik daromad kalkulatori:**
- 100 so'rov/kun × 7000 so'm = 700,000 so'm/kun
- 21,000,000 so'm/oy (~$1,650/oy)

---

## 🔒 Xavfsizlik

- Parollar `bcryptjs` (salt rounds: 12) bilan shifrlangan
- JWT tokenlar 30 kun amal qiladi
- SQL injection dan himoyalangan (parameterized queries)
- CORS sozlangan
- Rate limiting qo'shing (production uchun `express-rate-limit`)
- HTTPS majburiy (production)

---

## 🤝 Hissa qo'shish

1. Fork qiling
2. Feature branch yarating: `git checkout -b feature/yangi-imkoniyat`
3. Commit qiling: `git commit -m 'Yangi imkoniyat qo'shildi'`
4. Push qiling: `git push origin feature/yangi-imkoniyat`
5. Pull Request yuboring

---

## 📞 Aloqa

- 📧 Email: info@mavzuai.uz
- 📱 Telegram: @mavzuai_support
- 🌐 Sayt: https://mavzuai.uz

---

## 📄 Litsenziya

MIT License © 2025 MavzuAI

---

<div align="center">
  <strong>🎓 MavzuAI — Bilim olish yanada oson!</strong><br>
  Made with ❤️ in Tashkent, Uzbekistan
</div>
#   S l a y d l a r A i  
 #   S l a y d l a r A i  
 #   S l a y d l a r A i  
 #   S l a y d l a r A i  
 #   S l a y d l a r A i  
 #   S l a y d l a r A i  
 