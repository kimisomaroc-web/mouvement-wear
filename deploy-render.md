# Mouvement Wear — Render Deployment Guide

## Step-by-step deployment on Render.com

### Step 1 — Create Render account
Go to [render.com](https://render.com) → Sign up with GitHub.

---

### Step 2 — Push code to GitHub
```bash
cd mouvement-wear
git remote add origin https://github.com/YOUR_USERNAME/mouvement-wear.git
git push -u origin main
```

---

### Step 3 — Create PostgreSQL database on Render
1. Render Dashboard → **New** → **PostgreSQL**
2. Name: `mouvement-wear-db`
3. Choose the **Free** plan
4. Click **Create Database**
5. Wait ~2 minutes → go to the database page
6. Copy the **Internal Database URL** (starts with `postgresql://...`)

---

### Step 4 — Create Web Service on Render
1. Render Dashboard → **New** → **Web Service**
2. Connect your GitHub repo `mouvement-wear`
3. Configure:
   - **Name:** `mouvement-wear`
   - **Runtime:** Node
   - **Build Command:** `npm install && npx prisma generate && npx prisma migrate deploy && npm run build`
   - **Start Command:** `npm start`
   - **Plan:** Free

---

### Step 5 — Set Environment Variables
In the Web Service → **Environment** tab, add:

| Key | Value |
|-----|-------|
| `DATABASE_URL` | Paste the PostgreSQL Internal URL from Step 3 |
| `AUTH_SECRET` | `mouvement-wear-production-secret-2024` |
| `NEXTAUTH_URL` | `https://mouvement-wear.onrender.com` |

---

### Step 6 — Seed the database (after first deploy)
```bash
# Use Render Shell (in dashboard) or run locally with production DB URL:
DATABASE_URL="postgresql://..." npx prisma db seed
```

---

### Step 7 — Done!
Your site will be live at: `https://mouvement-wear.onrender.com`

**Admin login:** `/fr/admin/login` → `admin@mouvement.ma` / `admin123`

---

## 💡 Tips for Render free tier
- First load may take 30-60s (spin-down after inactivity)
- Use [Kaffeine](https://kaffeine.herokuapp.com/) (free) to ping every 5 minutes and keep it alive
- PostgreSQL free tier lasts 90 days, then you'll need to upgrade

---

## 📁 Files already prepared for Render:
- ✅ `prisma/schema.prisma` → switched to PostgreSQL
- ✅ `package.json` → `postinstall` hook runs `prisma generate`
- ✅ `.env` → ready for Render env vars
- ✅ Git repo initialized
