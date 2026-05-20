# Deployment Guide: Vercel + Neon (Prisma) + GitHub

This guide covers how to deploy the 7 Wonders Score app to production using Vercel, with a Neon serverless PostgreSQL database and GitHub as your code repository.

---

## 1. Prepare your Database (Neon)

1. Go to [Neon.tech](https://neon.tech/) and create an account / project.
2. Under your project dashboard, find the **Connection Details**.
3. You need the **Connection String** (which looks like `postgres://user:password@endpoint.neon.tech/dbname?sslmode=require`).
4. Since we use Prisma with the Neon serverless adapter, copy this string. It will be your `DATABASE_URL` and `POSTGRES_PRISMA_URL` in Vercel.

---

## 2. Push Code to GitHub

1. Ensure your local code is committed:
   ```bash
   git add .
   git commit -m "Ready for deployment"
   ```
2. Go to [GitHub](https://github.com/) and create a new empty repository.
3. Link your local repo and push:
   ```bash
   git remote add origin https://github.com/your-username/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

---

## 3. Deploy to Vercel

1. Go to [Vercel](https://vercel.com/) and sign in with GitHub.
2. Click **Add New > Project**.
3. Import the repository you just pushed.
4. **Configure Project:**
   - **Framework Preset**: Next.js (should be auto-detected)
   - **Root Directory**: Select `wonderscore` (Important: Since your Next.js app is inside the `wonderscore` folder and not the root of the repo).
   - **Build Command**: `npx prisma generate && next build` (This ensures Prisma client is generated before building).
   - **Install Command**: `npm install`
5. **Environment Variables:** Add the following keys:
   - `DATABASE_URL`: (Paste your Neon connection string)
   - `POSTGRES_PRISMA_URL`: (Paste your Neon connection string again)
   - `NEXTAUTH_URL`: `https://your-production-domain.vercel.app` (Leave blank for the first deployment, Vercel will auto-generate a domain, then you can add it).
   - `NEXTAUTH_SECRET`: Generate a random string (e.g. run `openssl rand -base64 32` in terminal or just smash your keyboard).
6. Click **Deploy**.

---

## 4. Run Database Migrations on Production

Vercel builds your app but doesn't automatically push your database schema to Neon. You must push the schema manually:

1. Open a terminal on your computer.
2. Export the production database URL temporarily in your terminal session:
   ```bash
   # Windows (PowerShell)
   $env:DATABASE_URL="your-neon-connection-string"
   ```
3. Run the Prisma schema push command:
   ```bash
   cd wonderscore
   npx prisma db push
   ```
4. Optional: Run the seed script to create your admin user:
   ```bash
   # Make sure ADMIN_PASSWORD is set
   $env:ADMIN_PASSWORD="mySecurePassword"
   npx ts-node scripts/seed-admin.ts
   ```

---

## 5. Add Google OAuth (Optional)

Follow the instructions in `GOOGLE_OAUTH_SETUP.md` to get your Google credentials, then add them to Vercel:

1. Go to Vercel > Project > Settings > Environment Variables.
2. Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
3. Go to Deployments and trigger a **Redeploy**.
