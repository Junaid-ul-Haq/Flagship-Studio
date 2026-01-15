import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

// NOTE: This is a global variable to avoid creating multiple instances of PrismaClient
// In production, you should use a connection pool or a singleton pattern
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let prisma: PrismaClient;

if (connectionString) {
  try {
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    prisma =
      globalForPrisma.prisma ??
      new PrismaClient({
        adapter,
      });
    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.prisma = prisma;
    }
  } catch (error) {
    console.error("Failed to initialize Prisma:", error);
    prisma = globalForPrisma.prisma ?? new PrismaClient();
  }
} else {
  prisma = globalForPrisma.prisma ?? new PrismaClient();
}

export { prisma };

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    if (!connectionString) {
      return NextResponse.json(
        { error: "Database connection not configured" },
        { status: 500 }
      );
    }

    await prisma.courseRegistration.create({ data });
    return NextResponse.json({ message: "Course registered successfully!" });
  } catch (error: any) {
    console.error("Error registering course:", error);
    return NextResponse.json(
      { error: "Failed to register course. Please try again." },
      { status: 500 }
    );
  }
}