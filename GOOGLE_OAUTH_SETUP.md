# Setting up Google OAuth for NextAuth

This guide explains how to set up Google OAuth for authentication when you are ready.

## 1. Get Google API Credentials

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project or select an existing one.
3. Go to **APIs & Services > Credentials**.
4. Click **Create Credentials > OAuth client ID**.
5. Select **Web application**.
6. Set the **Authorized JavaScript origins** to your production domain and local dev:
   - `http://localhost:3000`
   - `https://your-production-domain.vercel.app`
7. Set the **Authorized redirect URIs**:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://your-production-domain.vercel.app/api/auth/callback/google`
8. Click Create. Copy your **Client ID** and **Client Secret**.

## 2. Update Environment Variables

Add these to your `.env.local` and your Vercel deployment environment variables:

```env
GOOGLE_CLIENT_ID="your-client-id"
GOOGLE_CLIENT_SECRET="your-client-secret"
```

## 3. Update `src/lib/auth.ts`

Import the Google Provider and add it to the `providers` array in your `authOptions`:

```typescript
import GoogleProvider from "next-auth/providers/google";

// Inside authOptions:
providers: [
  GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID as string,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
  }),
  // ... your existing Credentials provider
],
```

## 4. Database Schema

Your Prisma schema (`prisma/schema.prisma`) already has the `Account` model which NextAuth uses to link OAuth accounts (like Google) to the `User` model. Just ensure you've run `npx prisma db push` or `npx prisma migrate` before testing.

## 5. UI Updates

You can update your login and register pages (`src/app/auth/login/page.tsx` and `src/app/auth/register/page.tsx`) to add a "Sign in with Google" button:

```tsx
import { signIn } from "next-auth/react";

<Button 
  onClick={() => signIn("google", { callbackUrl: "/" })}
  className="..."
>
  Sign in with Google
</Button>
```
