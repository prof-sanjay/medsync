import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hospitals } from "@/lib/db/schema";
import { ilike } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";

  const results = q
    ? await db
        .select()
        .from(hospitals)
        .where(ilike(hospitals.name, `%${q}%`))
    : await db.select().from(hospitals);

  return NextResponse.json(results);
}
