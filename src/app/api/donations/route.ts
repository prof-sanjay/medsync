import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/config";
import { db } from "@/lib/db";
import { donations } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";

const donationSchema = z.object({
  donationType: z.enum(["blood", "organ"]),
  flowType: z.enum(["seek", "donate"]),
  onBehalf: z.boolean().default(false),
  beneficiaryName: z.string().optional(),
  beneficiaryBloodGroup: z.string().optional(),
  beneficiaryRelation: z.string().optional(),
  hospitalId: z.string().uuid().optional(),
  unitsRequired: z.number().int().positive().optional(),
  notes: z.string().optional(),
});

export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userDonations = await db
    .select()
    .from(donations)
    .where(eq(donations.requesterId, session.user.id));

  return NextResponse.json(userDonations);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = donationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input." }, { status: 400 });
  }

  const [donation] = await db
    .insert(donations)
    .values({ ...parsed.data, requesterId: session.user.id })
    .returning();

  return NextResponse.json(donation, { status: 201 });
}
