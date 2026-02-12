import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

// Reuse a single PrismaClient instance across requests
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient();

export async function POST(req: Request) {
  const data = await req.json();
  try {
    await prisma.courseRegistration.create({ data });
    return NextResponse.json({ message: "Course registered successfully!" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to register course" }, { status: 500 });
  }
}