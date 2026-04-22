import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/config";
import { db } from "@/lib/db";
import { appointmentSlots, doctors, hospitals } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

// GET /api/appointments?doctorId=xxx  — list slots for a doctor
// GET /api/appointments?mine=true     — list user's booked appointments
export async function GET(req: NextRequest) {
  const session = await auth();
  const { searchParams } = new URL(req.url);
  const doctorId = searchParams.get("doctorId");
  const mine = searchParams.get("mine") === "true";

  if (mine) {
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const booked = await db
      .select({
        id: appointmentSlots.id,
        slotDate: appointmentSlots.slotDate,
        slotTime: appointmentSlots.slotTime,
        status: appointmentSlots.status,
        patientName: appointmentSlots.patientName,
        doctorName: doctors.name,
        specialty: doctors.specialty,
        hospitalName: hospitals.name,
        hospitalCity: hospitals.city,
      })
      .from(appointmentSlots)
      .innerJoin(doctors, eq(appointmentSlots.doctorId, doctors.id))
      .innerJoin(hospitals, eq(doctors.hospitalId, hospitals.id))
      .where(eq(appointmentSlots.bookedByUserId, session.user.id));

    return NextResponse.json(booked);
  }

  if (!doctorId) {
    return NextResponse.json({ error: "doctorId required" }, { status: 400 });
  }

  const slots = await db
    .select()
    .from(appointmentSlots)
    .where(
      and(
        eq(appointmentSlots.doctorId, doctorId),
        eq(appointmentSlots.status, "available")
      )
    )
    .orderBy(appointmentSlots.slotDate, appointmentSlots.slotTime);

  return NextResponse.json(slots);
}
