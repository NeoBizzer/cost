# 🔗 BioLink — Aesthetic Link-in-Bio Platform

A full-stack, production-ready bio link platform similar to guns.lol / linktree.
Dark, aesthetic UI with glassmorphism, animations, and full profile customization.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 13 + React 18 + Tailwind CSS |
| Animations | Framer Motion |
| State | Zustand |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Images | Cloudinary |
| Deploy (FE) | Vercel |
| Deploy (BE) | Render / Railway |

---

## 📁 Project Structure

```
biolink/
├── frontend/                  # Next.js frontend
│   ├── pages/
│   │   ├── index.js           # Landing page
│   │   ├── login.js           # Login page
│   │   ├── register.js        # Register page
│   │   ├── 404.js             # 404 page
│   │   ├── dashboard/
│   │   │   └── index.js       # Profile editor dashboard
│   │   └── [username].js      # Public profile page (SSR)
│   ├── components/
│   │   ├── ProfileCard.jsx    # Rendered public profile
│   │   └── dashboard/
│   │       ├── SocialLinkEditor.jsx
│   │       ├── CustomLinkEditor.jsx
│   │       ├── ThemeEditor.jsx
│   │       └── MusicEditor.jsx
│   ├── lib/
│   │   └── api.js             # Axios API client
│   ├── store/
│   │   └── authStore.js       # Zustand auth store
│   ├── styles/
│   │   └── globals.css        # Global styles + Tailwind
│   ├── .env.example
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── backend/                   # Express backend
    ├── config/
    │   ├── db.js              # MongoDB connection
    │   └── cloudinary.js      # Cloudinary + Multer setup
    ├── middleware/
    │   └── auth.js            # JWT auth middleware
    ├── models/
    │   └── User.js            # Mongoose user + profile schema
    ├── routes/
    │   ├── auth.js            # /api/auth/*
    │   ├── profile.js         # /api/profile/*
    │   └── upload.js          # /api/upload/*
    ├── .env.example
    ├── server.js
    └── package.json
```

---

## ⚙️ Setup Guide

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)

---

### 1. Clone the project

```bash
git clone https://github.com/yourname/biolink.git
cd biolink
```

---

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your credentials:

```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/biolink
JWT_SECRET=your_long_random_secret_here
JWT_EXPIRES_IN=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:3000
```

**Get MongoDB URI:**
1. Go to https://cloud.mongodb.com
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string, replace `<password>` with your DB password

**Get Cloudinary credentials:**
1. Go to https://cloudinary.com/console
2. Copy Cloud Name, API Key, API Secret from the dashboard

Start the backend:
```bash
npm run dev      # Development (with nodemon)
npm start        # Production
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Start the frontend:
```bash
npm run dev      # Development
npm run build    # Production build
npm start        # Production start
```

---

### 4. Visit the app

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/health

---

## 🌐 Deployment

### Deploy Backend to Render

1. Push your `backend/` folder to a GitHub repo
2. Go to https://render.com → New Web Service
3. Connect your repo, select `backend/` as root
4. Set:
   - Build command: `npm install`
   - Start command: `npm start`
5. Add all environment variables from `.env.example`
6. Deploy → copy the URL (e.g. `https://biolink-api.onrender.com`)

### Deploy Frontend to Vercel

1. Push your `frontend/` folder to GitHub
2. Go to https://vercel.com → New Project
3. Import repo, set root to `frontend/`
4. Set environment variables:
   ```
   NEXT_PUBLIC_API_URL=https://biolink-api.onrender.com/api
   NEXT_PUBLIC_SITE_URL=https://yourdomain.vercel.app
   ```
5. Deploy 🚀

### Deploy to Railway (alternative backend host)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
railway vars set MONGODB_URI=... JWT_SECRET=... (etc)
```

---

## 🔐 API Reference

### Auth

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Create account |
| POST | `/api/auth/login` | ❌ | Login |
| GET | `/api/auth/me` | ✅ | Get current user |
| POST | `/api/auth/check-username` | ❌ | Check username availability |

### Profile

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/profile/:username` | ❌ | Get public profile |
| GET | `/api/profile` | ✅ | Get own profile |
| PUT | `/api/profile` | ✅ | Update profile |
| PUT | `/api/profile/settings/username` | ✅ | Change username |
| DELETE | `/api/profile` | ✅ | Deactivate account |

### Upload

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/upload/avatar` | ✅ | Upload profile picture |
| POST | `/api/upload/banner` | ✅ | Upload banner image |
| POST | `/api/upload/background` | ✅ | Upload background image |

---

## ✨ Features

- 🔐 Secure JWT auth with bcrypt password hashing
- 👤 Full profile customization (name, bio, avatar, banner)
- 🔗 Social links (15+ platforms with icons)
- 🔗 Custom links with emoji icons + toggle
- 🎨 8 theme presets + full custom control
- 🌈 Gradient / solid / image backgrounds
- 💎 Glass, solid, outline, minimal card styles
- 🎵 Spotify + SoundCloud music embed
- 👁️ Live preview while editing
- 🔍 SEO-friendly SSR public pages
- 📊 View counter
- 📋 One-click profile link copy
- 📱 Fully responsive (mobile-first)
- 🛡️ Rate limiting + Helmet security headers

---

## 🧩 Customization

### Adding new social platforms
Edit `backend/models/User.js` → `SocialLinkSchema.platform.enum` array, then add the corresponding icon + metadata to `frontend/components/dashboard/SocialLinkEditor.jsx` and `frontend/components/ProfileCard.jsx`.

### Adding theme presets
Edit `THEME_PRESETS` array in `frontend/components/dashboard/ThemeEditor.jsx`.

### Changing JWT expiry
Set `JWT_EXPIRES_IN` in your backend `.env` (e.g. `30d`, `24h`).

---

## 📝 License

MIT — do whatever you want with it.
