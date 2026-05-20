# Deploying 7 Wonders Score to Vercel with Neon (Postgres)

Since the application is built with Next.js, Prisma, and NextAuth, deploying to Vercel is highly streamlined and natively supported. Follow these steps to get your app live with a production PostgreSQL database.

## Step 1: Set up the Neon Database
1. Go to [Neon.tech](https://neon.tech) and create an account or sign in.
2. Create a new project (e.g., `7wonders-score`).
3. Once created, go to the **Dashboard** and find your **Connection Details**.
4. Copy the connection string. It will look something like this:
   `postgresql://[user]:[password]@[endpoint].neon.tech/neondb?sslmode=require`

## Step 2: Push Your Code to GitHub
1. Create a new repository on your GitHub account.
2. In your terminal (inside the `wonderscore` folder), initialize and push your code:
   ```bash
   git init
   git add .
   git commit -m "Ready for production"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin main
   ```

## Step 3: Deploy to Vercel
1. Go to [Vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **Add New... > Project** and import the GitHub repository you just created.
3. In the "Configure Project" screen, open the **Environment Variables** section. You need to add three core variables:
   - `DATABASE_URL`: Paste the Neon connection string here.
   - `POSTGRES_PRISMA_URL`: Paste the exact same Neon connection string here.
   - `POSTGRES_URL_NON_POOLING`: Paste the same string again here (Vercel and Prisma look for these specifically).
   - `NEXTAUTH_SECRET`: Generate a random string for session security. You can use any long, complex string or run `openssl rand -base64 32` in a terminal to get one.
4. Click **Deploy**. Vercel will build the app, but the database isn't set up yet, so let the build finish.

## Step 4: Run Prisma Migrations in Production
To set up the schema on your Neon database, run the following command locally in your terminal. This pushes the schema definitions directly to your remote Neon database:

1. Temporarily replace your local `.env` file's `DATABASE_URL` with your **Neon connection string**.
2. Run this command to generate the database tables:
   ```bash
   npx prisma db push
   ```
*(Alternatively, you can modify your `package.json` to have `"build": "prisma generate && prisma db push && next build"` so Vercel does it automatically on every deployment).*

## Step 5: Test the Live App
- Go to your Vercel deployment URL (e.g., `https://your-project.vercel.app`).
- Test registering an account, logging in, creating boards, and saving scores. 
- You are now fully running in production with a Postgres backend!
