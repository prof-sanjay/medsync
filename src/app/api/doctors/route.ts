import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { doctors, hospitals } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const hospitalId = searchParams.get("hospitalId");

  const query = db
    .select({
      id: doctors.id,
      name: doctors.name,
      specialty: doctors.specialty,
      qualification: doctors.qualification,
      bio: doctors.bio,
      avatarUrl: doctors.avatarUrl,
      isAvailable: doctors.isAvailable,
      hospitalId: doctors.hospitalId,
      hospitalName: hospitals.name,
      hospitalCity: hospitals.city,
    })
    .from(doctors)
    .innerJoin(hospitals, eq(doctors.hospitalId, hospitals.id));

  const results = hospitalId
    ? await query.where(eq(doctors.hospitalId, hospitalId))
    : await query;

  return NextResponse.json(results);
}
