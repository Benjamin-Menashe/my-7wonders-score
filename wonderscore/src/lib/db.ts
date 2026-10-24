import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";

// Required for Neon serverless websockets in Node.js
neonConfig.webSocketConstructor = ws;

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const connectionString = process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL!;
  const adapter = new PrismaNeon({ connectionString });
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  } as any);
}

export const prisma =
  globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

let schemaEnsured = false;

export async function ensureDbSchema() {
  if (schemaEnsured) return;
  try {
    await prisma.$executeRawUnsafe(
      `ALTER TABLE "GamePlayer" ADD COLUMN IF NOT EXISTS "scoreLeaders" INTEGER NOT NULL DEFAULT 0;`
    );
    await prisma.$executeRawUnsafe(
      `ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "name" TEXT;`
    );
    schemaEnsured = true;
  } catch (err) {
    console.warn("Auto-migration check notice:", err);
  }
}

